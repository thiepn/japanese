#!/usr/bin/env python3
"""
Kotoba V2 Coherent Graded Immersion Corpus (105 genuine A1-C1 passages).
Replaces V1's 98 concatenated random Tatoeba example dumps with 105 genuinely
coherent dialogues, graded readings, and practical texts (21 per CEFR level),
each with natural Japanese, English, and Korean translations, ruby furigana
linked to curated lexemes, and deterministically shuffled comprehension checks.
"""

import hashlib
import re

# Deterministic permutation of 4 options so correctIndex is evenly distributed across 0, 1, 2, 3
PERMUTATIONS_4 = [
    [0, 1, 2, 3],
    [1, 0, 2, 3],
    [2, 1, 0, 3],
    [3, 1, 2, 0],
    [0, 2, 3, 1],
    [2, 0, 3, 1],
    [1, 3, 0, 2],
    [3, 2, 1, 0],
]


def _shuffle_check(passage_id, check):
    """Deterministically permute options so correctIndex is balanced across 0..3."""
    h = int(hashlib.sha256(passage_id.encode('utf-8')).hexdigest(), 16)
    # Use balanced slot based on numeric index inside passage_id combined with hash
    m = re.search(r'(\d+)$', passage_id)
    idx_num = int(m.group(1)) if m else h
    desired_slot = (idx_num + (h % 3)) % 4
    # Pick a permutation where original index 0 lands at desired_slot
    orig_en = check['optionsEn']
    orig_ko = check['optionsKo']
    # Build rotated ordering placing original 0 at desired_slot and shuffling distractors deterministically
    distractor_indices = [1, 2, 3]
    shift = h % 3
    distractor_indices = distractor_indices[shift:] + distractor_indices[:shift]
    new_order = []
    d_ptr = 0
    for slot in range(4):
        if slot == desired_slot:
            new_order.append(0)
        else:
            new_order.append(distractor_indices[d_ptr])
            d_ptr += 1
    return {
        'promptEn': check['promptEn'],
        'promptKo': check['promptKo'],
        'optionsEn': [orig_en[i] for i in new_order],
        'optionsKo': [orig_ko[i] for i in new_order],
        'correctIndex': desired_slot,
        'explanationEn': check['explanationEn'],
        'explanationKo': check['explanationKo'],
    }


_I_TO_U = {
    'い': 'う', 'き': 'く', 'ぎ': 'ぐ', 'し': 'す',
    'ち': 'つ', 'に': 'ぬ', 'び': 'ぶ', 'み': 'む', 'り': 'る',
}
_A_TO_U = {
    'わ': 'う', 'か': 'く', 'が': 'ぐ', 'さ': 'す',
    'た': 'つ', 'な': 'ぬ', 'ば': 'ぶ', 'ま': 'む', 'ら': 'る',
}
_E_TO_U = {
    'え': 'う', 'け': 'く', 'げ': 'ぐ', 'せ': 'す',
    'て': 'つ', 'ね': 'ぬ', 'べ': 'ぶ', 'め': 'む', 'れ': 'る',
}
_TE_TA_CANDIDATES = {
    'って': ('う', 'つ', 'る'), 'った': ('う', 'つ', 'る'),
    'いて': ('く',), 'いた': ('く',),
    'いで': ('ぐ',), 'いだ': ('ぐ',),
    'して': ('す',), 'した': ('す',),
    'んで': ('む', 'ぶ', 'ぬ'), 'んだ': ('む', 'ぶ', 'ぬ'),
}
_NOUN_FOLLOW_CHARS = set('はがをにでとものへや。、！？「」（）『』・… \u3000')
_NOUN_FOLLOW_PREFIXES = ('から', 'まで', 'です', 'だ', 'より', 'など', 'だけ', 'ほど', 'くらい', 'ばかり', 'しか', 'では', 'には', 'とは', 'にも', 'への', 'かも', 'かな', 'よね', 'か。', 'か？', 'よ。', 'ね。')
_HIRA_RE = re.compile(r'[\u3041-\u3096]')
_KANJI_RE = re.compile(r'[\u4e00-\u9faf\u3400-\u4dbf]')


def _strip_shared_okurigana(surface, reading):
    """Strip matching trailing hiragana so ruby sits cleanly over the kanji portion."""
    s, r = surface, reading
    tail = []
    while len(s) > 1 and len(r) > 1 and s[-1] == r[-1] and _HIRA_RE.match(s[-1]):
        tail.append(s[-1])
        s = s[:-1]
        r = r[:-1]
    return s, r, ''.join(reversed(tail))


def _match_inflected_stem(ja_text, i, form_to_lexid, form_to_reading):
    """
    Match conjugated verb / i-adjective stems starting with kanji at index i so
    accurate kun-yomi / stem furigana is attached (e.g., 来ました -> 来[き] + ました,
    食べます -> 食[た] + べます, 行きます -> 行[い] + きます).
    Returns (kanji_surface, reading, lexeme_id, advance_len) or None.
    """
    n = len(ja_text)
    if i >= n or not _KANJI_RE.match(ja_text[i]):
        return None
    # Collect leading kanji run (1..3 chars)
    k_end = i
    while k_end < n and k_end - i < 3 and _KANJI_RE.match(ja_text[k_end]):
        k_end += 1
    kanji_part = ja_text[i:k_end]
    rest = ja_text[k_end:]
    if not rest or not _HIRA_RE.match(rest[0]):
        return None

    # 1. Irregular 来る (来る / 来ます / 来ました / 来て / 来た / 来ない / 来よう / 来られる)
    if kanji_part == '来' and '来る' in form_to_lexid:
        if rest.startswith(('ます', 'まし', 'ませ', 'て', 'た')):
            return ('来', 'き', form_to_lexid['来る'], 1)
        if rest.startswith(('ない', 'なか', 'よう', 'られ', 'させ')):
            return ('来', 'こ', form_to_lexid['来る'], 1)

    # 2. Special 行く te/ta-form (行って / 行った)
    if kanji_part == '行' and '行く' in form_to_lexid and rest.startswith(('って', 'った')):
        return ('行', 'い', form_to_lexid['行く'], 1)

    # 3. Ichidan verb stem: kanji + 0..2 okurigana + (ます/まし/ませ/て/た/ない/なか/よう/られ/させ)
    for oku_len in (2, 1, 0):
        if len(rest) <= oku_len:
            continue
        oku = rest[:oku_len]
        if oku and not all(_HIRA_RE.match(ch) for ch in oku):
            continue
        after = rest[oku_len:]
        if after.startswith(('ます', 'まし', 'ませ', 'て', 'た', 'ない', 'なか', 'よう', 'られ', 'させ')):
            cand = kanji_part + oku + 'る'
            if cand in form_to_lexid:
                rd = form_to_reading.get(cand, '')
                if rd.endswith(oku + 'る') and len(rd) > len(oku) + 1:
                    k_rd = rd[:-(len(oku) + 1)]
                    return (kanji_part, k_rd, form_to_lexid[cand], len(kanji_part))

    # 4. Godan masu/tai/nagara stem: kanji + 0..1 okurigana + i-row + (ます/まし/ませ/たい/たく/ながら/やすい/にくい)
    for oku_len in (1, 0):
        if len(rest) <= oku_len:
            continue
        oku = rest[:oku_len]
        if oku and not _HIRA_RE.match(oku):
            continue
        i_ch = rest[oku_len]
        after = rest[oku_len + 1:]
        if i_ch in _I_TO_U and after.startswith(('ます', 'まし', 'ませ', 'たい', 'たく', 'たかっ', 'ながら', 'やすい', 'にくい', '方')):
            cand = kanji_part + oku + _I_TO_U[i_ch]
            if cand in form_to_lexid:
                rd = form_to_reading.get(cand, '')
                suffix = oku + _I_TO_U[i_ch]
                if rd.endswith(suffix) and len(rd) > len(suffix):
                    return (kanji_part, rd[:-len(suffix)], form_to_lexid[cand], len(kanji_part))

    # 5. Godan negative/passive/causative stem: kanji + 0..1 okurigana + a-row + (ない/なか/れ/せ)
    for oku_len in (1, 0):
        if len(rest) <= oku_len:
            continue
        oku = rest[:oku_len]
        if oku and not _HIRA_RE.match(oku):
            continue
        a_ch = rest[oku_len]
        after = rest[oku_len + 1:]
        if a_ch in _A_TO_U and after.startswith(('ない', 'なか', 'れ', 'せ', 'ず')):
            cand = kanji_part + oku + _A_TO_U[a_ch]
            if cand in form_to_lexid:
                rd = form_to_reading.get(cand, '')
                suffix = oku + _A_TO_U[a_ch]
                if rd.endswith(suffix) and len(rd) > len(suffix):
                    return (kanji_part, rd[:-len(suffix)], form_to_lexid[cand], len(kanji_part))

    # 6. Godan potential/conditional stem: kanji + 0..1 okurigana + e-row + (る/ます/ば/ない)
    for oku_len in (1, 0):
        if len(rest) <= oku_len:
            continue
        oku = rest[:oku_len]
        if oku and not _HIRA_RE.match(oku):
            continue
        e_ch = rest[oku_len]
        after = rest[oku_len + 1:]
        if e_ch in _E_TO_U and after.startswith(('る', 'ます', 'まし', 'ませ', 'ば', 'ない', 'て', 'た')):
            cand = kanji_part + oku + _E_TO_U[e_ch]
            if cand in form_to_lexid:
                rd = form_to_reading.get(cand, '')
                suffix = oku + _E_TO_U[e_ch]
                if rd.endswith(suffix) and len(rd) > len(suffix):
                    return (kanji_part, rd[:-len(suffix)], form_to_lexid[cand], len(kanji_part))

    # 7. Godan te/ta-form: kanji + 0..1 okurigana + (って/った/いて/いた/いで/いだ/して/した/んで/んだ)
    for oku_len in (1, 0):
        if len(rest) < oku_len + 2:
            continue
        oku = rest[:oku_len]
        if oku and not _HIRA_RE.match(oku):
            continue
        te_ta = rest[oku_len:oku_len + 2]
        if te_ta in _TE_TA_CANDIDATES:
            for u_ch in _TE_TA_CANDIDATES[te_ta]:
                cand = kanji_part + oku + u_ch
                if cand in form_to_lexid:
                    rd = form_to_reading.get(cand, '')
                    suffix = oku + u_ch
                    if rd.endswith(suffix) and len(rd) > len(suffix):
                        return (kanji_part, rd[:-len(suffix)], form_to_lexid[cand], len(kanji_part))

    # 8. i-adjective inflections: kanji + 0..2 okurigana + (かった/くない/くなか/くて/く/さ)
    for oku_len in (2, 1, 0):
        if len(rest) <= oku_len:
            continue
        oku = rest[:oku_len]
        if oku and not all(_HIRA_RE.match(ch) for ch in oku):
            continue
        after = rest[oku_len:]
        if after.startswith(('かった', 'くない', 'くなか', 'くて', 'く', 'ければ')):
            cand = kanji_part + oku + 'い'
            if cand in form_to_lexid:
                rd = form_to_reading.get(cand, '')
                suffix = oku + 'い'
                if rd.endswith(suffix) and len(rd) > len(suffix):
                    return (kanji_part, rd[:-len(suffix)], form_to_lexid[cand], len(kanji_part))

    return None


def _tokenize_with_ruby(ja_text, form_to_lexid, form_to_reading):
    """
    Segment Japanese sentence cleanly using longest-match against curated lexicon
    plus Japanese verb/adjective stem de-inflection so accurate ruby readings and
    clickable lexemeId links are attached without false single-kanji on-yomi fallbacks.
    """
    segments = []
    i = 0
    n = len(ja_text)
    buf = []

    def flush_buf():
        if buf:
            segments.append({'text': ''.join(buf)})
            buf.clear()

    while i < n:
        # Try longest dictionary match (length >= 2) first
        matched = None
        max_len = min(7, n - i)
        for length in range(max_len, 1, -1):
            sub = ja_text[i:i + length]
            if sub in form_to_lexid:
                if _KANJI_RE.search(sub) or length >= 3:
                    matched = sub
                    break

        if matched:
            flush_buf()
            lex_id = form_to_lexid[matched]
            rd = form_to_reading.get(matched)
            if rd and _KANJI_RE.search(matched):
                k_surf, k_rd, tail = _strip_shared_okurigana(matched, rd)
                segments.append({'text': k_surf, 'reading': k_rd, 'lexemeId': lex_id})
                if tail:
                    buf.append(tail)
            else:
                segments.append({'text': matched, 'lexemeId': lex_id})
            i += len(matched)
            continue

        # Try inflected verb/adjective stem before falling back to 1-kanji noun match
        infl = _match_inflected_stem(ja_text, i, form_to_lexid, form_to_reading)
        if infl:
            k_surf, k_rd, lex_id, adv = infl
            flush_buf()
            segments.append({'text': k_surf, 'reading': k_rd, 'lexemeId': lex_id})
            i += adv
            continue

        # Single-kanji match ONLY when followed by end-of-string, non-hiragana, or a valid noun particle
        ch = ja_text[i]
        if _KANJI_RE.match(ch) and ch in form_to_lexid:
            rest = ja_text[i + 1:]
            safe_single = (
                not rest
                or not _HIRA_RE.match(rest[0])
                or rest[0] in _NOUN_FOLLOW_CHARS
                or rest.startswith(_NOUN_FOLLOW_PREFIXES)
            )
            if safe_single:
                flush_buf()
                seg = {'text': ch, 'lexemeId': form_to_lexid[ch]}
                rd = form_to_reading.get(ch)
                if ch == '時' and i > 0 and ja_text[i - 1] in '一二三四五六七八九十何':
                    rd = 'じ'
                elif ch == '人' and i > 0 and ja_text[i - 1] in '三四五六七八九十何':
                    rd = 'にん'
                elif ch == '円' and i > 0 and ja_text[i - 1] in '一二三四五六七八九十百千万何':
                    rd = 'えん'
                if rd:
                    seg['reading'] = rd
                segments.append(seg)
                i += 1
                continue

        buf.append(ch)
        i += 1
    flush_buf()
    return segments


# Each passage tuple:
# (id, level, kind, topic, titleJa, titleEn, titleKo, sentences_list, check_tuple)
# sentences_list item: (speaker_or_None, ja, en, ko)
# check_tuple: (promptEn, promptKo, [correctEn, d1En, d2En, d3En], [correctKo, d1Ko, d2Ko, d3Ko], expEn, expKo)

RAW_PASSAGES = [
    # =========================================================================
    # A1 — 21 Coherent Beginner Dialogues, Graded Readings & Practical Texts
    # =========================================================================
    (
        'imm-a1-01', 'A1', 'dialogue', 'greetings',
        '初めての教室', 'First Day in Class', '첫 수업 교실',
        [
            ('ミナ', 'おはようございます。私はミナです。韓国から来ました。', 'Good morning. I am Mina. I came from Korea.', '안녕하세요. 저는 미나입니다. 한국에서 왔습니다.'),
            ('ケンジ', 'はじめまして、ケンジです。日本語の勉強は楽しいですか。', 'Nice to meet you, I am Kenji. Is studying Japanese fun?', '처음 뵙겠습니다, 켄지입니다. 일본어 공부는 즐거운가요?'),
            ('ミナ', 'はい、とても楽しいです。どうぞよろしくお願いします。', 'Yes, it is very fun. Pleased to meet you.', '네, 아주 즐겁습니다. 잘 부탁드립니다.'),
        ],
        ('What does 勉強 (べんきょう) mean in Kenji\'s question?', '켄지의 질문에서 勉強(べんきょう)의 뜻은 무엇인가요?',
         ['Study', 'Travel', 'Breakfast', 'Library'], ['공부', '여행', '아침 식사', '도서관'],
         '勉強 (べんきょう) means "study", an essential A1 word.', '勉強(べんきょう)는 "공부"를 뜻하는 기초 필수 어휘입니다.')
    ),
    (
        'imm-a1-02', 'A1', 'graded-reading', 'food',
        '朝のコーヒーとパン', 'Morning Coffee and Bread', '아침 커피와 빵',
        [
            (None, '私は毎日七時に起きます。', 'I wake up at seven o\'clock every day.', '저는 매일 7시에 일어납니다.'),
            (None, '朝ご飯に温かいパンとコーヒーを食べます。', 'For breakfast I have warm bread and coffee.', '아침 식사로 따뜻한 빵과 커피를 먹습니다.'),
            (None, '家の近くの店はパンがとても美味しいです。', 'The shop near my house has very delicious bread.', '집 근처 가게는 빵이 아주 맛있습니다.'),
        ],
        ('What does 毎日 (まいにち) mean in the first sentence?', '첫 문장에서 毎日(まいにち)는 무슨 뜻인가요?',
         ['Every day', 'Tomorrow', 'Yesterday', 'Sometimes'], ['매일', '내일', '어제', '가끔'],
         '毎日 (まいにち) means "every day".', '毎日(まいにち)는 "매일"을 뜻합니다.')
    ),
    (
        'imm-a1-03', 'A1', 'dialogue', 'travel',
        '駅への道', 'Asking the Way to the Station', '역으로 가는 길 묻기',
        [
            ('旅行者', 'すみません、駅はどちらですか。', 'Excuse me, which way is the station?', '실례합니다, 역은 어느 쪽인가요?'),
            ('店員', 'この道をまっすぐ行って、次の角を右に曲がってください。', 'Go straight down this road and turn right at the next corner.', '이 길을 똑바로 가서 다음 모퉁이에서 오른쪽으로 도세요.'),
            ('旅行者', 'ここから歩いて五分くらいですか。ありがとうございます。', 'Is it about five minutes on foot from here? Thank you very much.', '여기서 걸어서 5분 정도인가요? 감사합니다.'),
        ],
        ('Which direction should the traveler turn at the corner?', '여행자는 모퉁이에서 어느 쪽으로 돌아야 하나요?',
         ['Right (右)', 'Left (左)', 'Back (後ろ)', 'Upstairs (上)'], ['오른쪽 (右)', '왼쪽 (左)', '뒤쪽 (後ろ)', '위층 (上)'],
         '右 (みぎ) means right.', '右(みぎ)는 오른쪽을 뜻합니다.')
    ),
    (
        'imm-a1-04', 'A1', 'dialogue', 'food',
        'カフェでの注文', 'Ordering at a Café', '카페에서 주문하기',
        [
            ('店員', 'いらっしゃいませ。ご注文はお決まりですか。', 'Welcome. Have you decided on your order?', '어서 오세요. 주문은 결정하셨나요?'),
            ('客', '温かいお茶を一つと、ケーキをお願いします。', 'One hot tea and a piece of cake, please.', '따뜻한 차 한 잔과 케이크 부탁합니다.'),
            ('店員', 'かしこまりました。少々お待ちください。', 'Certainly. Please wait a moment.', '알겠습니다. 잠시만 기다려 주세요.'),
        ],
        ('What is the customer politely requesting with お願いします?', '손님이 お願いします로 정중하게 주문한 것은 무엇인가요?',
         ['Hot tea and cake', 'Cold water and bread', 'Coffee and fruit', 'Juice and soup'],
         ['따뜻한 차와 케이크', '찬물과 빵', '커피와 과일', '주스와 수프'],
         '温かいお茶 (hot tea) and ケーキ (cake) were ordered.', '따뜻한 차(温かいお茶)와 케이크를 주문했습니다.')
    ),
    (
        'imm-a1-05', 'A1', 'graded-reading', 'people',
        '私の家族', 'My Family', '나의 가족',
        [
            (None, '私の家族は四人です。父と母と姉がいます。', 'There are four people in my family. I have a father, a mother, and an older sister.', '우리 가족은 네 명입니다. 아버지, 어머니, 누나가 있습니다.'),
            (None, '父は会社員で、母は学校の先生です。', 'My father is a company employee, and my mother is a school teacher.', '아버지는 회사원이고, 어머니는 학교 선생님입니다.'),
            (None, '休みの日に家族と一緒にご飯を食べます。', 'On days off, I eat meals together with my family.', '쉬는 날에 가족과 함께 식사를 합니다.'),
        ],
        ('What is the mother\'s occupation?', '어머니의 직업은 무엇인가요?',
         ['School teacher (先生)', 'Doctor (医者)', 'Student (学生)', 'Shop clerk (店員)'],
         ['학교 선생님 (先生)', '의사 (医者)', '학생 (学生)', '점원 (店員)'],
         '先生 (せんせい) means teacher.', '先生(せんせい)는 선생님을 뜻합니다.')
    ),
    (
        'imm-a1-06', 'A1', 'practical-text', 'time',
        '図書館の開館時間', 'Library Opening Hours Sign', '도서관 개관 시간 안내',
        [
            (None, '図書館は月曜日から土曜日まで開いています。', 'The library is open from Monday to Saturday.', '도서관은 월요일부터 토요일까지 열려 있습니다.'),
            (None, '時間は朝九時から夜八時までです。', 'Hours are from nine in the morning to eight at night.', '시간은 아침 9시부터 밤 8시까지입니다.'),
            (None, '日曜日は休みです。静かに本を読んでください。', 'It is closed on Sundays. Please read books quietly.', '일요일은 휴관입니다. 조용히 책을 읽어 주세요.'),
        ],
        ('When is the library closed?', '도서관은 언제 쉬나요?',
         ['Sunday (日曜日)', 'Monday (月曜日)', 'Saturday (土曜日)', 'Every morning'],
         ['일요일 (日曜日)', '월요일 (月曜日)', '토요일 (土曜日)', '매일 아침'],
         '日曜日は休みです states it is closed on Sundays.', '日曜日は休みです는 일요일이 휴무임을 나타냅니다.')
    ),
    (
        'imm-a1-07', 'A1', 'dialogue', 'daily-life',
        '果物屋での買い物', 'Shopping at a Fruit Stand', '과일 가게에서 쇼핑하기',
        [
            ('客', 'すみません、この赤いりんごはいくらですか。', 'Excuse me, how much is this red apple?', '실례합니다, 이 빨간 사과는 얼마인가요?'),
            ('店員', '一つ二百円です。今日はとても甘いですよ。', 'It is two hundred yen each. They are very sweet today.', '하나에 200엔입니다. 오늘은 아주 달아요.'),
            ('客', 'じゃあ、三つください。袋はいりません。', 'Then please give me three. I do not need a bag.', '그럼 세 개 주세요. 봉투는 필요 없어요.'),
        ],
        ('What does いくら ask for?', 'いくら는 무엇을 묻는 말인가요?',
         ['How much (price)', 'How many people', 'What time', 'Where'],
         ['얼마 (가격)', '몇 명', '몇 시', '어디'],
         'いくら asks for the price of an item.', 'いくら는 가격을 물을 때 쓰는 의문사입니다.')
    ),
    (
        'imm-a1-08', 'A1', 'graded-reading', 'nature',
        '春の公園', 'A Park in Spring', '봄날의 공원',
        [
            (None, '今日はとても暖かい春の天気です。', 'Today is very warm spring weather.', '오늘은 아주 따뜻한 봄 날씨입니다.'),
            (None, '大きい公園に綺麗な花がたくさん咲いています。', 'Many pretty flowers are blooming in the large park.', '큰 공원에 예쁜 꽃이 많이 피어 있습니다.'),
            (None, '子供たちが楽しそうに走っています。', 'Children are running happily.', '아이들이 즐거워 보이며 달리고 있습니다.'),
        ],
        ('What does 暖かい (あたたかい) describe?', '暖かい(あたたかい)는 무엇을 묘사하나요?',
         ['Warm weather', 'Cold wind', 'Heavy rain', 'Quiet room'],
         ['따뜻한 날씨', '차가운 바람', '거센 비', '조용한 방'],
         '暖かい (あたたかい) means warm.', '暖かい(あたたかい)는 따뜻하다는 뜻입니다.')
    ),
    (
        'imm-a1-09', 'A1', 'dialogue', 'daily-life',
        '傘を忘れた日', 'A Rainy Day Without an Umbrella', '우산을 잊어버린 날',
        [
            ('ユキ', 'あ、外は雨ですね。傘を持っていますか。', 'Oh, it is raining outside. Do you have an umbrella?', '아, 밖에 비가 오네요. 우산 가지고 있어요?'),
            ('ハル', 'いいえ、家に忘れてしまいました。困りましたね。', 'No, I accidentally left it at home. That is troublesome.', '아니요, 집에 두고 와 버렸어요. 곤란하네요.'),
            ('ユキ', '大丈夫ですよ。駅まで一緒に入りましょう。', 'It is okay. Let us share mine to the station.', '괜찮아요. 역까지 같이 쓰고 가요.'),
        ],
        ('What does 大丈夫 (だいじょうぶ) mean here?', '여기서 大丈夫(だいじょうぶ)는 무슨 뜻인가요?',
         ['It is okay / no problem', 'Very expensive', 'Far away', 'Already late'],
         ['괜찮다 / 문제없다', '매우 비싸다', '멀리 떨어져 있다', '이미 늦었다'],
         '大丈夫 means all right / no problem (a classic false friend vs Korean 대장부).', '大丈夫는 일상에서 "괜찮다"를 뜻하는 필수 표현입니다.')
    ),
    (
        'imm-a1-10', 'A1', 'graded-reading', 'daily-life',
        '私の部屋', 'My Room', '나의 방',
        [
            (None, '私の部屋は小さいですが、とても静かです。', 'My room is small, but very quiet.', '제 방은 작지만 아주 조용합니다.'),
            (None, '窓の近くに白い机と椅子があります。', 'Near the window there is a white desk and chair.', '창문 근처에 하얀 책상과 의자가 있습니다.'),
            (None, '夜はその机で日本語の辞書を使って勉強します。', 'At night I study at that desk using a Japanese dictionary.', '밤에는 그 책상에서 일본어 사전을 써서 공부합니다.'),
        ],
        ('What color is the desk in the room?', '방에 있는 책상은 무슨 색인가요?',
         ['White (白い)', 'Black (黒い)', 'Red (赤い)', 'Blue (青い)'],
         ['하얀색 (白い)', '검은색 (黒い)', '빨간색 (赤い)', '파란색 (青い)'],
         '白い (しろい) means white.', '白い(しろい)는 하얗다는 뜻입니다.')
    ),
    (
        'imm-a1-11', 'A1', 'dialogue', 'time',
        '週末の約束', 'Weekend Plans', '주말 약속',
        [
            ('ソラ', '土曜日、時間がありますか。一緒に映画を見ませんか。', 'Do you have time on Saturday? Would you like to watch a movie together?', '토요일에 시간 있어요? 같이 영화 보지 않을래요?'),
            ('リナ', 'いいですね！何時にどこで会いましょうか。', 'Sounds great! What time and where shall we meet?', '좋네요! 몇 시에 어디서 만날까요?'),
            ('ソラ', '昼の二時に駅の前で会いましょう。', 'Let us meet in front of the station at two in the afternoon.', '낮 2시에 역 앞에서 만나요.'),
        ],
        ('Where will Sora and Rina meet?', '소라와 리나는 어디서 만나기로 했나요?',
         ['In front of the station (駅の前)', 'Inside the library (図書館の中)', 'Behind the school (学校の後ろ)', 'At a hotel (ホテル)'],
         ['역 앞 (駅の前)', '도서관 안 (図書館の中)', '학교 뒤 (学校の後ろ)', '호텔 (ホテル)'],
         '駅の前 means in front of the station.', '駅の前는 역 앞을 뜻합니다.')
    ),
    (
        'imm-a1-12', 'A1', 'practical-text', 'travel',
        '電車の車内アナウンス', 'Subway Announcement', '전철 차내 안내 방송',
        [
            (None, '次は京都駅、京都駅です。', 'Next stop is Kyoto Station, Kyoto Station.', '다음 역은 교토역, 교토역입니다.'),
            (None, 'お出口は左側です。', 'The exit doors are on the left side.', '내리실 문은 왼쪽입니다.'),
            (None, 'お忘れ物のないよう、ご注意ください。', 'Please be careful not to leave any belongings behind.', '잊으신 물건이 없도록 주의해 주십시오.'),
        ],
        ('Which side do the train doors open on?', '전철 문은 어느 쪽으로 열리나요?',
         ['Left side (左側)', 'Right side (右側)', 'Both sides', 'Back door'],
         ['왼쪽 (左側)', '오른쪽 (右側)', '양쪽', '뒷문'],
         '左側 (ひだりがわ) means left side.', '左側(ひだりがわ)는 왼쪽을 뜻합니다.')
    ),
    (
        'imm-a1-13', 'A1', 'graded-reading', 'people',
        '犬と猫', 'Dogs and Cats', '강아지와 고양이',
        [
            (None, '友達の家に可愛い犬と猫がいます。', 'There is a cute dog and cat at my friend\'s house.', '친구 집에 귀여운 강아지와 고양이가 있습니다.'),
            (None, '犬は毎朝公園を元気に走ります。', 'The dog runs energetically through the park every morning.', '강아지는 매일 아침 공원을 활기차게 달립니다.'),
            (None, '猫は温かい窓の前でよく寝ます。', 'The cat often sleeps in front of the warm window.', '고양이는 따뜻한 창문 앞에서 자주 잡니다.'),
        ],
        ('What does 元気に (げんきに) describe about the dog?', '元気に(げんきに)는 강아지의 어떤 모습을 묘사하나요?',
         ['Energetically / healthily', 'Slowly / sleepily', 'Quietly / sadly', 'Loudly / angrily'],
         ['활기차게 / 건강하게', '느리게 / 졸리게', '조용히 / 슬프게', '크게 / 화나서'],
         '元気 means energetic, healthy, in good spirits.', '元気는 건강하고 활기찬 상태를 뜻합니다.')
    ),
    (
        'imm-a1-14', 'A1', 'dialogue', 'greetings',
        'ご飯のあいさつ', 'Mealtime Greetings', '식사 인사',
        [
            ('母', '晩ご飯ができましたよ。今日は魚と野菜です。', 'Dinner is ready. Today we have fish and vegetables.', '저녁밥이 다 되었어요. 오늘은 생선과 채소예요.'),
            ('タロウ', 'わあ、美味しそうですね。いただきます！', 'Wow, it looks delicious. Thank you for the meal!', '와, 맛있어 보이네요. 잘 먹겠습니다!'),
            ('タロウ', 'とても美味しかったです。ごちそうさまでした。', 'It was very delicious. Thank you for the meal.', '정말 맛있었습니다. 잘 먹었습니다.'),
        ],
        ('When do you say いただきます?', 'いただきます는 언제 하는 인사인가요?',
         ['Before starting a meal', 'After finishing a meal', 'When leaving home', 'Before going to sleep'],
         ['식사를 시작하기 전에', '식사를 마친 뒤에', '집을 나설 때', '잠자리에 들기 전에'],
         'いただきます is said before eating; ごちそうさまでした is said after eating.', 'いただきます는 식사 전에, ごちそうさまでした는 식사 후에 하는 인사입니다.')
    ),
    (
        'imm-a1-15', 'A1', 'graded-reading', 'education',
        '新しい日本語のクラス', 'My New Japanese Class', '새로운 일본어 수업',
        [
            (None, '先週から大学の日本語クラスが始まりました。', 'My university Japanese class started last week.', '지난주부터 대학교 일본어 수업이 시작되었습니다.'),
            (None, '先生はとても親切で、説明が分かりやすいです。', 'The teacher is very kind and the explanations are easy to understand.', '선생님은 아주 친절하시고 설명이 이해하기 쉽습니다.'),
            (None, '毎日少しずつ新しい言葉と漢字を覚えています。', 'Every day I memorize new words and kanji little by little.', '매일 조금씩 새로운 단어와 한자를 외우고 있습니다.'),
        ],
        ('How is the teacher described?', '선생님은 어떤 분으로 묘사되었나요?',
         ['Kind (親切)', 'Strict (厳しい)', 'Famous (有名)', 'Busy (忙しい)'],
         ['친절하다 (親切)', '엄격하다 (厳しい)', '유명하다 (有名)', '바쁘다 (忙しい)'],
         '親切 (しんせつ) means kind and helpful.', '親切(しんせつ)는 친절하다는 뜻입니다.')
    ),
    (
        'imm-a1-16', 'A1', 'dialogue', 'daily-life',
        'いってきますとただいま', 'Leaving and Returning Home', '외출과 귀가 인사',
        [
            ('ユウタ', 'もう八時ですね。学校へ行ってきます！', 'It is already eight o\'clock. I am off to school!', '벌써 8시네요. 학교 다녀오겠습니다!'),
            ('父', 'いってらっしゃい。自転車に気をつけてね。', 'Have a good day. Be careful on your bicycle.', '잘 다녀와. 자전거 조심해.'),
            ('ユウタ', 'ただいま帰りました。今日は楽しかったです。', 'I am home. Today was fun.', '다녀왔습니다. 오늘은 즐거웠어요.'),
        ],
        ('How does Yuta go to school?', '유타는 무엇을 타고 학교에 가나요?',
         ['By bicycle (自転車)', 'By train (電車)', 'By bus (バス)', 'By airplane (飛行機)'],
         ['자전거 (自転車)', '전철 (電車)', '버스 (バス)', '비행기 (飛行機)'],
         '自転車 (じてんしゃ) means bicycle.', '自転車(じてんしゃ)는 자전거입니다.')
    ),
    (
        'imm-a1-17', 'A1', 'practical-text', 'daily-life',
        '短いメモ', 'A Short Note on the Table', '식탁 위의 짧은 메모',
        [
            (None, 'ケンタへ。スーパーへ買い物に行きます。', 'To Kenta. I am going to the supermarket to shop.', '켄타에게. 슈퍼에 장 보러 가.'),
            (None, '牛乳と卵と果物を買ってきます。', 'I will buy milk, eggs, and fruit.', '우유와 달걀, 과일을 사 올게.'),
            (None, '五時ごろ家に戻ります。おやつは机の上にあります。', 'I will return home around five. Snacks are on the desk.', '5시쯤 집에 돌아올게. 간식은 책상 위에 있어.'),
        ],
        ('What is NOT on the shopping list?', '장보기 목록에 없는 것은 무엇인가요?',
         ['Meat (肉)', 'Milk (牛乳)', 'Eggs (卵)', 'Fruit (果物)'],
         ['고기 (肉)', '우유 (牛乳)', '달걀 (卵)', '과일 (果物)'],
         'The note lists 牛乳 (milk), 卵 (eggs), and 果物 (fruit).', '메모에는 우유, 달걀, 과일만 적혀 있습니다.')
    ),
    (
        'imm-a1-18', 'A1', 'dialogue', 'greetings',
        'ゆっくりお願いします', 'Asking Someone to Speak Slowly', '천천히 말해 달라고 부탁하기',
        [
            ('スタッフ', 'こちらの書類にお名前と電話番号を書いてください。', 'Please write your name and phone number on this document.', '이 서류에 성함과 전화번호를 적어 주세요.'),
            ('ミナ', 'すみません、もう少しゆっくり話していただけますか。', 'Excuse me, could you speak a little more slowly?', '실례합니다, 조금만 더 천천히 말씀해 주실 수 있나요?'),
            ('スタッフ', 'はい、失礼しました。お名前と電話番号をお願いします。', 'Yes, pardon me. Your name and phone number, please.', '네, 실례했습니다. 성함과 전화번호를 부탁드립니다.'),
        ],
        ('What does ゆっくり mean?', 'ゆっくり는 무슨 뜻인가요?',
         ['Slowly', 'Quickly', 'Loudly', 'Immediately'],
         ['천천히', '빠르게', '크게', '곧바로'],
         'ゆっくり means slowly or without rushing.', 'ゆっくり는 "천천히"를 뜻하는 기초 부사입니다.')
    ),
    (
        'imm-a1-19', 'A1', 'graded-reading', 'travel',
        '便利な地下鉄', 'Convenient Subway', '편리한 지하철',
        [
            (None, '東京の地下鉄はとても便利です。', 'Tokyo\'s subway is very convenient.', '도쿄의 지하철은 아주 편리합니다.'),
            (None, '切符を買うこともできますが、カードを使う人が多いです。', 'You can buy paper tickets, too, but many people use IC cards.', '표를 살 수도 있지만 카드를 쓰는 사람이 많습니다.'),
            (None, '駅の名前は漢字とひらがなと英語で書いてあります。', 'Station names are written in kanji, hiragana, and English.', '역 이름은 한자, 히라가나, 영어로 적혀 있습니다.'),
        ],
        ('What does 便利 (べんり) mean?', '便利(べんり)는 무슨 뜻인가요?',
         ['Convenient', 'Expensive', 'Difficult', 'Dangerous'],
         ['편리하다', '비싸다', '어렵다', '위험하다'],
         '便利 (べんり) is a direct Sino-Korean cognate meaning convenient (편리).', '便利(べんり)는 한국어 "편리"와 일치하는 한자어입니다.')
    ),
    (
        'imm-a1-20', 'A1', 'dialogue', 'food',
        '好きな食べ物', 'Favorite Foods', '좋아하는 음식',
        [
            ('アヤ', 'どんな食べ物が好きですか。', 'What kind of food do you like?', '어떤 음식을 좋아하세요?'),
            ('ジフン', '日本のラーメンとカレーが大好きです。よく作りますよ。', 'I love Japanese ramen and curry. I often cook them.', '일본 라멘과 카레를 아주 좋아해요. 자주 만들어요.'),
            ('アヤ', 'すごいですね！私は甘い果物が好きです。', 'That is impressive! I like sweet fruit.', '대단하네요! 저는 달콤한 과일을 좋아해요.'),
        ],
        ('What does よく mean in よく作りますよ?', 'よく作りますよ에서 よく는 무슨 뜻인가요?',
         ['Often', 'Never', 'Slightly', 'Rarely'],
         ['자주', '전혀', '조금', '드물게'],
         'Before a verb, よく often means "frequently / often".', '동사 앞에서 よく는 "자주"라는 빈도 부사로 쓰입니다.')
    ),
    (
        'imm-a1-21', 'A1', 'graded-reading', 'nature',
        '日本の四季', 'Four Seasons in Japan', '일본의 사계절',
        [
            (None, '日本には春、夏、秋、冬の四つの季節があります。', 'Japan has four seasons: spring, summer, autumn, and winter.', '일본에는 봄, 여름, 가을, 겨울의 네 계절이 있습니다.'),
            (None, '夏は暑いですが、秋は涼しくて気持ちがいいです。', 'Summer is hot, while autumn is cool and pleasant.', '여름은 덥지만 가을은 선선해서 기분이 좋습니다.'),
            (None, '冬には山に白い雪がたくさん降ります。', 'In winter, a lot of white snow falls in the mountains.', '겨울에는 산에 하얀 눈이 많이 내립니다.'),
        ],
        ('Which season is described as 涼しい (すずしい)?', '涼しい(すずしい)라고 묘사된 계절은 언제인가요?',
         ['Autumn (秋)', 'Summer (夏)', 'Winter (冬)', 'Spring (春)'],
         ['가을 (秋)', '여름 (夏)', '겨울 (冬)', '봄 (春)'],
         '涼しい (すずしい) means cool/refreshing, describing autumn here.', '涼しい(すずしい)는 선선하다는 뜻으로 가을을 묘사합니다.')
    ),

    # =========================================================================
    # A2 — 21 Coherent Elementary-Independent Passages
    # =========================================================================
    (
        'imm-a2-01', 'A2', 'dialogue', 'travel',
        'ホテルのチェックイン', 'Checking Into a Hotel', '호텔 체크인',
        [
            ('客', 'こんにちは。予約したキムと申します。', 'Hello. My name is Kim, and I have a reservation.', '안녕하세요. 예약한 김이라고 합니다.'),
            ('フロント', 'お待ちしておりました。二泊のご予約ですね。パスポートをお預かりできますか。', 'We have been expecting you. Two nights, correct? May I see your passport?', '기다리고 있었습니다. 2박 예약이시네요. 여권을 잠시 확인해도 될까요?'),
            ('客', 'はい、どうぞ。朝食は何時から食べられますか。', 'Here you go. From what time is breakfast available?', '네, 여기 있습니다. 조식은 몇 시부터 먹을 수 있나요?'),
            ('フロント', '七時から九時半まで、二階のレストランでございます。', 'From 7:00 to 9:30 at the restaurant on the second floor.', '7시부터 9시 반까지 2층 레스토랑에서 이용하실 수 있습니다.'),
        ],
        ('How many nights did the guest reserve?', '손님은 몇 박을 예약했나요?',
         ['Two nights (二泊)', 'One night', 'Three nights', 'Four nights'],
         ['2박 (二泊)', '1박', '3박', '4박'],
         '二泊 (にはく) means a stay of two nights.', '二泊(にはく)는 2박 숙박을 뜻합니다.')
    ),
    (
        'imm-a2-02', 'A2', 'graded-reading', 'health',
        '風邪をひいた週末', 'Catching a Cold on the Weekend', '감기에 걸린 주말',
        [
            (None, '金曜日の夜から喉が痛くて、少し熱が出ました。', 'Since Friday night my throat has hurt, and I developed a slight fever.', '금요일 밤부터 목이 아프고 열이 조금 났습니다.'),
            (None, '土曜日の朝、近くの病院へ行って医者に診てもらいました。', 'On Saturday morning I went to a nearby clinic and had a doctor examine me.', '토요일 아침에 근처 병원에 가서 의사에게 진찰을 받았습니다.'),
            (None, '薬を飲んで一日ゆっくり寝たら、日曜日の夕方には元気になりました。', 'After taking medicine and sleeping restfully all day, I felt better by Sunday evening.', '약을 먹고 하루 종일 푹 자니 일요일 저녁에는 기운을 차렸습니다.'),
        ],
        ('What did the narrator do on Saturday morning?', '화자는 토요일 아침에 무엇을 했나요?',
         ['Visited a nearby clinic (病院)', 'Went to work (会社)', 'Took a train trip (旅行)', 'Cooked dinner for friends'],
         ['근처 병원에 갔다 (病院)', '회사에 출근했다', '기차 여행을 갔다', '친구들에게 저녁을 요리했다'],
         '近くの病院へ行って医者に診てもらいました means going to a clinic to be examined.', '근처 병원에 가서 진찰을 받았다고 서술되어 있습니다.')
    ),
    (
        'imm-a2-03', 'A2', 'dialogue', 'daily-life',
        '靴のサイズ選び', 'Trying On Shoes at a Store', '신발 가게에서 사이즈 고르기',
        [
            ('客', 'すみません、この黒い靴を履いてみてもいいですか。', 'Excuse me, may I try on these black shoes?', '실례합니다, 이 검은 신발을 신어 봐도 될까요?'),
            ('店員', 'はい、もちろんです。サイズはおいくつですか。', 'Yes, of course. What size do you wear?', '네, 물론입니다. 사이즈가 어떻게 되시나요?'),
            ('客', '二十四センチをお願いします。少しきついので、もう一つ大きいサイズもありますか。', '24 centimeters, please. They are slightly tight, so do you have one size larger?', '24센티미터 부탁해요. 조금 꽉 끼는데 한 사이즈 큰 것도 있나요?'),
        ],
        ('Why did the customer ask for a larger size?', '손님이 더 큰 사이즈를 요청한 이유는 무엇인가요?',
         ['Because the first pair felt slightly tight (きつい)', 'Because the color was wrong', 'Because they were too expensive', 'Because they were too loose'],
         ['처음 신은 신발이 조금 꽉 끼어서 (きつい)', '색깔이 달라서', '너무 비싸서', '너무 헐거워서'],
         'きつい means tight/snug when describing clothing or shoes.', 'きつい는 옷이나 신발이 꽉 낀다는 뜻입니다.')
    ),
    (
        'imm-a2-04', 'A2', 'practical-text', 'travel',
        '電車の乗り換え案内', 'Train Transfer Notice', '전철 환승 안내',
        [
            (None, '大阪駅から京都駅へ行くときは、新快速に乗ると便利です。', 'When going from Osaka Station to Kyoto Station, taking the Special Rapid train is convenient.', '오사카역에서 교토역으로 갈 때는 신쾌속을 타면 편리합니다.'),
            (None, '途中で乗り換える必要がなく、約三十分で到着します。', 'There is no need to transfer along the way, and you arrive in about thirty minutes.', '중간에 갈아탈 필요가 없고 약 30분 만에 도착합니다.'),
            (None, 'ICカードを使えば、切符を買わずにそのまま改札を通れます。', 'If you use an IC card, you can pass straight through the ticket gate without buying a paper ticket.', 'IC카드를 쓰면 표를 사지 않고 그대로 개찰구를 통과할 수 있습니다.'),
        ],
        ('What does 乗り換える (のりかえる) mean?', '乗り換える(のりかえる)는 무슨 뜻인가요?',
         ['To transfer (trains/buses)', 'To buy a ticket', 'To miss a train', 'To check luggage'],
         ['갈아타다 (환승하다)', '표를 사다', '기차를 놓치다', '짐을 부치다'],
         '乗り換える means to change/transfer vehicles.', '乗り換える는 교통수단을 갈아타다(환승하다)라는 뜻입니다.')
    ),
    (
        'imm-a2-05', 'A2', 'graded-reading', 'food',
        '初めての料理', 'Cooking Curry for the First Time', '처음 해 본 카레 요리',
        [
            (None, '先週の日曜日、初めて自分で日本のカレーを作りました。', 'Last Sunday, I cooked Japanese curry by myself for the first time.', '지난 일요일에 처음으로 혼자 일본 카레를 만들었습니다.'),
            (None, '玉ねぎと人参とじゃがいもを小さく切って、鍋でゆっくり炒めました。', 'I cut onions, carrots, and potatoes into small pieces and sautéed them slowly in a pot.', '양파와 당근, 감자를 작게 썰어 냄비에서 천천히 볶았습니다.'),
            (None, '少し時間がかかりましたが、家族に「美味しい」と言われて嬉しかったです。', 'It took a little time, but I was happy when my family said it was delicious.', '시간이 조금 걸렸지만 가족이 맛있다고 말해 주어 기뻤습니다.'),
        ],
        ('What does 人参 (にんじん) mean in this recipe?', '이 요리법에서 人参(にんじん)은 무엇을 뜻하나요?',
         ['Carrot', 'Ginseng', 'Garlic', 'Ginger'],
         ['당근', '인삼', '마늘', '생강'],
         'In everyday Japanese, 人参 (にんじん) means carrot (a classic Korean-Japanese false friend).', '일상 일본어에서 人参(にんじん)은 인삼이 아니라 당근을 뜻합니다.')
    ),
    (
        'imm-a2-06', 'A2', 'dialogue', 'education',
        '図書館で本を借りる', 'Borrowing Books at the Library', '도서관에서 책 빌리기',
        [
            ('学生', 'すみません、この本を借りたいのですが。', 'Excuse me, I would like to borrow this book.', '실례합니다, 이 책을 빌리고 싶은데요.'),
            ('司書', '貸出カードをお持ちですか。一度に五冊まで二週間借りられます。', 'Do you have a library card? You can borrow up to five books at once for two weeks.', '대출 카드 가지고 계신가요? 한 번에 5권까지 2주 동안 빌릴 수 있습니다.'),
            ('学生', '分かりました。返す日は二十日ですね。ありがとうございます。', 'Understood. The return date is the 20th, right? Thank you.', '알겠습니다. 반납일은 20일이네요. 감사합니다.'),
        ],
        ('How long can a student keep borrowed books?', '학생은 빌린 책을 얼마나 오래 보관할 수 있나요?',
         ['Two weeks (二週間)', 'Five days', 'One month', 'Two days'],
         ['2주일 (二週間)', '5일', '한 달', '이틀'],
         '二週間 (にしゅうかん) means two weeks.', '二週間(にしゅうかん)은 2주일을 뜻합니다.')
    ),
    (
        'imm-a2-07', 'A2', 'graded-reading', 'daily-life',
        '引っ越しの準備', 'Preparing to Move Apartments', '이사 준비',
        [
            (None, '来月、大学の近くのアパートへ引っ越すことになりました。', 'Next month I am going to move to an apartment near the university.', '다음 달에 대학교 근처 아파트로 이사하게 되었습니다.'),
            (None, '今は本や服を段ボールの箱に少しずつ詰めています。', 'Right now I am packing books and clothes into cardboard boxes little by little.', '지금은 책과 옷을 골판지 상자에 조금씩 싸고 있습니다.'),
            (None, '要らない物を整理したら、部屋がとても広くなりました。', 'After sorting out things I do not need, my room became much more spacious.', '필요 없는 물건을 정리하니 방이 아주 넓어졌습니다.'),
        ],
        ('What does 引っ越す (ひっこす) mean?', '引っ越す(ひっこす)는 무슨 뜻인가요?',
         ['To move house / relocate', 'To clean a window', 'To buy furniture', 'To travel abroad'],
         ['이사하다', '창문을 닦다', '가구를 사다', '해외여행하다'],
         '引っ越す means to move residences.', '引っ越す는 집을 이사하다는 뜻입니다.')
    ),
    (
        'imm-a2-08', 'A2', 'dialogue', 'people',
        '誕生日のプレゼント', 'Choosing a Birthday Gift', '생일 선물 고르기',
        [
            ('ミキ', '来週は兄の誕生日なんです。何をあげたらいいと思いますか。', 'Next week is my older brother\'s birthday. What do you think I should give him?', '다음 주가 오빠 생일이에요. 무엇을 주면 좋을까요?'),
            ('タケシ', 'お兄さんはコーヒーが好きでしたよね。おしゃれなマグカップはどうですか。', 'Your brother likes coffee, right? How about a stylish mug?', '오빠가 커피를 좋아했죠? 멋진 머그컵은 어때요?'),
            ('ミキ', 'いいアイデアですね！明日デパートで探してみます。', 'That is a great idea! I will look for one at the department store tomorrow.', '좋은 아이디어네요! 내일 백화점에서 찾아볼게요.'),
        ],
        ('Where will Miki look for the gift?', '미키는 어디에서 선물을 찾아볼 예정인가요?',
         ['Department store (デパート)', 'Post office (郵便局)', 'Supermarket (スーパー)', 'Hospital (病院)'],
         ['백화점 (デパート)', '우체국 (郵便局)', '슈퍼마켓 (スーパー)', '병원 (病院)'],
         'デパート refers to a department store.', 'デパート는 백화점을 뜻합니다.')
    ),
    (
        'imm-a2-09', 'A2', 'practical-text', 'daily-life',
        '郵便局からの不在票', 'Missed Delivery Slip', '우체국 부재중 안내표',
        [
            (None, '本日午後二時ごろお伺いしましたが、ご不在のためお荷物をお持ち帰りしました。', 'We visited around 2:00 PM today, but since you were absent we took your package back.', '오늘 오후 2시경 방문했으나 부재중이어서 소포를 다시 가져갔습니다.'),
            (None, '再配達はインターネットまたは電話でお申し込みいただけます。', 'You can request redelivery online or by phone.', '재배송은 인터넷이나 전화로 신청하실 수 있습니다.'),
            (None, '保管期限は七日間ですので、お早めにご連絡ください。', 'The holding period is seven days, so please contact us promptly.', '보관 기한은 7일간이오니 서둘러 연락해 주십시오.'),
        ],
        ('What does 再配達 (さいはいたつ) mean?', '再配達(さいはいたつ)는 무엇을 뜻하나요?',
         ['Redelivery', 'International shipping', 'Package return refund', 'Postal savings'],
         ['재배송', '해외 배송', '반품 환불', '우체국 저축'],
         '再 (again) + 配達 (delivery) = redelivery.', '再(다시) + 配達(배달) = 재배송입니다.')
    ),
    (
        'imm-a2-10', 'A2', 'graded-reading', 'emotions',
        '初めての一人旅', 'My First Solo Trip', '처음 떠난 혼자 여행',
        [
            (None, '今年の春休みに、初めて一人で金沢へ旅行しました。', 'During spring break this year, I traveled alone to Kanazawa for the first time.', '올해 봄방학에 처음으로 혼자 가나자와로 여행을 갔습니다.'),
            (None, '出発前は少し心配でしたが、地元の人がみんな親切で安心しました。', 'I was a little worried before leaving, but the locals were all kind so I felt relieved.', '출발 전에는 조금 걱정되었지만 현지 분들이 모두 친절해서 안심했습니다.'),
            (None, '美しい庭園の写真をたくさん撮って、忘れられない思い出になりました。', 'I took many photos of the beautiful garden, and it became an unforgettable memory.', '아름다운 정원 사진을 많이 찍어 잊지 못할 추억이 되었습니다.'),
        ],
        ('How did the narrator feel after meeting the locals?', '화자는 현지 사람들을 만난 뒤 어떤 기분이 들었나요?',
         ['Relieved (安心した)', 'Angry (怒った)', 'Tired (疲れた)', 'Bored (退屈した)'],
         ['안심했다 (安心した)', '화났다 (怒った)', '피곤했다 (疲れた)', '지루했다 (退屈した)'],
         '安心する (あんしんする) means to feel relieved / at ease.', '安心する는 안심하다는 뜻입니다.')
    ),
    (
        'imm-a2-11', 'A2', 'dialogue', 'food',
        'アレルギーの確認', 'Checking Food Allergies at a Restaurant', '식당에서 알레르기 확인하기',
        [
            ('客', 'すみません、この定食にえびや卵は入っていますか。', 'Excuse me, does this set meal contain shrimp or egg?', '실례합니다, 이 정식에 새우나 달걀이 들어가나요?'),
            ('店員', '確認してまいります。えびは入っていませんが、スープに卵を使っています。', 'Let me check. It does not have shrimp, but we use egg in the soup.', '확인해 보겠습니다. 새우는 없지만 국에 달걀을 사용합니다.'),
            ('客', '教えてくださってありがとうございます。卵なしにしてもらえますか。', 'Thank you for telling me. Could you make it without egg?', '알려 주셔서 감사합니다. 달걀은 빼 주실 수 있나요?'),
        ],
        ('What does 定食 (ていしょく) refer to?', '定食(ていしょく)은 무엇을 가리키나요?',
         ['A set meal', 'A dessert menu', 'A drink refill', 'A takeout bag'],
         ['정식 (세트 식사)', '디저트 메뉴', '음료 리필', '포장 봉투'],
         '定食 is a Japanese set meal typically including rice, soup, and main/side dishes.', '定食은 밥·국·반찬이 함께 나오는 일본식 정식입니다.')
    ),
    (
        'imm-a2-12', 'A2', 'graded-reading', 'business',
        'カフェでのアルバイト', 'Part-Time Job at a Café', '카페 아르바이트',
        [
            (None, '先月から駅の近くのカフェでアルバイトを始めました。', 'Last month I started a part-time job at a café near the station.', '지난달부터 역 근처 카페에서 아르바이트를 시작했습니다.'),
            (None, '最初はレジの操作やメニューを覚えるのが難しかったです。', 'At first it was difficult to remember the cash register operation and the menu.', '처음에는 계산대 조작과 메뉴를 외우는 것이 어려웠습니다.'),
            (None, '今では慣れて、お客さんと笑顔で話せるようになりました。', 'Now I have gotten used to it and can chat with customers with a smile.', '이제는 익숙해져서 손님들과 웃으며 이야기할 수 있게 되었습니다.'),
        ],
        ('What does 慣れる (なれる) mean in the last sentence?', '마지막 문장에서 慣れる(なれる)는 무슨 뜻인가요?',
         ['To get used to / become accustomed', 'To quit a job', 'To forget quickly', 'To make a mistake'],
         ['익숙해지다', '일을 그만두다', '금방 잊어버리다', '실수하다'],
         '慣れる means to grow accustomed to something.', '慣れる는 어떤 일에 익숙해지다는 뜻입니다.')
    ),
    (
        'imm-a2-13', 'A2', 'dialogue', 'people',
        '約束の時間に遅れる連絡', 'Calling About Being Late', '약속에 늦는다고 연락하기',
        [
            ('ジュン', 'もしもし、ごめん！電車が止まってしまって、十五分くらい遅れそう。', 'Hello, sorry! The train stopped, so I will probably be about 15 minutes late.', '여보세요, 미안해! 전철이 멈춰 버려서 15분쯤 늦을 것 같아.'),
            ('ハナ', 'そうなんだ、大変だね。私はもうカフェに入って待っているから急がなくていいよ。', 'Oh no, that is rough. I am already inside the café waiting, so no need to rush.', '그렇구나, 큰일이네. 난 이미 카페에 들어가서 기다리고 있으니까 서두르지 않아도 돼.'),
            ('ジュン', 'ありがとう！着いたらすぐ連絡するね。', 'Thanks! I will message you as soon as I arrive.', '고마워! 도착하면 바로 연락할게.'),
        ],
        ('Why is Jun going to be late?', '준이 늦게 된 이유는 무엇인가요?',
         ['The train stopped (電車が止まった)', 'He overslept', 'He lost his wallet', 'He went to the wrong station'],
         ['전철이 멈춰서 (電車が止まった)', '늦잠을 자서', '지갑을 잃어버려서', '다른 역으로 가서'],
         '電車が止まってしまって explains the train halted.', '전철이 멈추어 버렸다고 말하고 있습니다.')
    ),
    (
        'imm-a2-14', 'A2', 'practical-text', 'nature',
        '明日の天気予報', 'Tomorrow\'s Weather Forecast', '내일 일기예보',
        [
            (None, '明日の朝はよく晴れますが、午後から雲が増えるでしょう。', 'Tomorrow morning will be clear and sunny, but clouds will increase from the afternoon.', '내일 아침은 맑겠지만 오후부터 구름이 많아지겠습니다.'),
            (None, '夜には強い風が吹き、冷たい雨が降る見込みです。', 'At night strong winds are expected to blow and cold rain is forecast.', '밤에는 강한 바람이 불고 차가운 비가 내릴 전망입니다.'),
            (None, 'お出かけの際は折りたたみ傘をお持ちになると安心です。', 'When going out, bringing a folding umbrella will give you peace of mind.', '외출하실 때 접이식 우산을 챙기시면 안심입니다.'),
        ],
        ('What should people bring when going out tomorrow?', '내일 외출할 때 무엇을 챙기는 것이 좋나요?',
         ['A folding umbrella (折りたたみ傘)', 'Sunglasses', 'Heavy snow boots', 'A beach towel'],
         ['접이식 우산 (折りたたみ傘)', '선글라스', '방한 부츠', '비치 타월'],
         '折りたたみ傘 means a compact folding umbrella.', '折りたたみ傘는 접이식 우산을 뜻합니다.')
    ),
    (
        'imm-a2-15', 'A2', 'graded-reading', 'daily-life',
        '朝のジョギング習慣', 'Morning Jogging Habit', '아침 조깅 습관',
        [
            (None, '健康のために、三か月前から毎朝二十分走ることにしました。', 'For my health, I decided three months ago to run for twenty minutes every morning.', '건강을 위해 세 달 전부터 매일 아침 20분씩 달리기로 했습니다.'),
            (None, '初めのころは眠くて起きるのがつらかったですが、今は体が軽いです。', 'At the beginning I was sleepy and waking up was tough, but now my body feels light.', '처음에는 졸리고 일어나기 힘들었지만 지금은 몸이 가볍습니다.'),
            (None, '川沿いの道を走ると季節の変化がよく分かって楽しいです。', 'Running along the river path lets me notice the changing seasons and feels great.', '강변 길을 달리면 계절 변화를 잘 느낄 수 있어 즐겁습니다.'),
        ],
        ('How long ago did the narrator start jogging?', '화자는 얼마나 전에 조깅을 시작했나요?',
         ['Three months ago (三か月前)', 'Three days ago', 'Three years ago', 'Last week'],
         ['3개월 전 (三か月前)', '3일 전', '3년 전', '지난주'],
         '三か月前 (さんかげつまえ) means three months ago.', '三か月前는 3개월 전을 뜻합니다.')
    ),
    (
        'imm-a2-16', 'A2', 'dialogue', 'daily-life',
        'スマホの充電ケーブル', 'Buying a Phone Charging Cable', '스마트폰 충전 케이블 사기',
        [
            ('客', 'すみません、スマートフォンの充電ケーブルはどこにありますか。', 'Excuse me, where are the smartphone charging cables?', '실례합니다, 스마트폰 충전 케이블은 어디에 있나요?'),
            ('店員', '奥の三番の棚にございます。長さは一メートルと二メートルがあります。', 'They are on shelf number 3 in the back. We have one-meter and two-meter lengths.', '안쪽 3번 진열대에 있습니다. 길이는 1미터와 2미터가 있습니다.'),
            ('客', '机の近くで使いたいので、長い方にします。ありがとうございます。', 'I want to use it near my desk, so I will take the longer one. Thank you.', '책상 근처에서 쓰고 싶어서 긴 것으로 할게요. 감사합니다.'),
        ],
        ('Which cable length does the customer choose?', '손님은 어떤 길이의 케이블을 선택했나요?',
         ['The longer two-meter one (長い方)', 'The shorter one-meter one', 'Neither of them', 'Both of them'],
         ['더 긴 2미터짜리 (長い方)', '더 짧은 1미터짜리', '둘 다 안 삼', '둘 다 삼'],
         '長い方にします means "I will decide on the longer one".', '長い方にします는 "긴 쪽으로 하겠다"는 표현입니다.')
    ),
    (
        'imm-a2-17', 'A2', 'graded-reading', 'education',
        '漢字ノートを作る工夫', 'Devising a Kanji Notebook', '한자 노트 만들기 궁리',
        [
            (None, '漢字をただ何度も書くだけでは、すぐ忘れてしまいます。', 'If you only write kanji over and over, you quickly forget them.', '한자를 그저 여러 번 쓰기만 해서는 금방 잊어버립니다.'),
            (None, 'そこで、同じ部首を持つ漢字をまとめて覚える工夫をしました。', 'So I devised a method of memorizing kanji that share the same radical together.', '그래서 같은 부수를 가진 한자를 묶어서 외우는 궁리를 했습니다.'),
            (None, '短い例文も一緒に書くと、読み方と意味が頭に残りやすいです。', 'When I write a short example sentence alongside them, readings and meanings stick much better.', '짧은 예문도 함께 적으면 읽는 법과 뜻이 머리에 잘 남습니다.'),
        ],
        ('What does 工夫 (くふう) mean here?', '여기서 工夫(くふう)는 무슨 뜻인가요?',
         ['Devising a clever method / ingenuity', 'Studying for an exam', 'Building construction', 'Forgetting something'],
         ['궁리 / 좋은 방법을 고안함', '시험 공부', '건축 공사', '무언가를 잊음'],
         '工夫 (くふう) means ingenuity/devising a method — a major Korean false friend (not 공부!).', '工夫(くふう)는 한국어 "공부"가 아니라 "궁리·고안"을 뜻합니다.')
    ),
    (
        'imm-a2-18', 'A2', 'dialogue', 'travel',
        '美術館のチケット', 'Buying Museum Tickets', '미술관 티켓 구매',
        [
            ('客', '大人一枚と学生一枚をお願いします。', 'One adult and one student ticket, please.', '성인 한 장과 학생 한 장 부탁합니다.'),
            ('係員', '学生割引がございますので、学生証を見せていただけますか。', 'We have a student discount, so could you show your student ID?', '학생 할인이 있으니 학생증을 보여 주실 수 있나요?'),
            ('客', 'はい、こちらです。館内で写真を撮っても大丈夫ですか。', 'Yes, here it is. Is it okay to take photos inside the museum?', '네, 여기 있습니다. 관내에서 사진을 찍어도 괜찮나요?'),
            ('係員', 'フラッシュを使わなければ、常設展は撮影できます。', 'As long as you do not use flash, photography is allowed in the permanent exhibition.', '플래시를 쓰지 않으면 상설전은 촬영할 수 있습니다.'),
        ],
        ('What condition applies to taking photos in the permanent exhibition?', '상설전에서 사진을 찍을 때 지켜야 할 조건은 무엇인가요?',
         ['Do not use flash (フラッシュを使わなければ)', 'Pay an extra fee', 'Only photograph paintings', 'Ask a guard every time'],
         ['플래시를 쓰지 않는 것', '추가 요금을 내는 것', '그림만 찍는 것', '매번 직원에게 허락받는 것'],
         'フラッシュを使わなければ means "if you do not use flash".', '플래시를 사용하지 않는 조건으로 촬영이 가능합니다.')
    ),
    (
        'imm-a2-19', 'A2', 'graded-reading', 'people',
        '祖母への手紙', 'A Letter to My Grandmother', '할머니께 보내는 편지',
        [
            (None, '久しぶりに田舎に住む祖母へ手紙を書きました。', 'For the first time in a while, I wrote a letter to my grandmother who lives in the countryside.', '오랜만에 시골에 사시는 할머니께 편지를 썼습니다.'),
            (None, '電話やメッセージも便利ですが、手書きの文字は温かみがあります。', 'Phone calls and messages are convenient, too, but handwritten letters carry warmth.', '전화나 메시지도 편리하지만 손글씨에는 따뜻함이 있습니다.'),
            (None, '郵便局で季節の花の切手を買って貼りました。', 'At the post office I bought a seasonal flower stamp and put it on.', '우체국에서 계절 꽃 우표를 사서 붙였습니다.'),
        ],
        ('What did the narrator buy at the post office?', '화자는 우체국에서 무엇을 샀나요?',
         ['A postage stamp (切手)', 'A train ticket (切符)', 'An envelope', 'A postcard album'],
         ['우표 (切手)', '전철표 (切符)', '봉투', '엽서 앨범'],
         '切手 (きって) means postage stamp, distinct from 切符 (きっぷ, ticket).', '切手(きって)는 우표이며 切符(표)와 구별해야 합니다.')
    ),
    (
        'imm-a2-20', 'A2', 'practical-text', 'daily-life',
        'ゴミの分別ルール', 'Neighborhood Trash Sorting Guide', '동네 쓰레기 분리배출 안내',
        [
            (None, '燃えるゴミは火曜日と金曜日の朝八時までに出してください。', 'Please put out burnable trash by 8:00 AM on Tuesdays and Fridays.', '타는 쓰레기는 화요일과 금요일 아침 8시까지 내놓아 주세요.'),
            (None, 'ペットボトルは中を軽く洗って、キャップとラベルを外します。', 'For plastic bottles, rinse the inside lightly and remove the cap and label.', '페트병은 안을 가볍게 헹구고 뚜껑과 라벨을 떼어 냅니다.'),
            (None, 'ルールを守って、きれいな街を保ちましょう。', 'Let us follow the rules and keep our town clean.', '규칙을 지켜 깨끗한 동네를 유지합시다.'),
        ],
        ('What must you do before recycling a plastic bottle?', '페트병을 버리기 전에 무엇을 해야 하나요?',
         ['Rinse lightly and remove cap & label', 'Crush it without washing', 'Put it in burnable trash', 'Leave the cap tightly closed'],
         ['가볍게 헹구고 뚜껑과 라벨을 뗀다', '씻지 않고 찌그러뜨린다', '타는 쓰레기에 넣는다', '뚜껑을 꽉 닫아 둔다'],
         '洗って、キャップとラベルを外します specifies rinsing and removing cap and label.', '안쪽을 헹구고 뚜껑과 라벨을 제거해야 합니다.')
    ),
    (
        'imm-a2-21', 'A2', 'dialogue', 'emotions',
        '試験が終わってほっとした', 'Relieved After an Exam', '시험이 끝나고 안도한 날',
        [
            ('リョウ', 'やっと期末試験が終わったね！手応えはどうだった？', 'Final exams are finally over! How did you feel you did?', '드디어 기말시험이 끝났네! 느낌은 어땠어?'),
            ('ソヨン', '昨日までずっと緊張していたけど、思ったより落ち着いて解けたよ。', 'I was nervous all the way until yesterday, but I solved it more calmly than expected.', '어제까지 계속 긴장했는데 생각보다 침착하게 풀었어.'),
            ('リョウ', 'よかったね！今日はみんなで美味しいものを食べに行こう。', 'That is great! Let us all go eat something delicious today.', '다행이다! 오늘은 다 같이 맛있는 거 먹으러 가자.'),
        ],
        ('What does 緊張する (きんちょうする) mean?', '緊張する(きんちょうする)는 무슨 뜻인가요?',
         ['To feel nervous / tense', 'To feel bored', 'To laugh loudly', 'To fall asleep'],
         ['긴장하다', '지루하다', '크게 웃다', '잠들다'],
         '緊張 (きんちょう) corresponds directly to Korean 긴장 (nervousness/tension).', '緊張(きんちょう)는 한국어 "긴장"과 의미가 일치합니다.')
    ),

    # =========================================================================
    # B1 — 21 Coherent Intermediate Passages
    # =========================================================================
    (
        'imm-b1-01', 'B1', 'dialogue', 'business',
        '会議の予定変更', 'Rescheduling a Team Meeting', '팀 회의 일정 변경',
        [
            ('佐藤', 'お疲れ様です。明日の午後二時の打ち合わせですが、少し相談があります。', 'Good work today. Regarding tomorrow\'s 2:00 PM meeting, I have a quick consultation.', '수고하십니다. 내일 오후 2시 회의 건으로 조금 상의드릴 게 있습니다.'),
            ('田中', 'どうしましたか。資料の準備が間に合いそうですか。', 'What is the matter? Will the material preparation be ready in time?', '무슨 일이신가요? 자료 준비는 시간에 맞출 수 있을까요?'),
            ('佐藤', '実は取引先から急な連絡が入りまして、四時に変更してもよろしいでしょうか。', 'Actually a client contacted us urgently; would it be alright to move it to four o\'clock?', '실은 거래처에서 급한 연락이 와서 4시로 변경해도 괜찮을까요?'),
            ('田中', '承知しました。他のメンバーにも共有しておきますね。', 'Understood. I will share the update with the other members as well.', '알겠습니다. 다른 팀원들에게도 공유해 두겠습니다.'),
        ],
        ('Why does Sato ask to move the meeting?', '사토가 회의 시간 변경을 요청한 이유는 무엇인가요?',
         ['An urgent contact came in from a client (取引先)', 'The meeting room was broken', 'The slides were accidentally deleted', 'He caught a cold'],
         ['거래처에서 급한 연락이 와서 (取引先)', '회의실이 고장 나서', '자료가 실수로 삭제되어서', '감기에 걸려서'],
         '取引先 (とりひきさき) means client/business partner.', '取引先(とりひきさき)는 거래처를 뜻하는 핵심 비즈니스 어휘입니다.')
    ),
    (
        'imm-b1-02', 'B1', 'graded-reading', 'society',
        'キャッシュレス決済の広がり', 'Growth of Cashless Payments', '현금 없는 결제의 확산',
        [
            (None, '近年、日本でもスマートフォンやカードを使ったキャッシュレス決済が急速に広がっている。', 'In recent years, cashless payments using smartphones and cards have spread rapidly in Japan as well.', '최근 일본에서도 스마트폰과 카드를 이용한 현금 없는 결제가 빠르게 확산되고 있다.'),
            (None, '小銭を探す手間が省けるうえ、利用履歴をアプリで簡単に管理できる点が支持されている。', 'People appreciate that it saves the hassle of searching for coins and lets them easily track spending history in an app.', '잔돈을 찾는 수고를 덜 수 있을 뿐 아니라 이용 내역을 앱으로 쉽게 관리할 수 있다는 점이 호응을 얻고 있다.'),
            (None, '一方で、災害時の停電に備えて少額の現金を持ち歩く習慣も依然として残っている。', 'On the other hand, the habit of carrying a small amount of cash to prepare for power outages during disasters still remains.', '한편 재해 시 정전에 대비해 소액의 현금을 들고 다니는 습관도 여전히 남아 있다.'),
        ],
        ('Why do some people still carry a small amount of cash?', '일부 사람들이 여전히 소액의 현금을 휴대하는 이유는 무엇인가요?',
         ['To prepare for power outages during disasters (災害時の停電)', 'Because apps charge high monthly fees', 'Because cards cannot be used at stations', 'Because banks require it'],
         ['재해 시 정전에 대비하기 위해 (災害時の停電)', '앱 월 이용료가 비싸서', '역에서 카드를 못 써서', '은행에서 의무화해서'],
         '災害時の停電に備えて means "in preparation for power outages during disasters".', '재해 시 정전(停電)에 대비하기 위해서라고 설명되어 있습니다.')
    ),
    (
        'imm-b1-03', 'B1', 'practical-text', 'business',
        'お礼のビジネスメール', 'Thank-You Business Email', '감사 비즈니스 이메일',
        [
            (None, '株式会社青葉・山田様。本日はお忙しい中、お時間をいただき誠にありがとうございました。', 'Dear Mr./Ms. Yamada of Aoba Co. Thank you very much for taking time out of your busy schedule today.', '주식회사 아오바 야마다 님께. 오늘 바쁘신 와중에 시간을 내어 주셔서 대단히 감사합니다.'),
            (None, 'ご提案いただいた企画について、社内で検討したうえで来週火曜日までにご連絡いたします。', 'Regarding the proposal you presented, we will review it internally and contact you by next Tuesday.', '제안해 주신 기획에 대해서는 사내에서 검토한 뒤 다음 주 화요일까지 연락드리겠습니다.'),
            (None, '今後ともどうぞよろしくお願い申し上げます。', 'We look forward to our continued partnership.', '앞으로도 잘 부탁드립니다.'),
        ],
        ('What does 検討する (けんとうする) mean in this email?', '이 이메일에서 検討する(けんとうする)는 무슨 뜻인가요?',
         ['To examine / consider carefully', 'To reject immediately', 'To print copies', 'To cancel an order'],
         ['검토하다', '즉시 거절하다', '사본을 인쇄하다', '주문을 취소하다'],
         '検討 (けんとう) matches Korean 검토 (review/consideration).', '検討(けんとう)는 한국어 "검토"와 일치하는 핵심 한자어입니다.')
    ),
    (
        'imm-b1-04', 'B1', 'graded-reading', 'technology',
        '集中力を守るスマホの使い方', 'Managing Smartphone Distractions', '집중력을 지키는 스마트폰 사용법',
        [
            (None, '勉強や仕事中に通知が鳴ると、一度途切れた集中力を取り戻すのに意外と時間がかかる。', 'When notifications chime during study or work, it takes surprisingly long to regain broken concentration.', '공부나 업무 중 알림이 울리면 한 번 끊긴 집중력을 되찾는 데 의외로 시간이 오래 걸린다.'),
            (None, 'そのため、作業を始める前にスマートフォンを別の部屋に置く人が増えている。', 'For that reason, more people are placing their smartphones in another room before starting a task.', '그래서 작업을 시작하기 전에 스마트폰을 다른 방에 두는 사람이 늘고 있다.'),
            (None, '便利な道具だからこそ、自分のペースで距離を取る工夫が大切だ。', 'Precisely because it is a convenient tool, devising ways to keep distance at your own pace is important.', '편리한 도구이기에 더욱 자신의 페이스로 거리를 두는 궁리가 중요하다.'),
        ],
        ('What does 取り戻す (とりもどす) mean?', '取り戻す(とりもどす)는 무슨 뜻인가요?',
         ['To regain / recover', 'To throw away', 'To turn off', 'To delay'],
         ['되찾다 / 회복하다', '버리다', '전원을 끄다', '미루다'],
         '取り戻す means to take back or regain something lost.', '取り戻す는 잃었던 집중력이나 물건을 되찾다는 뜻입니다.')
    ),
    (
        'imm-b1-05', 'B1', 'dialogue', 'health',
        '睡眠の質を上げる工夫', 'Improving Sleep Quality', '수면의 질을 높이는 방법',
        [
            ('ユミ', '最近、七時間寝ても朝すっきり起きられないんだよね。', 'Lately, even when I sleep seven hours I cannot wake up refreshed in the morning.', '요즘 7시간을 자도 아침에 개운하게 일어나질 못해.'),
            ('健太', '寝る直前まで画面を見ていない？僕は寝る一時間前に照明を暗くするようにしたよ。', 'Aren\'t you looking at a screen right before bed? I started dimming the lights an hour before sleeping.', '자기 직전까지 화면을 보는 거 아니야? 난 자기 한 시간 전에 조명을 어둡게 하기로 했어.'),
            ('ユミ', 'なるほど、確かに動画を見ながら寝落ちすることが多いかも。今夜から試してみる！', 'I see, I really do often fall asleep while watching videos. I will try it starting tonight!', '그렇구나, 확실히 영상을 보다가 잠드는 경우가 많긴 해. 오늘 밤부터 해 볼게!'),
        ],
        ('What habit did Kenta adopt before bedtime?', '켄타가 자기 전에 들인 습관은 무엇인가요?',
         ['Dimming the lights an hour early (照明を暗くする)', 'Drinking strong coffee', 'Exercising right before sleep', 'Setting five alarms'],
         ['한 시간 전에 조명을 어둡게 하기', '진한 커피 마시기', '자기 직전에 운동하기', '알람 다섯 개 맞추기'],
         '照明を暗くする means dimming the lighting.', '寝る一時間前に照明を暗くする라고 말했습니다.')
    ),
    (
        'imm-b1-06', 'B1', 'graded-reading', 'culture',
        '古い町家を生かした本屋', 'A Bookstore in a Restored Townhouse', '오래된 마치야를 살린 서점',
        [
            (None, '京都の細い路地を歩くと、築百年以上の町家を改装した小さな本屋が見つかる。', 'Walking down a narrow Kyoto alley, you can find a small bookstore renovated from a townhouse over a century old.', '교토의 좁은 골목을 걷다 보면 지은 지 100년이 넘은 마치야를 개조한 작은 서점을 만날 수 있다.'),
            (None, '木の香りが残る落ち着いた空間には、店主が選んだ旅や料理の本が丁寧に並んでいる。', 'In the calm space where the scent of wood lingers, travel and cooking books chosen by the owner are neatly arranged.', '나무 향이 남아 있는 차분한 공간에는 주인이 고른 여행과 요리 책이 정성스럽게 놓여 있다.'),
            (None, 'ただ本を買うだけでなく、静かな時間を味わいに訪れる常連客も多いという。', 'It is said many regular customers visit not merely to buy books, but to savor the quiet atmosphere.', '단순히 책을 살 뿐만 아니라 조용한 시간을 음미하러 찾는 단골손님도 많다고 한다.'),
        ],
        ('What does 常連客 (じょうれんきゃく) mean?', '常連客(じょうれんきゃく)은 누구를 뜻하나요?',
         ['Regular / repeat customers', 'First-time tourists', 'Book publishers', 'Delivery drivers'],
         ['단골손님', '처음 온 관광객', '출판사 직원', '배달 기사'],
         '常連客 refers to regular/loyal customers of a shop.', '常連客은 가게에 자주 찾는 단골손님을 뜻합니다.')
    ),
    (
        'imm-b1-07', 'B1', 'dialogue', 'travel',
        '新幹線の遅延と振り替え', 'Handling a Shinkansen Delay', '신칸센 지연 대처',
        [
            ('乗客', 'すみません、大雨の影響で新幹線が止まっていると聞いたのですが、再開の見込みはありますか。', 'Excuse me, I heard the Shinkansen is stopped due to heavy rain; is there an estimate for resuming?', '실례합니다, 폭우 영향으로 신칸센이 멈췄다고 들었는데 운행 재개 전망이 있나요?'),
            ('駅員', '安全確認を行っており、現時点ではあと一時間ほどかかる見通しです。', 'We are conducting safety checks, and at present it looks like it will take about another hour.', '안전 확인을 진행 중이며 현재로서는 한 시간 정도 더 걸릴 전망입니다.'),
            ('乗客', '分かりました。もし予定を変更して払い戻しをする場合、手数料はかかりますか。', 'I see. If I change plans and get a refund, is there a handling fee?', '알겠습니다. 만약 일정을 변경해 환불받는 경우 수수료가 드나요?'),
            ('駅員', '天候による運休・大幅遅延ですので、手数料なしで全額払い戻しいたします。', 'Since it is a weather suspension/major delay, we will refund the full amount without a fee.', '기상 악화로 인한 운휴·대폭 지연이므로 수수료 없이 전액 환불해 드립니다.'),
        ],
        ('What does 払い戻し (はらいもどし) mean?', '払い戻し(はらいもどし)는 무슨 뜻인가요?',
         ['Refund', 'Seat upgrade', 'Luggage storage', 'Express surcharge'],
         ['환불', '좌석 업그레이드', '수하물 보관', '특급 요금'],
         '払い戻し means a refund of a ticket or payment.', '払い戻し는 결제 금액이나 승차권 환불을 뜻합니다.')
    ),
    (
        'imm-b1-08', 'B1', 'graded-reading', 'education',
        '語学学習と毎日の短い習慣', 'Daily Micro-Habits in Language Study', '어학 학습과 매일의 짧은 습관',
        [
            (None, '週末にまとめて五時間勉強するより、毎日十五分続けた方が記憶に定着しやすい。', 'Rather than cramming five hours on the weekend, continuing for fifteen minutes daily helps memories consolidate better.', '주말에 몰아서 5시간 공부하는 것보다 매일 15분씩 이어 가는 편이 기억에 잘 정착된다.'),
            (None, '忘れる前に適切な間隔で思い出すことで、脳はその知識を重要だと判断するからだ。', 'That is because recalling knowledge at appropriate intervals before forgetting signals to the brain that it is important.', '잊어버리기 전에 적절한 간격으로 떠올림으로써 뇌가 그 지식을 중요하다고 판단하기 때문이다.'),
            (None, '完璧を目指しすぎず、疲れた日は復習だけにする柔軟さが長続きの秘訣である。', 'Not aiming too rigidly for perfection and doing only reviews on tired days is the secret to lasting consistency.', '완벽을 지나치게 추구하지 않고 피곤한 날에는 복습만 하는 유연함이 오래가는 비결이다.'),
        ],
        ('What does 定着する (ていちゃくする) mean in the first sentence?', '첫 문장에서 定着する(ていちゃくする)는 무슨 뜻인가요?',
         ['To take root / consolidate firmly', 'To disappear quickly', 'To copy down', 'To translate literally'],
         ['정착되다 / 단단히 자리 잡다', '금방 사라지다', '베껴 적다', '직역하다'],
         '定着 (ていちゃく) means becoming firmly established or retained.', '定着는 기억이나 습관이 단단히 정착된다는 뜻입니다.')
    ),
    (
        'imm-b1-09', 'B1', 'practical-text', 'society',
        '地域の防災訓練のお知らせ', 'Community Disaster Drill Notice', '지역 방재 훈련 공지',
        [
            (None, '来月十日の日曜日、午前九時より小学校の校庭で防災訓練を実施します。', 'On Sunday the 10th of next month at 9:00 AM, a disaster preparedness drill will be held in the elementary schoolyard.', '다음 달 10일 일요일 오전 9시부터 초등학교 운동장에서 방재 훈련을 실시합니다.'),
            (None, '避難経路の確認や消火器の使い方、非常食の試食などを体験できます。', 'Participants can verify evacuation routes, practice using fire extinguishers, and sample emergency rations.', '대피 경로 확인과 소화기 사용법, 비상식량 시식 등을 체험할 수 있습니다.'),
            (None, '初めて参加される方や外国籍の住民の方も歓迎いたします。', 'First-time participants and foreign residents are warmly welcomed.', '처음 참가하시는 분이나 외국 국적 주민 분들도 환영합니다.'),
        ],
        ('What does 避難経路 (ひなんけいろ) refer to?', '避難経路(ひなんけいろ)는 무엇을 가리키나요?',
         ['Evacuation route', 'Bus timetable', 'School curriculum', 'Medical prescription'],
         ['대피 경로', '버스 시간표', '학교 교육과정', '병원 처방전'],
         '避難 (evacuation) + 経路 (route) = evacuation route.', '避難(피난·대피) + 経路(경로) = 대피 경로입니다.')
    ),
    (
        'imm-b1-10', 'B1', 'dialogue', 'emotions',
        '友達への相談', 'Asking a Friend for Advice', '친구에게 고민 상담하기',
        [
            ('アキ', 'ちょっと相談に乗ってもらえる？今の仕事を続けるか、転職するか迷っているんだ。', 'Can I ask your advice? I am torn between staying at my current job or changing jobs.', '잠깐 상담 좀 해 줄 수 있어? 지금 일을 계속할지 이직할지 고민 중이야.'),
            ('ユウ', '大きな決断だね。今の職場で一番気になっているところは何？', 'That is a big decision. What bothers you most about your current workplace?', '큰 결정이네. 지금 직장에서 가장 걸리는 점이 뭐야?'),
            ('アキ', '人間関係は良いんだけど、新しい分野に挑戦する機会が少なくて。', 'The relationships are great, but there are few opportunities to challenge myself in a new field.', '인간관계는 좋은데 새로운 분야에 도전할 기회가 적어서.'),
            ('ユウ', 'それなら、焦って辞める前に話を聞ける会社をいくつか調べてみたらどうかな。', 'In that case, before quitting in a rush, how about researching a few companies you could talk with?', '그렇다면 서둘러 그만두기 전에 이야기를 들어 볼 만한 회사를 몇 군데 알아보는 건 어때?'),
        ],
        ('What is the main reason Aki is considering changing jobs?', '아키가 이직을 고민하는 주된 이유는 무엇인가요?',
         ['Few opportunities to try a new field (挑戦する機会が少ない)', 'Bad relationships with coworkers', 'Long commute distance', 'Low vacation days'],
         ['새로운 분야에 도전할 기회가 적어서', '동료들과 사이가 나빠서', '통근 거리가 멀어서', '휴가가 적어서'],
         '新しい分野に挑戦する機会が少なくて states there are few chances to try a new field.', '인간관계는 좋지만 새로운 분야에 도전할 기회가 적다고 했습니다.')
    ),
    (
        'imm-b1-11', 'B1', 'graded-reading', 'nature',
        '食品ロスを減らす取り組み', 'Efforts to Reduce Food Waste', '식품 폐기를 줄이는 노력',
        [
            (None, 'まだ食べられるのに捨てられてしまう「食品ロス」を減らす動きが各地で進んでいる。', 'Efforts to reduce "food loss"—food thrown away while still edible—are advancing in many regions.', '아직 먹을 수 있는데도 버려지는 "식품 로스"를 줄이는 움직임이 각지에서 진행되고 있다.'),
            (None, 'スーパーでは消費期限が近い商品に割引シールを貼り、すぐ食べる客に選んでもらう工夫をしている。', 'Supermarkets place discount stickers on items nearing their use-by date so shoppers eating soon will pick them.', '슈퍼마켓에서는 소비기한이 가까운 상품에 할인 스티커를 붙여 바로 먹을 손님이 선택하도록 유도하고 있다.'),
            (None, '家庭でも冷蔵庫の中を定期的に確認し、買いすぎを防ぐことが大きな一歩になる。', 'At home too, regularly checking inside the refrigerator to avoid overbuying is a major first step.', '가정에서도 냉장고 안을 정기적으로 확인해 과소비를 막는 것이 큰 첫걸음이 된다.'),
        ],
        ('What does 防ぐ (ふせぐ) mean in 買いすぎを防ぐ?', '買いすぎを防ぐ에서 防ぐ(ふせぐ)는 무슨 뜻인가요?',
         ['To prevent', 'To encourage', 'To measure', 'To deliver'],
         ['막다 / 방지하다', '장려하다', '측정하다', '배달하다'],
         '防ぐ means to prevent or guard against.', '防ぐ는 미리 막다, 방지하다는 뜻입니다.')
    ),
    (
        'imm-b1-12', 'B1', 'dialogue', 'daily-life',
        '部屋探しの条件', 'Discussing Apartment Hunting Criteria', '방 구하기 조건 상담',
        [
            ('客', '駅から歩いて十分以内で、日当たりの良い部屋を探しています。', 'I am looking for a sunny room within a ten-minute walk of the station.', '역에서 걸어서 10분 이내에 햇볕이 잘 드는 방을 찾고 있습니다.'),
            ('担当者', 'ご予算はおいくらくらいをお考えでしょうか。', 'Roughly what budget do you have in mind?', '예산은 어느 정도로 생각하고 계신가요?'),
            ('客', '管理費込みで月七万円までが理想です。あと、近くにスーパーがあると助かります。', 'Ideally up to 70,000 yen per month including management fees. Also, having a supermarket nearby would help.', '관리비 포함 월 7만 엔까지가 이상적입니다. 그리고 근처에 슈퍼가 있으면 좋겠어요.'),
        ],
        ('What does 日当たりが良い (ひあたりがいい) mean?', '日当たりが良い는 무슨 뜻인가요?',
         ['Gets good sunlight', 'Has low rent', 'Has newly painted walls', 'Is near a highway'],
         ['채광(햇볕)이 좋다', '월세가 싸다', '벽지가 새것이다', '고속도로 근처다'],
         '日当たり refers to sunlight exposure in a room or building.', '日当たり는 방에 햇볕이 드는 정도(채광)를 뜻합니다.')
    ),
    (
        'imm-b1-13', 'B1', 'graded-reading', 'business',
        'リモートワークの長所と課題', 'Pros and Challenges of Remote Work', '재택근무의 장점과 과제',
        [
            (None, '在宅勤務は通勤時間を節約でき、仕事と生活の調和を取りやすいという利点がある。', 'Working from home has the advantage of saving commuting time and making work-life balance easier.', '재택근무는 통근 시간을 아끼고 일과 삶의 조화를 맞추기 쉽다는 장점이 있다.'),
            (None, '一方で、ちょっとした疑問を同僚に気軽に聞きにくく、孤独感を感じやすいという課題も指摘されている。', 'On the other hand, challenges are noted: it is harder to casually ask colleagues quick questions, and loneliness can set in.', '반면 사소한 의문을 동료에게 편하게 묻기 어렵고 고독감을 느끼기 쉽다는 과제도 지적된다.'),
            (None, 'そのため、出社と在宅を組み合わせた働き方を採用する企業が増えている。', 'Therefore, more companies are adopting hybrid styles combining office and home work.', '그래서 출근과 재택을 결합한 근무 방식을 채택하는 기업이 늘고 있다.'),
        ],
        ('What does 利点 (りてん) mean?', '利点(りてん)은 무슨 뜻인가요?',
         ['Advantage / merit', 'Disadvantage / flaw', 'Expense / cost', 'Deadline'],
         ['장점 / 이점', '단점 / 결점', '비용', '마감 기한'],
         '利点 (りてん) matches Korean 이점 (advantage).', '利点(りてん)은 한국어 "이점·장점"을 뜻합니다.')
    ),
    (
        'imm-b1-14', 'B1', 'dialogue', 'society',
        '言葉遣いの違い', 'Subtle Differences in Politeness', '말투와 어역의 차이',
        [
            ('ジス', '昨日、先輩に「ご苦労様でした」と言ってしまって、あとで少し気になったんだ。', 'Yesterday I said "gokurousama deshita" to my senior, and later I wondered if that was okay.', '어제 선배에게 "고쿠로사마데시타"라고 말해 버렸는데 나중에 조금 신경이 쓰였어.'),
            ('マユ', 'あ、目上の人には「お疲れ様でした」を使うのが一般的だね。', 'Ah, toward superiors it is standard to use "otsukaresama deshita".', '아, 윗사람에게는 "오츠카레사마데시타"를 쓰는 게 일반적이야.'),
            ('ジス', '教えてくれてありがとう！同じ意味に見えても使い分けがあるんだね。', 'Thanks for telling me! Even expressions that look similar have distinct registers.', '알려 줘서 고마워! 같은 뜻처럼 보여도 상황에 따라 구별해서 쓰는구나.'),
        ],
        ('What does 目上の人 (めうえのひと) mean?', '目上の人(めうえのひと)는 누구를 가리키나요?',
         ['One\'s seniors / superiors', 'Younger siblings', 'Close childhood friends', 'Strangers on the street'],
         ['윗사람 / 선배·상사', '어린 동생', '어린 시절 절친', '길에서 마주친 행인'],
         '目上の人 means people of higher rank, seniority, or age.', '目上の人는 직장 상사나 선배 등 윗사람을 뜻합니다.')
    ),
    (
        'imm-b1-15', 'B1', 'graded-reading', 'health',
        '散歩がもたらす気分転換', 'How a Short Walk Refreshes the Mind', '산책이 주는 기분 전환',
        [
            (None, '机に向かって考え込んでも良い案が浮かばないとき、外の空気を吸いながら歩くと不思議と頭が整理される。', 'When staring at your desk yields no good ideas, walking outside in fresh air strangely organizes your thoughts.', '책상에 앉아 고민해도 좋은 생각이 떠오르지 않을 때 바깥 공기를 마시며 걸으면 신기하게 머리가 정리된다.'),
            (None, '景色が少しずつ変わる刺激によって、固まった視点がほぐれるからだと言われている。', 'It is said that the gentle stimulus of shifting scenery loosens rigid perspectives.', '풍경이 조금씩 바뀌는 자극 덕분에 굳어 있던 시야가 풀리기 때문이라고 한다.'),
            (None, 'たった十分の散歩でも、午後の作業効率が目に見えて上がることがある。', 'Even a ten-minute walk can visibly boost afternoon work efficiency.', '단 10분의 산책만으로도 오후 작업 효율이 눈에 띄게 올라갈 때가 있다.'),
        ],
        ('What does 気分転換 (きぶんてんかん) mean?', '気分転換(きぶんてんかん)은 무슨 뜻인가요?',
         ['A change of pace / refreshing one\'s mood', 'Changing one\'s job', 'Moving to another city', 'Memorizing vocabulary'],
         ['기분 전환', '직업 변경', '다른 도시로 이사', '어휘 암기'],
         '気分転換 corresponds directly to Korean 기분 전환 (change of pace).', '気分転換은 한국어 "기분 전환"과 정확히 일치합니다.')
    ),
    (
        'imm-b1-16', 'B1', 'practical-text', 'technology',
        'パスワード管理の注意点', 'Security Notice on Password Management', '비밀번호 관리 주의사항',
        [
            (None, '複数のサービスで同じパスワードを使い回すと、情報漏えいの危険が高まります。', 'Reusing the same password across multiple services increases the risk of data leaks.', '여러 서비스에서 같은 비밀번호를 돌려 쓰면 정보 유출 위험이 높아집니다.'),
            (None, '英数字と記号を組み合わせた長い文字列を設定し、二段階認証を有効にすることを推奨します。', 'We recommend setting a long string combining letters, numbers, and symbols and enabling two-factor authentication.', '영문·숫자·기호를 조합한 긴 문자열을 설정하고 2단계 인증을 활성화하기를 권장합니다.'),
            (None, '不審なメールに記載されたリンクは開かないようご注意ください。', 'Please take care not to open links listed in suspicious emails.', '수상한 이메일에 적힌 링크는 열지 않도록 주의해 주십시오.'),
        ],
        ('What does 推奨する (すいしょうする) mean?', '推奨する(すいしょうする)는 무슨 뜻인가요?',
         ['To recommend / advise', 'To prohibit', 'To delete', 'To ignore'],
         ['권장하다 / 추천하다', '금지하다', '삭제하다', '무시하다'],
         '推奨 means strongly recommending a practice.', '推奨는 좋은 방식을 권장한다는 뜻입니다.')
    ),
    (
        'imm-b1-17', 'B1', 'graded-reading', 'food',
        '旬の食材を味わう楽しみ', 'Enjoying Seasonal Ingredients', '제철 식재료를 맛보는 즐거움',
        [
            (None, '現代では一年中どんな野菜や果物も手に入るが、やはり「旬」の食材は香りも栄養も格別だ。', 'Today almost any vegetable or fruit is available year-round, yet seasonal ingredients are still exceptional in aroma and nutrition.', '현대에는 일 년 내내 어떤 채소나 과일도 구할 수 있지만 역시 제철 식재료는 향도 영양도 각별하다.'),
            (None, '春のたけのこ、夏のトマト、秋のきのこやさんまなど、季節ごとに食卓の彩りが変わる。', 'From spring bamboo shoots and summer tomatoes to autumn mushrooms and saury, the colors of the dining table shift with each season.', '봄의 죽순, 여름의 토마토, 가을의 버섯과 꽁치처럼 계절마다 식탁의 색감이 달라진다.'),
            (None, '旬のものを選ぶことは、値段が手頃でおいしいだけでなく、環境への負担も小さくできる。', 'Choosing seasonal produce is not only affordable and delicious, it also lowers environmental impact.', '제철 음식을 고르는 것은 가격이 적당하고 맛있을 뿐만 아니라 환경 부담도 줄일 수 있다.'),
        ],
        ('What does 旬 (しゅん) mean?', '旬(しゅん)은 무엇을 뜻하나요?',
         ['Peak season (for food/produce)', 'Expensive luxury import', 'Frozen storage', 'Spicy seasoning'],
         ['제철 (가장 맛있는 시기)', '고가 수입품', '냉동 보관', '매운 양념'],
         '旬 refers to the peak season when an ingredient is freshest and tastiest.', '旬은 식재료가 가장 맛있고 영양이 풍부한 제철을 뜻합니다.')
    ),
    (
        'imm-b1-18', 'B1', 'dialogue', 'education',
        '発表の準備とリハーサル', 'Rehearsing a Class Presentation', '수업 발표 준비와 리허설',
        [
            ('ナオ', '発表のスライド、文字が多すぎないかな。聞き手が見にくいかもしれない。', 'Do my presentation slides have too much text? They might be hard for the audience to read.', '발표 슬라이드에 글자가 너무 많지 않을까? 듣는 사람이 보기 불편할 수도 있겠어.'),
            ('ミンホ', 'うん、キーワードだけ残して図を大きくすると伝わりやすくなるよ。', 'Yeah, leaving only keywords and making the diagrams larger will make it clearer.', '응, 핵심어만 남기고 도표를 키우면 훨씬 전달이 잘 될 거야.'),
            ('ナオ', 'ありがとう！本番は十分以内だから、時間を計って練習してみよう。', 'Thanks! The actual presentation is within ten minutes, so let us time a practice run.', '고마워! 본 발표는 10분 이내니까 시간을 재며 연습해 보자.'),
        ],
        ('What advice does Minho give to improve the slides?', '민호는 슬라이드를 개선하기 위해 어떤 조언을 했나요?',
         ['Keep only keywords and enlarge diagrams', 'Add longer paragraphs', 'Read everything rapidly', 'Remove all figures'],
         ['핵심어만 남기고 도표를 크게 하기', '긴 문단 추가하기', '모든 내용을 빠르게 읽기', '도표를 전부 삭제하기'],
         'キーワードだけ残して図を大きくする advises concise keywords and bigger charts.', '키워드만 남기고 그림을 키우라고 조언했습니다.')
    ),
    (
        'imm-b1-19', 'B1', 'graded-reading', 'travel',
        'ローカル線でのんびり旅', 'Slow Travel on a Local Train', '로컬선 기차의 여유로운 여행',
        [
            (None, '目的地へ早く着くことだけを目的にせず、あえて各駅停車のローカル線に乗る旅も魅力的だ。', 'Instead of aiming solely to arrive quickly, intentionally taking an all-stops local train has its own charm.', '목적지에 빨리 도착하는 것만 목표로 삼지 않고 일부러 각역 정차 로컬선을 타는 여행도 매력적이다.'),
            (None, '車窓からは海や田園風景がゆっくり流れ、小さな駅に停まるたびに土地の空気が感じられる。', 'Ocean and rural scenery drift slowly past the window, and each small stop lets you feel the local atmosphere.', '차창 밖으로 바다와 전원 풍경이 천천히 흐르고, 작은 역에 설 때마다 그 고장의 공기가 느껴진다.'),
            (None, '効率ばかりを追い求める日常から少し離れ、移動そのものを楽しむ贅沢な時間になる。', 'Stepping slightly away from an efficiency-driven routine turns the journey itself into a restorative luxury.', '효율만 쫓는 일상에서 잠시 벗어나 이동 그 자체를 즐기는 여유로운 시간이 된다.'),
        ],
        ('What does あえて mean in あえてローカル線に乗る?', 'あえてローカル線に乗る에서 あえて는 무슨 뜻인가요?',
         ['Intentionally / deliberately (choosing the less obvious path)', 'Accidentally', 'Never', 'Secretly'],
         ['일부러 / 굳이', '실수로', '결코', '몰래'],
         'あえて expresses deliberately choosing an action despite an easier alternative.', 'あえて는 더 편한 길이 있는데도 "일부러·굳이" 선택하는 뉘앙스입니다.')
    ),
    (
        'imm-b1-20', 'B1', 'dialogue', 'daily-life',
        '修理に出すか買い替えるか', 'Repairing vs. Replacing a Laptop', '노트북 수리 vs 교체 고민',
        [
            ('客', 'パソコンの電池の減りが早くて、修理するとどのくらいかかりますか。', 'My laptop battery drains quickly; roughly how much would a repair cost?', '노트북 배터리가 빨리 닳는데 수리하면 얼마쯤 드나요?'),
            ('店員', 'バッテリー交換だけでしたら一万五千円ほどで、三日でお渡しできます。', 'For just a battery replacement it is around 15,000 yen and ready in three days.', '배터리 교체만 하시면 1만 5천 엔 정도이고 사흘 뒤에 받으실 수 있습니다.'),
            ('客', 'まだ動作自体は問題ないので、買い替えるより修理した方が良さそうですね。', 'Since performance itself is still fine, repairing seems better than replacing it.', '아직 작동 자체는 문제없으니 새로 사는 것보다 수리하는 편이 좋겠네요.'),
        ],
        ('What does 買い替える (かいかえる) mean?', '買い替える(かいかえる)는 무슨 뜻인가요?',
         ['To buy a replacement / upgrade to a new one', 'To rent temporarily', 'To borrow from a friend', 'To sell secondhand'],
         ['새것으로 교체해 사다', '임시로 빌리다', '친구에게 빌리다', '중고로 팔다'],
         '買い替える means replacing an old item by buying a new one.', '買い替える는 쓰던 물건을 새것으로 바꾸어 산다는 뜻입니다.')
    ),
    (
        'imm-b1-21', 'B1', 'graded-reading', 'emotions',
        '相手の話を最後まで聞く姿勢', 'Listening Fully Before Responding', '상대의 말을 끝까지 듣는 태도',
        [
            (None, '会話の中で、相手が話し終える前に自分の意見や助言を挟んでしまうことはないだろうか。', 'In conversation, don\'t we sometimes interject our own opinions or advice before the other person finishes speaking?', '대화 중에 상대가 말을 마치기 전에 내 의견이나 조언을 끼워 넣는 일은 없을까?'),
            (None, '相談している人の多くは、完璧な解決策よりもまず気持ちを受け止めてほしいと感じている。', 'Many people seeking advice want their feelings acknowledged first rather than an instant perfect solution.', '고민을 털어놓는 사람 대부분은 완벽한 해결책보다 먼저 자신의 마음을 받아들여 주길 바란다.'),
            (None, 'うなずきながら最後まで耳を傾けるだけで、信頼関係はぐっと深まるものだ。', 'Simply nodding and listening attentively to the end noticeably deepens mutual trust.', '고개를 끄덕이며 끝까지 귀 기울여 듣기만 해도 신뢰 관계는 훨씬 깊어지기 마련이다.'),
        ],
        ('What does 耳を傾ける (みみをかたむける) mean?', '耳を傾ける는 무슨 뜻의 관용 표현인가요?',
         ['To listen attentively', 'To ignore noise', 'To whisper quietly', 'To cover one\'s ears'],
         ['귀를 기울여 주의 깊게 듣다', '소음을 무시하다', '조용히 속삭이다', '귀를 막다'],
         '耳を傾ける is a classic idiomatic collocation meaning to listen carefully.', '耳を傾ける는 상대의 이야기에 귀를 기울인다는 대표 연어입니다.')
    ),

    # =========================================================================
    # B2 — 21 Coherent Upper-Intermediate Passages
    # =========================================================================
    (
        'imm-b2-01', 'B2', 'graded-reading', 'society',
        '統計データを読み解く力', 'Reading Statistical Data Critically', '통계 데이터를 읽어내는 힘',
        [
            (None, 'ニュースで「平均値が上昇した」と報じられても、それだけで全体の傾向を正確に把握できるとは限らない。', 'Even when the news reports that "the average rose," that alone does not necessarily capture the overall trend accurately.', '뉴스에서 "평균치가 상승했다"고 보도해도 그것만으로 전체 경향을 정확히 파악할 수 있다고 단정할 수는 없다.'),
            (None, '一部の極端な数値が平均を押し上げている場合、中央値や分布を確認しなければ実態を見誤る恐れがある。', 'If a few extreme values pull the mean upward, failing to check the median and distribution risks misjudging reality.', '일부 극단적인 수치가 평균을 끌어올린 경우 중앙값과 분포를 확인하지 않으면 실태를 오판할 우려가 있다.'),
            (None, '数字の背後にある調査対象や前提条件を吟味する姿勢が、情報社会では不可欠である。', 'An attitude of scrutinizing the survey sample and premises behind numbers is indispensable in an information society.', '숫자 이면의 조사 대상과 전제 조건을 꼼꼼히 따져 보는 태도가 정보 사회에서는 필수적이다.'),
        ],
        ('What does 見誤る (みあやまる) mean?', '見誤る(みあやまる)는 무슨 뜻인가요?',
         ['To misjudge / misread', 'To overlook kindly', 'To confirm twice', 'To predict accurately'],
         ['오판하다 / 잘못 보다', '너그럽게 넘기다', '두 번 확인하다', '정확히 예측하다'],
         '見誤る means to misjudge or mistake the true nature of something.', '見誤る는 실태나 상황을 잘못 판단하다(오판하다)라는 뜻입니다.')
    ),
    (
        'imm-b2-02', 'B2', 'graded-reading', 'business',
        '企業の持続可能性と長期視点', 'Corporate Sustainability and Long-Term Vision', '기업의 지속 가능성과 장기적 관점',
        [
            (None, '短期的な利益の最大化だけを追求する経営は、環境負荷や人材の疲弊を招きやすい。', 'Management that pursues only short-term profit maximization tends to invite environmental burdens and workforce burnout.', '단기적 이익 극대화만 추구하는 경영은 환경 부담과 인력 소진을 초래하기 쉽다.'),
            (None, '近年では、消費者や投資家も企業が社会的責任をどれだけ誠実に果たしているかを厳しく評価するようになった。', 'In recent years, both consumers and investors rigorously evaluate how sincerely companies fulfill their social responsibilities.', '최근에는 소비자와 투자자도 기업이 사회적 책임을 얼마나 성실히 수행하는지 엄격히 평가하게 되었다.'),
            (None, '持続可能な仕組みへの投資は、目先のコストに見えても中長期的な競争力の基盤となる。', 'Investment in sustainable systems, even if it looks like an immediate cost, becomes the foundation of medium- to long-term competitiveness.', '지속 가능한 구조에 대한 투자는 당장은 비용처럼 보여도 중장기적 경쟁력의 기반이 된다.'),
        ],
        ('What does 基盤 (きばん) mean?', '基盤(きばん)은 무슨 뜻인가요?',
         ['Foundation / basis', 'Obstacle / barrier', 'Temporary trend', 'Tax deduction'],
         ['기반 / 토대', '장애물', '일시적 유행', '세금 공제'],
         '基盤 (きばん) matches Korean 기반 (foundation/base).', '基盤(きばん)은 한국어 "기반"과 일치합니다.')
    ),
    (
        'imm-b2-03', 'B2', 'dialogue', 'business',
        '新プロジェクトの優先順位', 'Debating Project Priorities', '신규 프로젝트 우선순위 논의',
        [
            ('部長', '限られた予算と人員で進める以上、すべての機能を同時に開発するのは現実的ではありません。', 'Given that we are operating with limited budget and staff, developing every feature simultaneously is not realistic.', '제한된 예산과 인력으로 진행하는 이상 모든 기능을 동시에 개발하는 것은 현실적이지 않습니다.'),
            ('リー', 'おっしゃる通りです。まず利用者の不満が最も集中している検索速度の改善を最優先にすべきだと考えます。', 'You are right. I believe we should give top priority to improving search speed, where user dissatisfaction is most concentrated.', '말씀하신 대로입니다. 먼저 사용자 불만이 가장 집중된 검색 속도 개선을 최우선으로 삼아야 한다고 생각합니다.'),
            ('部長', '説得力がありますね。では第一段階の範囲を明確にしたうえで、スケジュール案をまとめてください。', 'That is persuasive. Then please clarify the Phase 1 scope and compile a draft schedule.', '설득력이 있네요. 그럼 1단계 범위를 명확히 한 뒤 일정안을 정리해 주세요.'),
        ],
        ('What does 説得力 (せっとくりょく) mean?', '説得力(せっとくりょく)은 무슨 뜻인가요?',
         ['Persuasiveness / convincing power', 'Speed of execution', 'Financial deficit', 'Strict authority'],
         ['설득력', '실행 속도', '재정 적자', '엄격한 권위'],
         '説得力 matches Korean 설득력 (persuasiveness).', '説得力은 한국어 "설득력"과 의미가 일치합니다.')
    ),
    (
        'imm-b2-04', 'B2', 'graded-reading', 'technology',
        '自動化と人間の判断力', 'Automation and Human Judgment', '자동화와 인간의 판단력',
        [
            (None, '定型業務の自動化が進むことで、人間はより創造的な課題解決に時間を割けるようになった。', 'As automation of routine tasks advances, humans can devote more time to creative problem solving.', '정형 업무의 자동화가 진전됨에 따라 인간은 더욱 창의적인 문제 해결에 시간을 할애할 수 있게 되었다.'),
            (None, 'しかし、システムの出力を無批判に受け入れてしまうと、想定外の誤りに気づく力が衰える危険がある。', 'However, accepting system outputs uncritically risks eroding our ability to spot unexpected errors.', '하지만 시스템의 출력을 무비판적으로 받아들이면 예상치 못한 오류를 알아차리는 능력이 약해질 위험이 있다.'),
            (None, '機械の強みを最大限に活かしつつ、最終的な責任と判断を人間が担う設計が求められる。', 'Designs are needed that leverage machine strengths to the fullest while keeping final responsibility and judgment with humans.', '기계의 강점을 최대한 살리면서도 최종 책임과 판단은 인간이 맡는 설계가 요구된다.'),
        ],
        ('What does 衰える (おとろえる) mean?', '衰える(おとろえる)는 무슨 뜻인가요?',
         ['To decline / weaken', 'To accelerate rapidly', 'To stabilize', 'To spread widely'],
         ['쇠퇴하다 / 약해지다', '급속히 가속하다', '안정되다', '널리 퍼지다'],
         '衰える means to weaken, decline, or deteriorate.', '衰える는 능력이나 기력이 약해지고 쇠퇴한다는 뜻입니다.')
    ),
    (
        'imm-b2-05', 'B2', 'practical-text', 'business',
        '納期遅延のお詫び通知', 'Formal Apology for Delivery Delay', '납기 지연 사과 공문',
        [
            (None, '平素は格別のご高配を賜り、厚く御礼申し上げます。', 'We express our sincere gratitude for your continued exceptional support.', '평소 각별한 배려를 베풀어 주셔서 깊이 감사드립니다.'),
            (None, 'このたび、部品調達に予想外の遅れが生じたため、当初予定しておりました発送日が三日ほど延期となる見込みです。', 'Due to an unexpected delay in parts procurement, the originally scheduled shipping date is expected to be postponed by about three days.', '이번에 부품 조달에 예상치 못한 지연이 발생하여 당초 예정했던 발송일이 사흘가량 연기될 전망입니다.'),
            (None, '多大なるご迷惑をおかけしますことを深くお詫び申し上げますとともに、再発防止に努めてまいります。', 'We deeply apologize for the great inconvenience caused and will strive to prevent any recurrence.', '큰 불편을 끼쳐 드리게 된 점 깊이 사과드리며 재발 방지에 힘쓰겠습니다.'),
        ],
        ('What caused the shipping delay?', '발송이 지연된 원인은 무엇인가요?',
         ['Unexpected delay in parts procurement (部品調達)', 'Warehouse fire', 'Address typo', 'Courier strike'],
         ['부품 조달의 예상치 못한 지연 (部品調達)', '창고 화재', '주소 오기재', '택배 파업'],
         '部品調達 (ぶひんちょうたつ) means parts procurement.', '部品調達(부품 조달)의 지연이 원인으로 명시되어 있습니다.')
    ),
    (
        'imm-b2-06', 'B2', 'graded-reading', 'emotions',
        '共感と客観性のバランス', 'Balancing Empathy and Objectivity', '공감과 객관성의 균형',
        [
            (None, '他者の苦しみに寄り添う共感力は、良好な人間関係を築くうえで欠かせない資質である。', 'Empathy that stays close to others\' distress is an indispensable quality for building healthy relationships.', '타인의 고통에 공감하는 능력은 좋은 인간관계를 쌓는 데 없어서는 안 될 자질이다.'),
            (None, 'ただし、相手の感情に過度に巻き込まれると、冷静な判断が難しくなり自分自身も消耗してしまう。', 'Yet if you become excessively swept up in another\'s emotions, calm judgment becomes difficult and you exhaust yourself.', '다만 상대의 감정에 지나치게 휘말리면 냉정한 판단이 어려워지고 스스로도 소진되고 만다.'),
            (None, '温かい関心を保ちながらも適切な境界線を引くことが、長く支え合うための知恵と言える。', 'Maintaining warm care while drawing appropriate boundaries is wisdom for supporting one another long-term.', '따뜻한 관심을 유지하면서도 적절한 경계선을 긋는 것이 오래 서로를 지탱하는 지혜라 할 수 있다.'),
        ],
        ('What does 消耗する (しょうもうする) mean here?', '여기서 消耗する(しょうもうする)는 무슨 뜻인가요?',
         ['To wear oneself out / be exhausted', 'To gain confidence', 'To celebrate', 'To compromise'],
         ['소진되다 / 기력이 닳다', '자신감을 얻다', '축하하다', '타협하다'],
         '消耗 means exhaustion or depletion of energy/resources.', '消耗는 체력이나 정신력이 소진된다는 뜻입니다.')
    ),
    (
        'imm-b2-07', 'B2', 'graded-reading', 'education',
        '要約力が理解を深める理由', 'Why Summarizing Deepens Understanding', '요약력이 이해를 깊게 하는 이유',
        [
            (None, '専門書を隅から隅まで読み終えても、本を閉じた瞬間に内容を説明できなければ真に理解したとは言えない。', 'Even after reading a specialist book cover to cover, if you cannot explain it once closed, you have not truly understood it.', '전문 서적을 구석구석 다 읽고도 책을 덮는 순간 내용을 설명하지 못하면 진정으로 이해했다고 할 수 없다.'),
            (None, '重要な論点を自分の言葉で三行に要約しようとすると、曖昧な部分がはっきりと浮かび上がる。', 'When you try to summarize the key arguments in three lines in your own words, vague spots surface clearly.', '중요한 논점을 자신의 말로 세 줄 요약해 보려 하면 모호한 부분이 뚜렷하게 드러난다.'),
            (None, 'インプットとアウトプットを往復する過程こそが、知識を応用可能な力へと変えていく。', 'The very process of alternating between input and output transforms knowledge into applicable ability.', '입력과 출력을 오가는 과정이야말로 지식을 응용 가능한 힘으로 바꾸어 간다.'),
        ],
        ('What does 浮かび上がる (うかびあがる) mean in the second sentence?', '둘째 문장에서 浮かび上がる는 무슨 뜻인가요?',
         ['To come to light / become clearly visible', 'To sink down', 'To disappear', 'To memorize effortlessly'],
         ['뚜렷이 드러나다 / 부각되다', '가라앉다', '사라지다', '저절로 외워지다'],
         '浮かび上がる metaphorically means unclear issues or patterns surfacing clearly.', '浮かび上がる는 모호한 점이나 문제가 뚜렷하게 드러난다는 뜻입니다.')
    ),
    (
        'imm-b2-08', 'B2', 'dialogue', 'society',
        '地方移住のリアル', 'The Reality of Moving to Regional Towns', '지방 이주의 현실',
        [
            ('記者', '都会から地方へ移住されて三年経ちますが、率直に言って暮らしはいかがですか。', 'Three years have passed since you moved from the city to a regional town; candidly, how is life?', '도시에서 지방으로 이주하신 지 3년이 지났는데, 솔직히 생활은 어떠신가요?'),
            ('移住者', '自然が豊かで子育ての環境には大満足ですが、車が必須な点や冬の雪かきは想像以上に大変でした。', 'Nature is abundant and I am thrilled with the child-rearing environment, though needing a car and winter snow shoveling were tougher than imagined.', '자연이 풍부하고 육아 환경에는 대만족이지만 차가 필수인 점과 겨울 제설 작업은 상상 이상으로 힘들었습니다.'),
            ('記者', '憧れだけでなく、季節ごとの生活実態を事前に体験しておくことが大切なのですね。', 'So beyond romanticized ideals, experiencing day-to-day life across seasons beforehand is crucial.', '동경뿐만 아니라 계절별 생활 실태를 미리 체험해 두는 것이 중요하군요.'),
        ],
        ('What does 率直に (そっちょくに) mean?', '率直に(そっちょくに)는 무슨 뜻인가요?',
         ['Candidly / frankly', 'Hesitantly / vaguely', 'Formally / stiffly', 'Slowly / quietly'],
         ['솔직하게 / 허심탄회하게', '망설이며', '딱딱하게', '조용히'],
         '率直 (そっちょく) corresponds to Korean 솔직 (frank/candid).', '率直(そっちょく)는 한국어 "솔직"과 일치합니다.')
    ),
    (
        'imm-b2-09', 'B2', 'graded-reading', 'nature',
        '都市のヒートアイランド対策', 'Mitigating the Urban Heat Island Effect', '도시 열섬 현상 대책',
        [
            (None, 'アスファルトやコンクリートに覆われた大都市では、夜間になっても気温が下がりにくい現象が深刻化している。', 'In large cities covered with asphalt and concrete, the phenomenon of temperatures staying high even at night is worsening.', '아스팔트와 콘크리트로 덮인 대도시에서는 밤이 되어도 기온이 잘 내려가지 않는 현상이 심각해지고 있다.'),
            (None, 'これに対し、建物の屋上緑化や遮熱性舗装の導入、風通しを考慮した都市設計が各地で進められている。', 'In response, rooftop greening, heat-reflective paving, and urban layouts designed for airflow are being promoted.', '이에 대응해 건물 옥상 녹화와 차열 포장 도입, 통풍을 고려한 도시 설계가 각지에서 추진되고 있다.'),
            (None, '街路樹を一本増やすような地道な取り組みの積み重ねが、夏の暮らしやすさを左右する。', 'Accumulating steady efforts like planting more street trees directly shapes summer livability.', '가로수를 한 그루씩 늘리는 꾸준한 노력의 축적이 여름철 거주 쾌적성을 좌우한다.'),
        ],
        ('What does 左右する (さゆうする) mean in the final sentence?', '마지막 문장에서 左右する(さゆうする)는 무슨 뜻인가요?',
         ['To strongly influence / determine', 'To turn left and right', 'To postpone', 'To measure precisely'],
         ['좌우하다 / 결정적 영향을 미치다', '좌우로 돌다', '연기하다', '정밀하게 측정하다'],
         '左右する means to decisively influence or determine an outcome.', '左右する는 결과를 크게 좌우하다는 뜻입니다.')
    ),
    (
        'imm-b2-10', 'B2', 'graded-reading', 'culture',
        '翻訳が伝える文化のニュアンス', 'How Translation Conveys Cultural Nuance', '번역이 전하는 문화적 뉘앙스',
        [
            (None, '優れた翻訳とは、単語を辞書通りに置き換える作業ではなく、元の文章が持つ空気感やリズムを再現する営みである。', 'Great translation is not swapping words verbatim from a dictionary, but recreating the atmosphere and rhythm of the original text.', '뛰어난 번역이란 단어를 사전대로 치환하는 작업이 아니라 원문이 지닌 분위기와 리듬을 재현하는 활동이다.'),
            (None, 'とくに日本語と韓国語は語順や文法が似ているからこそ、微妙な敬語や言い回しの違いを見落としやすい。', 'Precisely because Japanese and Korean share similar word order and grammar, subtle differences in honorifics and phrasing are easy to overlook.', '특히 일본어와 한국어는 어순과 문법이 비슷하기 때문에 오히려 미묘한 경어나 표현 방식의 차이를 놓치기 쉽다.'),
            (None, '文脈と背景文化への深い理解があって初めて、読み手の心に響く訳文が生まれる。', 'Only with deep understanding of context and cultural background does a translation emerge that resonates with readers.', '문맥과 배경 문화에 대한 깊은 이해가 있어야 비로소 독자의 마음에 울림을 주는 번역문이 탄생한다.'),
        ],
        ('What does 見落とす (みおとす) mean?', '見落とす(みおとす)는 무슨 뜻인가요?',
         ['To overlook / miss noticing', 'To look down upon', 'To memorize completely', 'To compare carefully'],
         ['간과하다 / 놓치다', '깔보다', '완벽히 외우다', '꼼꼼히 비교하다'],
         '見落とす means to fail to notice or overlook a detail.', '見落とす는 중요한 차이나 세부 사항을 미처 보지 못하고 놓친다는 뜻입니다.')
    ),
    (
        'imm-b2-11', 'B2', 'dialogue', 'education',
        'ゼミでの議論の進め方', 'Facilitating a University Seminar Discussion', '대학 세미나 토론 진행',
        [
            ('司会', 'ここまで賛成と反対の双方から貴重な意見が出ましたが、論点を二つに整理してみませんか。', 'We have heard valuable arguments from both sides; shall we organize the debate into two core points?', '지금까지 찬성과 반대 양측에서 귀중한 의견이 나왔는데, 논점을 두 가지로 정리해 볼까요?'),
            ('参加者', 'そうですね。経済的な実現可能性と、倫理的な妥当性を分けて検討した方が議論が噛み合いそうです。', 'Agreed. Separating economic feasibility from ethical validity will help our arguments connect better.', '그렇네요. 경제적 실현 가능성과 윤리적 타당성을 나누어 검토하는 편이 토론이 잘 맞물릴 것 같습니다.'),
            ('司会', 'ありがとうございます。ではまず実現可能性のデータから確認しましょう。', 'Thank you. Let us examine the feasibility data first.', '감사합니다. 그럼 먼저 실현 가능성 데이터부터 확인하겠습니다.'),
        ],
        ('What does 噛み合う (かみあう) mean regarding a discussion?', '토론에서 議論が噛み合う는 무슨 뜻인가요?',
         ['Arguments mesh / engage constructively with each other', 'Participants shout loudly', 'The meeting ends early', 'Everyone disagrees angrily'],
         ['논의가 서로 잘 맞물려 진행되다', '참가자들이 언성을 높이다', '회의가 일찍 끝나다', '모두가 격렬히 대립하다'],
         '噛み合う means gears or arguments engaging cleanly with one another.', '噛み合う는 톱니바퀴나 논의가 서로 잘 맞물린다는 뜻입니다.')
    ),
    (
        'imm-b2-12', 'B2', 'graded-reading', 'health',
        '予防医療への意識の高まり', 'Rising Awareness of Preventive Medicine', '예방 의료에 대한 의식 제고',
        [
            (None, '病気になってから治療するのではなく、発症そのものを防ぐ「予防医療」が注目を集めている。', 'Rather than treating illness after it strikes, "preventive medicine" that stops onset itself is attracting attention.', '병에 걸린 뒤 치료하는 것이 아니라 발병 자체를 막는 "예방 의료"가 주목받고 있다.'),
            (None, '定期的な健康診断に加え、食生活や運動習慣を客観的な数値で把握する人が増えた。', 'In addition to regular checkups, more people track their diet and exercise habits using objective metrics.', '정기 건강검진에 더해 식생활과 운동 습관을 객관적인 수치로 파악하는 사람이 늘었다.'),
            (None, '医療費の抑制だけでなく、一人ひとりが自立して暮らせる健康寿命を延ばす意義は大きい。', 'Beyond curbing medical costs, extending healthy life expectancy so individuals can live independently is hugely significant.', '의료비 억제뿐만 아니라 각자가 자립적으로 살아갈 수 있는 건강 수명을 늘리는 의의가 크다.'),
        ],
        ('What does 抑制 (よくせい) mean?', '抑制(よくせい)는 무슨 뜻인가요?',
         ['Curbing / restraining / keeping down', 'Expanding rapidly', 'Subsidizing fully', 'Postponing indefinitely'],
         ['억제 / 줄임', '급격한 확대', '전액 지원', '무기한 연기'],
         '抑制 (よくせい) matches Korean 억제 (restraint/suppression).', '抑制는 한국어 "억제"와 일치합니다.')
    ),
    (
        'imm-b2-13', 'B2', 'practical-text', 'society',
        '公共施設の利用規約改定', 'Public Facility Policy Revision', '공공시설 이용 규정 개정 안내',
        [
            (None, '市民ホールでは、より多くの団体に公平にご利用いただくため、予約規定を一部改定いたします。', 'To allow a wider range of groups fair access, the Civic Hall is revising part of its reservation policy.', '시민홀에서는 더 많은 단체가 공정하게 이용할 수 있도록 예약 규정을 일부 개정합니다.'),
            (None, '来月より同一団体による連続予約は月三回までとし、直前のキャンセルには規定の違約金が発生します。', 'Starting next month, consecutive reservations by the same group are limited to three per month, and last-minute cancellations incur a prescribed fee.', '다음 달부터 동일 단체의 연속 예약은 월 3회로 제한되며 직전 취소 시 소정의 위약금이 발생합니다.'),
            (None, '皆様のご理解とご協力をお願い申し上げます。', 'We kindly ask for your understanding and cooperation.', '여러분들의 이해와 협조를 부탁드립니다.'),
        ],
        ('What is the stated purpose of the policy revision?', '이용 규정을 개정하는 목적은 무엇인가요?',
         ['To ensure fair access for more groups (公平にご利用いただくため)', 'To close the hall for renovations', 'To raise ticket prices', 'To allow unlimited bookings'],
         ['더 많은 단체가 공정하게 이용하도록 하기 위해', '리모델링을 위해 휴관하려고', '입장료를 인상하려고', '무제한 예약을 허용하려고'],
         '公平に (こうへいに) means fairly / equitably.', '公平(공정·공평)한 이용을 보장하기 위한 개정입니다.')
    ),
    (
        'imm-b2-14', 'B2', 'graded-reading', 'technology',
        'オープンソース文化の意義', 'The Value of Open-Source Collaboration', '오픈소스 문화의 의의',
        [
            (None, '世界中の開発者が設計図を公開し合い、互いに改良を重ねるオープンソースの仕組みは現代の基盤を支えている。', 'The open-source model, where developers worldwide share blueprints and refine them together, underpins modern infrastructure.', '전 세계 개발자가 설계도를 서로 공개하고 함께 개선을 거듭하는 오픈소스 구조는 현대의 기반을 지탱하고 있다.'),
            (None, '透明性が高いため欠陥が早期に発見されやすく、特定の企業に依存しない持続性も確保できる。', 'High transparency allows defects to be spotted early and secures sustainability independent of any single company.', '투명성이 높아 결함이 조기에 발견되기 쉽고 특정 기업에 의존하지 않는 지속성도 확보할 수 있다.'),
            (None, '一方で、無償の貢献者に過度な負担が偏らないよう、資金面や運用面での支援が課題となっている。', 'Meanwhile, providing financial and operational support so undue burdens do not fall on unpaid contributors remains a challenge.', '한편 무보수 기여자에게 과도한 부담이 쏠리지 않도록 자금과 운영 면의 지원이 과제로 남아 있다.'),
        ],
        ('What does 偏る (かたよる) mean in 負担が偏らないよう?', '負担が偏らないよう에서 偏る(かたよる)는 무슨 뜻인가요?',
         ['To lean / concentrate unevenly on one side', 'To disappear completely', 'To become cheaper', 'To finish quickly'],
         ['한쪽으로 치우치다 / 쏠리다', '완전히 사라지다', '저렴해지다', '빨리 끝나다'],
         '偏る means to be biased or skewed unevenly toward one side.', '偏る는 부담이나 의견이 한쪽으로 치우친다는 뜻입니다.')
    ),
    (
        'imm-b2-15', 'B2', 'dialogue', 'business',
        '丁寧な断り方の工夫', 'Declining a Request Politely', '정중하게 거절하는 법',
        [
            ('先方', 'ぜひ来週の展示会で御社の製品もご紹介いただきたいのですが、いかがでしょうか。', 'We would very much like you to showcase your products at next week\'s exhibition; how about it?', '꼭 다음 주 전시회에서 귀사 제품도 소개해 주셨으면 하는데 어떠신가요?'),
            ('担当', '大変ありがたいお話をいただき恐縮ですが、あいにく別件の対応が重なっておりまして参加が難しい状況です。', 'We are deeply honored by your generous offer, yet unfortunately another commitment overlaps and makes participation difficult.', '매우 감사한 제안이시라 송구합니다만, 공교롭게도 다른 일정이 겹쳐 참가가 어려운 상황입니다.'),
            ('担当', '次回はぜひ前向きに検討させていただきたく、資料だけでもお送りできればと存じます。', 'Next time we would gladly consider it positively, and for now we would love to send our brochures at least.', '다음에는 꼭 긍정적으로 검토하고 싶으며 우선 자료라도 보내 드릴 수 있으면 좋겠습니다.'),
        ],
        ('What does あいにく convey here?', '여기서 あいにく는 어떤 뉘앙스를 전하나요?',
         ['Unfortunately / regrettably (softening a refusal)', 'Fortunately / luckily', 'Definitely / surely', 'Immediately / promptly'],
         ['공교롭게도 / 유감스럽게도 (완곡한 거절)', '다행히도', '틀림없이', '즉시'],
         'あいにく politely softens bad news or refusals in formal Japanese.', 'あいにく는 유감스러운 사정이나 거절을 완곡하게 전하는 격식 부사입니다.')
    ),
    (
        'imm-b2-16', 'B2', 'graded-reading', 'society',
        '歴史的建造物の保存と活用', 'Preserving and Repurposing Historic Buildings', '역사적 건축물의 보존과 활용',
        [
            (None, '老朽化した歴史的建造物を単に博物館として凍結保存するだけでは、維持費の確保が難しくなる。', 'Merely freezing aging historic buildings as static museums makes securing maintenance funds difficult.', '노후화한 역사적 건축물을 단순히 박물관으로 동결 보존하기만 해서는 유지비 확보가 어려워진다.'),
            (None, 'そこで、耐震補強を施したうえで図書館やカフェ、地域交流拠点として現代の暮らしに組み込む事例が増えている。', 'Accordingly, more cases apply seismic reinforcement and integrate them into modern life as libraries, cafés, or community hubs.', '그래서 내진 보강을 거친 뒤 도서관이나 카페, 지역 교류 거점으로 현대 생활에 접목하는 사례가 늘고 있다.'),
            (None, '過去への敬意と現代の利便性を両立させる工夫が、街の記憶を次世代へつなぐ鍵となる。', 'Balancing respect for the past with modern utility is key to passing a city\'s memory to the next generation.', '과거에 대한 경의와 현대의 편리함을 양립시키는 궁리가 도시의 기억을 다음 세대로 잇는 열쇠가 된다.'),
        ],
        ('What does 両立させる (りょうりつさせる) mean?', '両立させる(りょうりつさせる)는 무슨 뜻인가요?',
         ['To achieve both simultaneously / balance two goals', 'To choose only one option', 'To tear down old walls', 'To separate strictly'],
         ['양립시키다 / 두 가지를 함께 이루다', '하나만 선택하다', '오래된 벽을 허물다', '엄격히 분리하다'],
         '両立 (りょうりつ) matches Korean 양립 (coexisting/achieving both).', '両立는 한국어 "양립"과 의미가 일치합니다.')
    ),
    (
        'imm-b2-17', 'B2', 'graded-reading', 'emotions',
        '失敗から学び直す柔軟さ', 'Resilience in Learning From Mistakes', '실패에서 다시 배우는 유연함',
        [
            (None, '誰しも大きな失敗を経験すると、自分の能力そのものを否定されたように感じて落ち込みやすい。', 'Whenever anyone experiences a major failure, it is easy to feel downcast as if one\'s entire ability were rejected.', '누구나 큰 실패를 겪으면 자신의 능력 자체를 부정당한 듯 느껴 낙담하기 쉽다.'),
            (None, 'しかし、結果と人格を切り離して原因を冷静に分析できれば、失敗は貴重な検証データに変わる。', 'Yet if you separate outcomes from personal worth and calmly analyze causes, failure turns into valuable verification data.', '하지만 결과와 인격을 분리해 원인을 냉정히 분석할 수 있다면 실패는 귀중한 검증 데이터로 바뀐다.'),
            (None, '完璧主義を手放し、小さな修正を積み重ねる姿勢こそが着実な成長をもたらす。', 'Letting go of perfectionism and accumulating small adjustments is what brings steady growth.', '완벽주의를 내려놓고 작은 수정을 쌓아 가는 태도야말로 착실한 성장을 가져다준다.'),
        ],
        ('What does 切り離す (きりはなす) mean?', '切り離す(きりはなす)는 무슨 뜻인가요?',
         ['To separate / decouple', 'To combine tightly', 'To hide away', 'To repeat endlessly'],
         ['분리하다 / 떼어 놓다', '단단히 결합하다', '숨기다', '끝없이 반복하다'],
         '切り離す means to separate or detach two concepts or things.', '切り離す는 두 가지를 별개로 분리해 생각한다는 뜻입니다.')
    ),
    (
        'imm-b2-18', 'B2', 'dialogue', 'travel',
        'オーバーツーリズムと地域住民', 'Overtourism and Local Communities', '오버투어리즘과 지역 주민',
        [
            ('司会', '観光客の急増で地域経済が潤う一方、交通渋滞やマナー違反への懸念も高まっています。', 'While surging tourism enriches the local economy, concerns over traffic congestion and etiquette violations are also rising.', '관광객 급증으로 지역 경제가 윤택해지는 한편 교통 체증과 매너 위반에 대한 우려도 커지고 있습니다.'),
            ('専門家', '人気スポットへの一極集中を緩和するため、時間帯予約制や周辺地域への分散誘導が有効です。', 'To ease overconcentration at hotspots, timed-entry systems and dispersing visitors to surrounding areas are effective.', '인기 명소로의 일극 집중을 완화하려면 시간대 예약제와 주변 지역 분산 유도가 효과적입니다.'),
            ('司会', '訪れる側も暮らす側も心地よく過ごせる仕組みづくりが急務ですね。', 'Building systems where both visitors and residents feel comfortable is an urgent task.', '찾아오는 쪽과 살아가는 쪽 모두 쾌적하게 지낼 구조를 만드는 것이 시급하네요.'),
        ],
        ('What does 緩和する (かんわする) mean?', '緩和する(かんわする)는 무슨 뜻인가요?',
         ['To alleviate / ease', 'To intensify', 'To prohibit completely', 'To advertise'],
         ['완화하다 / 누그러뜨리다', '심화시키다', '전면 금지하다', '광고하다'],
         '緩和 (かんわ) matches Korean 완화 (mitigation/easing).', '緩和는 한국어 "완화"와 정확히 일치합니다.')
    ),
    (
        'imm-b2-19', 'B2', 'graded-reading', 'business',
        '異文化チームでの合意形成', 'Building Consensus in Cross-Cultural Teams', '다문화 팀에서의 합의 형성',
        [
            (None, '背景の異なるメンバーが集まる職場では、「言わなくても伝わる」という暗黙の了解が通用しにくい。', 'In workplaces bringing together diverse backgrounds, unspoken assumptions that "it goes without saying" rarely hold.', '배경이 다른 구성원이 모이는 직장에서는 "말하지 않아도 통한다"는 암묵적 합의가 통하기 어렵다.'),
            (None, '目的や前提条件を丁寧に言語化し、認識のずれを早い段階で擦り合わせることが不可欠になる。', 'Carefully articulating goals and premises and aligning gaps in understanding early becomes essential.', '목적과 전제 조건을 정성껏 언어화하고 인식 차이를 초기에 조율하는 것이 필수적이다.'),
            (None, '一見遠回りに見える確認作業こそが、結果的に誤解や手戻りを防ぎチームの結束を高める。', 'Confirmation work that initially looks like a detour ultimately prevents misunderstandings and rework, strengthening team cohesion.', '얼핏 돌아가는 것처럼 보이는 확인 작업이야말로 결과적으로 오해와 재작업을 막아 팀의 결속을 높인다.'),
        ],
        ('What does 手戻り (てもどり) mean?', '手戻り(てもどり)는 무슨 뜻인가요?',
         ['Rework / having to redo completed work', 'Early completion', 'Team promotion', 'Budget surplus'],
         ['재작업 / 이미 한 일을 되돌려 다시 함', '조기 완료', '팀 승진', '예산 흑자'],
         '手戻り is a common Japanese workplace term for costly rework.', '手戻り는 오해나 실수로 이전 단계로 돌아가 다시 작업하는 것을 뜻합니다.')
    ),
    (
        'imm-b2-20', 'B2', 'graded-reading', 'nature',
        '再生可能エネルギーと電力網', 'Renewable Energy and Grid Stability', '재생에너지와 전력망 안정성',
        [
            (None, '太陽光や風力といった再生可能エネルギーは発電量が天候に左右されやすいため、需給の調整が課題となる。', 'Because output from renewables like solar and wind fluctuates with weather, balancing supply and demand is challenging.', '태양광이나 풍력 같은 재생에너지는 발전량이 날씨에 좌우되기 쉬워 수급 조정이 과제가 된다.'),
            (None, 'そこで大型蓄電池の整備に加え、地域間で電力を融通し合う広域送電網の強化が進められている。', 'Thus alongside large-scale batteries, strengthening wide-area grids to share power across regions is underway.', '그래서 대형 축전지 구축과 더불어 지역 간 전력을 상호 융통하는 광역 송전망 강화가 추진되고 있다.'),
            (None, '脱炭素社会の実現には、発電技術と貯蔵・制御技術の双方を並行して磨く必要がある。', 'Realizing a decarbonized society requires advancing both generation technology and storage/control systems in parallel.', '탈탄소 사회 실현을 위해서는 발전 기술과 저장·제어 기술을 모두 병행하여 고도화해야 한다.'),
        ],
        ('What does 需給 (じゅきゅう) refer to?', '需給(じゅきゅう)는 무엇을 가리키나요?',
         ['Supply and demand', 'Income and taxes', 'Import and tariff', 'Wind and rain'],
         ['수급 (수요와 공급)', '소득과 세금', '수입과 관세', '바람과 비'],
         '需給 (需要と供給) matches Korean 수급 (supply and demand).', '需給는 수요와 공급의 줄임말로 한국어 "수급"과 일치합니다.')
    ),
    (
        'imm-b2-21', 'B2', 'practical-text', 'education',
        '論文執筆における引用の原則', 'Academic Citation Principles', '논문 집필 시 인용 원칙',
        [
            (None, '先行研究の成果を参照する際は、自分の主張と他者の見解を明確に区別して記述しなければならない。', 'When referencing prior research, you must clearly distinguish your own claims from others\' views.', '선행 연구 성과를 참조할 때는 자신의 주장과 타인의 견해를 명확히 구분해 기술해야 한다.'),
            (None, '直接引用だけでなく要約して取り入れる場合も、出典元を正確に明記することが学術的誠実さの基本である。', 'Whether quoting directly or paraphrasing, accurately citing the source is foundational to academic integrity.', '직접 인용뿐 아니라 요약해 반영할 때도 출처를 정확히 명기하는 것이 학술적 성실성의 기본이다.'),
            (None, '一次資料に遡って確認する習慣が、議論の信頼性を大きく高める。', 'The habit of tracing back to primary sources greatly elevates the credibility of an argument.', '1차 자료까지 거슬러 올라가 확인하는 습관이 논의의 신뢰성을 크게 높인다.'),
        ],
        ('What does 遡る (さかのぼる) mean here?', '여기서 遡る(さかのぼる)는 무슨 뜻인가요?',
         ['To trace back (to an earlier origin/source)', 'To skip ahead', 'To copy blindly', 'To translate freely'],
         ['거슬러 올라가다', '건너뛰다', '무단 복제하다', '자유롭게 번역하다'],
         '遡る means going upstream or tracing back to an original source.', '遡る는 원천이나 과거로 거슬러 올라간다는 뜻입니다.')
    ),

    # =========================================================================
    # C1 — 21 Coherent Advanced Passages
    # =========================================================================
    (
        'imm-c1-01', 'C1', 'graded-reading', 'academic',
        '相関関係と因果関係の峻別', 'Distinguishing Correlation From Causation', '상관관계와 인과관계의 준별',
        [
            (None, '二つの事象が連動して変動しているからといって、一方が他方を引き起こしたと即断するのは早計である。', 'Merely because two phenomena fluctuate together, jumping to the conclusion that one caused the other is premature.', '두 사상이 연동하여 변동한다고 해서 한쪽이 다른 쪽을 야기했다고 속단하는 것은 성급하다.'),
            (None, '背後に潜む交絡因子を見逃したまま政策を立案すれば、意図せぬ副作用を招きかねない。', 'Formulating policy while overlooking hidden confounding factors may well invite unintended side effects.', '배후에 숨은 교란 요인을 놓친 채 정책을 입안하면 의도치 않은 부작용을 초래할 수 있다.'),
            (None, '実証的な検証を重ね、反証可能性に開かれた議論を維持することこそが科学的態度の要諦である。', 'Repeating empirical verification and keeping discourse open to falsifiability is the crux of the scientific attitude.', '실증적 검증을 거듭하며 반증 가능성에 열린 논의를 유지하는 것이야말로 과학적 태도의 핵심이다.'),
        ],
        ('What does 早計 (そうけい) mean?', '早計(そうけい)는 무슨 뜻인가요?',
         ['Rash / premature judgment', 'Thorough planning', 'Inevitable outcome', 'Detailed calculation'],
         ['성급함 / 섣부른 판단', '치밀한 계획', '필연적 결과', '상세한 계산'],
         '早計 describes a hasty or premature conclusion.', '早計는 충분한 검토 없이 섣불리 판단함을 뜻합니다.')
    ),
    (
        'imm-c1-02', 'C1', 'graded-reading', 'society',
        '制度設計における透明性と説明責任', 'Transparency and Accountability in Institutional Design', '제도 설계의 투명성과 설명 책임',
        [
            (None, '公共政策に対する市民の信頼は、結果の良否だけでなく意思決定過程の透明性に大きく依存する。', 'Public trust in policy depends heavily not only on outcomes, but on the transparency of the decision-making process.', '공공 정책에 대한 시민의 신뢰는 결과의 좋음과 나쁨뿐 아니라 의사결정 과정의 투명성에 크게 의존한다.'),
            (None, '利害関係が錯綜する課題ほど、判断の根拠と検討された代替案を率直に開示する説明責任が問われる。', 'The more intertwined stakeholder interests are, the more accountability is demanded in candidly disclosing rationales and alternatives considered.', '이해관계가 복잡하게 얽힌 과제일수록 판단 근거와 검토된 대안을 솔직히 공개하는 설명 책임이 요구된다.'),
            (None, '手続きの正当性が担保されて初めて、意見の相違を超えた建設的な合意が可能になる。', 'Only when procedural legitimacy is guaranteed does constructive consensus across differing views become possible.', '절차적 정당성이 담보되어야 비로소 의견 차이를 넘어선 건설적 합의가 가능해진다.'),
        ],
        ('What does 担保する (たんぽする) mean in this context?', '이 문맥에서 担保する(たんぽする)는 무슨 뜻인가요?',
         ['To guarantee / ensure / safeguard', 'To postpone', 'To abolish', 'To criticize'],
         ['담보하다 / 보장하다', '연기하다', '폐지하다', '비판하다'],
         '担保する in institutional discourse means guaranteeing or securing a standard.', '제도·정책 문맥에서 担保する는 정당성이나 품질을 확실히 보장함을 뜻합니다.')
    ),
    (
        'imm-c1-03', 'C1', 'dialogue', 'academic',
        '言語変化をどう捉えるか', 'Perspectives on Linguistic Change', '언어 변화를 바라보는 시각',
        [
            ('対談者A', '新しい語法が広まるたびに「言葉の乱れ」と嘆く声がありますが、言語学の観点からはどう見ますか。', 'Whenever new usage spreads, people lament "the corruption of language"; how does linguistics view this?', '새로운 어법이 퍼질 때마다 "언어의 타락"이라고 한탄하는 목소리가 있는데, 언어학 관점에서는 어떻게 보시나요?'),
            ('研究者B', '歴史を振り返れば、今日の規範とされる表現の多くも、かつては逸脱とみなされた変化の産物です。', 'Looking back through history, many expressions considered standard today were once products of changes viewed as deviations.', '역사를 돌아보면 오늘날 규범으로 여겨지는 표현 상당수도 과거에는 일탈로 간주되던 변화의 산물입니다.'),
            ('研究者B', '大切なのは変化を一律に拒絶することではなく、場面や相手に応じた文体の幅を意識的に使い分けることです。', 'What matters is not rejecting change wholesale, but consciously navigating stylistic range according to context and audience.', '중요한 것은 변화를 일률적으로 거부하는 것이 아니라 상황과 상대에 맞는 문체의 폭을 의식적으로 구별해 쓰는 것입니다.'),
        ],
        ('What does 逸脱 (いつだつ) mean?', '逸脱(いつだつ)은 무슨 뜻인가요?',
         ['Deviation / departure from norms', 'Faithful preservation', 'Formal approval', 'Rapid translation'],
         ['일탈 / 규범에서 벗어남', '충실한 보존', '공식 승인', '신속한 번역'],
         '逸脱 (いつだつ) corresponds to Korean 일탈 (deviation).', '逸脱은 한국어 "일탈"과 의미가 일치합니다.')
    ),
    (
        'imm-c1-04', 'C1', 'graded-reading', 'business',
        '不確実性下でのリスク分散', 'Risk Diversification Under Uncertainty', '불확실성 속의 리스크 분산',
        [
            (None, '国際情勢や技術革新が急激に変化する時代において、単一の前提に依存した事業計画は脆弱と言わざるを得ない。', 'In an era of rapid geopolitical and technological shifts, business plans relying on a single premise are undeniably fragile.', '국제 정세와 기술 혁신이 급변하는 시대에 단일 전제에 의존한 사업 계획은 취약하다고 하지 않을 수 없다.'),
            (None, '最善のシナリオだけでなく、供給網の寸断や需要急減といった下振れリスクを織り込んだ複数の選択肢を用意すべきだ。', 'Beyond best-case scenarios, organizations should prepare multiple options factoring in downside risks like supply disruptions or demand drops.', '최선의 시나리오뿐 아니라 공급망 단절이나 수요 급감 같은 하방 리스크를 반영한 복수의 선택지를 마련해야 한다.'),
            (None, '平時の冗長性は一見非効率に映るものの、危機に直面した際の回復力を決定づける。', 'Redundancy during calm periods may appear inefficient at first glance, yet it determines resilience in a crisis.', '평시의 여력은 얼핏 비효율적으로 보이지만 위기에 직면했을 때의 회복력을 결정짓는다.'),
        ],
        ('What does 脆弱 (ぜいじゃく) mean?', '脆弱(ぜいじゃく)은 무슨 뜻인가요?',
         ['Fragile / vulnerable', 'Robust / resilient', 'Profitable', 'Innovative'],
         ['취약하다 / 약하다', '견고하다', '수익성이 높다', '혁신적이다'],
         '脆弱 (ぜいじゃく) matches Korean 취약 (vulnerable/fragile).', '脆弱은 한국어 "취약"과 일치하는 고급 한자어입니다.')
    ),
    (
        'imm-c1-05', 'C1', 'practical-text', 'business',
        '契約条項の解釈に関する照会', 'Formal Inquiry on Contract Clause Interpretation', '계약 조항 해석에 관한 공식 조회서',
        [
            (None, '貴社よりご提示いただきました業務委託契約書案を拝読いたしました。', 'We have carefully reviewed the draft outsourcing agreement presented by your company.', '귀사에서 제시해 주신 업무 위탁 계약서 초안을 잘 읽어 보았습니다.'),
            (None, '第七条の知的財産権の帰属につきまして、本件以前より弊社が保有する既存技術の扱いが曖昧に読める箇所がございます。', 'Regarding attribution of intellectual property rights in Article 7, there is a passage where treatment of pre-existing technology held by our company reads ambiguously.', '제7조 지식재산권 귀속과 관련하여 본 건 이전부터 당사가 보유한 기존 기술의 취급이 모호하게 읽히는 부분이 있습니다.'),
            (None, '後日の紛争を未然に防ぐため、ただし書きにて明文化する修正案を添付いたしましたのでご査収ください。', 'To prevent future disputes beforehand, we have attached a revised draft clarifying this via a proviso; please review it.', '향후 분쟁을 미연에 방지하기 위해 단서 조항으로 명문화한 수정안을 첨부하였으니 확인해 주시기 바랍니다.'),
        ],
        ('What does 未然に防ぐ (みぜんにふせぐ) mean?', '未然に防ぐ는 무슨 뜻인가요?',
         ['To prevent before it occurs', 'To resolve after a lawsuit', 'To delay indefinitely', 'To negotiate informally'],
         ['미연에 방지하다 (일어나기 전에 막다)', '소송 뒤에 해결하다', '무기한 미루다', '비공식으로 협상하다'],
         '未然に防ぐ matches Korean 미연에 방지하다 (prevent preemptively).', '未然に防ぐ는 한국어 "미연에 방지하다"와 정확히 대응합니다.')
    ),
    (
        'imm-c1-06', 'C1', 'graded-reading', 'culture',
        '古典作品が現代に問いかけるもの', 'What Classical Literature Asks Modern Readers', '고전 작품이 현대에 던지는 물음',
        [
            (None, '古典が時代を超えて読み継がれるのは、過去の風俗を記録しているからではなく、人間の普遍的な葛藤を鮮やかに描いているからだ。', 'Classics continue to be read across eras not merely because they record old customs, but because they vividly portray universal human conflicts.', '고전이 시대를 넘어 읽히는 까닭은 과거의 풍속을 기록해서가 아니라 인간의 보편적 갈등을 선명하게 그려 내기 때문이다.'),
            (None, '現代の常識とは異なる価値観に触れることで、私たちが無自覚に前提としている枠組みそのものが相対化される。', 'Encountering values unlike modern common sense relativizes the very frameworks we unconsciously take for granted.', '현대의 상식과 다른 가치관을 접함으로써 우리가 무의식중에 전제하는 틀 자체가 상대화된다.'),
            (None, '遠回りな思索を促す古典との対話は、即効性ばかりが重んじられる時代においてむしろ新鮮な知的刺激となる。', 'Dialogue with classics that invites unhurried contemplation provides fresh intellectual stimulus in an era fixated on instant results.', '돌아가는 사색을 촉구하는 고전과의 대화는 즉효성만 중시되는 시대에 오히려 신선한 지적 자극이 된다.'),
        ],
        ('What does 読み継がれる (よみつがれる) mean?', '読み継がれる는 무슨 뜻인가요?',
         ['To continue being read across generations', 'To be translated once', 'To be forgotten gradually', 'To be summarized briefly'],
         ['세대를 이어 계속 읽히다', '한 번 번역되다', '서서히 잊히다', '간략히 요약되다'],
         '〜継がれる expresses continuity handed down across generations.', '読み継がれる는 시대를 넘어 대대로 계속 읽혀 내려온다는 뜻입니다.')
    ),
    (
        'imm-c1-07', 'C1', 'graded-reading', 'technology',
        'アルゴリズムの公平性と検証可能性', 'Algorithmic Fairness and Auditability', '알고리즘의 공정성과 검증 가능성',
        [
            (None, '採用や融資の審査に数理モデルが活用されるにつれ、過去データに内在する偏見が再生産される懸念が浮上した。', 'As mathematical models are applied to hiring and lending reviews, concerns have emerged that biases embedded in historical data get reproduced.', '채용과 대출 심사에 수리 모델이 활용되면서 과거 데이터에 내재된 편견이 재생산될 우려가 부상했다.'),
            (None, '精度の高さだけでモデルの優劣を競うのではなく、なぜその判定に至ったのかを外部から検証できる設計が不可欠である。', 'Rather than competing solely on accuracy, designs enabling external auditing of how a judgment was reached are essential.', '정확도만으로 모델의 우열을 겨루기보다 왜 그 판정에 이르렀는지 외부에서 검증할 수 있는 설계가 필수적이다.'),
            (None, '技術の社会実装においては、工学的洗練と倫理的妥当性の双方を継続的に点検する体制が求められる。', 'In deploying technology socially, systems that continuously inspect both engineering sophistication and ethical validity are required.', '기술의 사회적 구현에서는 공학적 세련미와 윤리적 타당성 양쪽을 지속적으로 점검하는 체계가 요구된다.'),
        ],
        ('What does 内在する (ないざいする) mean?', '内在する(ないざいする)는 무슨 뜻인가요?',
         ['To be inherent / embedded within', 'To be externally imposed', 'To vanish overnight', 'To be publicly disclosed'],
         ['내재하다 / 안에 깃들어 있다', '외부에서 강제되다', '하룻밤에 사라지다', '공식 공개되다'],
         '内在 (ないざい) matches Korean 내재 (inherence/immanence).', '内在는 한국어 "내재"와 일치합니다.')
    ),
    (
        'imm-c1-08', 'C1', 'dialogue', 'society',
        '人口減少社会とインフラ維持', 'Shrinking Populations and Infrastructure Maintenance', '인구 감소 사회와 인프라 유지',
        [
            ('委員A', '高度経済成長期に整備された橋梁や水道管が一斉に更新時期を迎えており、自治体財政を圧迫しています。', 'Bridges and water mains built during the high-growth era are hitting renewal age all at once, straining municipal budgets.', '고도 경제성장기에 정비된 교량과 수도관이 일제히 교체 시기를 맞아 지자체 재정을 압박하고 있습니다.'),
            ('委員B', 'すべてを従来規模のまま維持するのは困難ですから、居住区域の集約と予防保全への転換が避けて通れません。', 'Maintaining everything at legacy scale is difficult, so compacting residential zones and shifting to preventive maintenance are unavoidable.', '모든 시설을 종전 규모 그대로 유지하기는 어려우므로 거주 구역 집약과 예방 보전으로의 전환을 피할 수 없습니다.'),
            ('委員A', '住民の生活権を守りつつ将来世代に過度な負債を残さない合意形成が問われていますね。', 'We face the test of building consensus that protects residents\' livelihoods without leaving excessive debt for future generations.', '주민의 생활권을 지키면서도 미래 세대에 과도한 부채를 남기지 않는 합의 형성이 시험대에 올랐네요.'),
        ],
        ('What does 避けて通れない (さけてとおれない) mean?', '避けて通れない는 무슨 뜻인가요?',
         ['Unavoidable / impossible to bypass', 'Easy to ignore', 'Optional for later', 'Already solved'],
         ['피해 갈 수 없다 / 불가피하다', '쉽게 무시할 수 있다', '나중으로 미룰 수 있다', '이미 해결되었다'],
         '避けて通れない is an idiomatic expression meaning unavoidable.', '避けて通れない는 반드시 정면으로 마주해야 하는 불가피한 과제임을 뜻합니다.')
    ),
    (
        'imm-c1-09', 'C1', 'graded-reading', 'academic',
        '学際的研究が拓く新たな地平', 'New Horizons Opened by Interdisciplinary Research', '학제 간 연구가 여는 새로운 지평',
        [
            (None, '気候変動や公衆衛生といった複合的な課題は、単一の専門領域の知見だけでは到底捉えきれない。', 'Complex challenges such as climate change and public health cannot possibly be grasped through the insights of a single discipline alone.', '기후 변화나 공중보건 같은 복합적 과제는 단일 전문 영역의 식견만으로는 도저히 다 파악할 수 없다.'),
            (None, '分野を横断する共同研究では、専門用語の定義や評価基準の相違を乗り越える根気強い対話が前提となる。', 'Cross-disciplinary collaboration presupposes patient dialogue to bridge differences in terminology and evaluation criteria.', '분야를 횡단하는 공동 연구에서는 전문 용어의 정의와 평가 기준 차이를 넘어서는 끈기 있는 대화가 전제가 된다.'),
            (None, '異なる方法論が交差する地点にこそ、既存の枠組みを刷新する独創的な仮説が芽生える。', 'Precisely where differing methodologies intersect, original hypotheses germinate that renew existing frameworks.', '서로 다른 방법론이 교차하는 지점이야말로 기존 틀을 쇄신하는 독창적 가설이 싹트는 곳이다.'),
        ],
        ('What does 刷新する (さっしんする) mean?', '刷新する(さっしんする)는 무슨 뜻인가요?',
         ['To overhaul / renew thoroughly', 'To preserve unchanged', 'To shrink slightly', 'To imitate closely'],
         ['쇄신하다 / 전면적으로 새롭게 하다', '변함없이 보존하다', '소폭 축소하다', '그대로 모방하다'],
         '刷新 (さっしん) matches Korean 쇄신 (thorough renewal/reform).', '刷新은 한국어 "쇄신"과 정확히 대응합니다.')
    ),
    (
        'imm-c1-10', 'C1', 'graded-reading', 'emotions',
        '沈黙が語るコミュニケーション', 'What Silence Communicates', '침묵이 말하는 의사소통',
        [
            (None, '言語による明示的な伝達ばかりが重視されがちだが、会話における「間」や沈黙にも豊かな意味が宿る。', 'Explicit verbal transmission tends to get all the focus, yet pauses and silence in conversation also harbor rich meaning.', '언어에 의한 명시적 전달만 중시되기 쉽지만 대화 속 "여백"과 침묵에도 풍부한 의미가 깃든다.'),
            (None, '言葉を選び抜くための静けさは、相手への敬意や思慮深さの表れとして受け止められることも少なくない。', 'Quietness taken to choose words carefully is often received as a sign of respect and thoughtfulness toward the other person.', '말을 신중히 고르기 위한 고요함은 상대에 대한 경의와 사려 깊음의 표현으로 받아들여지는 경우도 적지 않다.'),
            (None, '沈黙を気まずさとして即座に埋めようとせず、余韻を共有できる関係に成熟した信頼が表れる。', 'Mature trust shows in relationships able to share lingering resonance without hastily filling silence out of awkwardness.', '침묵을 어색함으로 여겨 즉각 메우려 들지 않고 여운을 공유할 수 있는 관계에서 성숙한 신뢰가 드러난다.'),
        ],
        ('What does 宿る (やどる) mean in 意味が宿る?', '意味が宿る에서 宿る(やどる)는 무슨 뜻인가요?',
         ['To dwell / reside / be imbued with', 'To vanish quickly', 'To travel overnight', 'To split apart'],
         ['깃들다 / 배어 있다', '금방 사라지다', '하룻밤 묵다', '갈라지다'],
         '宿る figuratively means meaning or spirit residing within something.', '宿る는 어떤 대상에 의미나 정서가 깊이 깃들어 있다는 문어적 표현입니다.')
    ),
    (
        'imm-c1-11', 'C1', 'practical-text', 'society',
        '国際シンポジウム開催趣意書', 'Prospectus for an International Symposium', '국제 심포지엄 개최 취지문',
        [
            (None, '急速なデジタル化と多極化が進展する現在、地域を越えた知の連携がかつてなく求められています。', 'Amid rapid digitalization and multipolarization today, intellectual collaboration across regions is needed more than ever.', '급속한 디지털화와 다극화가 진전되는 오늘날, 지역을 넘어선 지식의 연대가 그 어느 때보다 요구되고 있습니다.'),
            (None, '本シンポジウムは、東アジア各国の研究者と実務家が一堂に会し、持続可能な都市と文化の未来を展望する場として企画されました。', 'This symposium has been planned as a forum where researchers and practitioners across East Asia gather to envision the future of sustainable cities and culture.', '본 심포지엄은 동아시아 각국의 연구자와 실무자가 한자리에 모여 지속 가능한 도시와 문화의 미래를 전망하는 장으로 기획되었습니다.'),
            (None, '多様な視座の交錯を通じて、実践的な提言が導き出されることを期待しております。', 'We hope practical recommendations will emerge through the interplay of diverse perspectives.', '다양한 시좌의 교차를 통해 실천적인 제언이 도출되기를 기대합니다.'),
        ],
        ('What does 視座 (しざ) mean?', '視座(しざ)는 무슨 뜻인가요?',
         ['Vantage point / perspective', 'Seat assignment', 'Visual impairment', 'Budget ceiling'],
         ['시좌 / 사물을 바라보는 관점·입장', '좌석 배치', '시력 저하', '예산 상한'],
         '視座 is a formal academic term meaning one\'s standpoint or vantage point.', '視座는 학술·비평 문맥에서 사물을 바라보는 관점과 입장을 뜻합니다.')
    ),
    (
        'imm-c1-12', 'C1', 'graded-reading', 'business',
        '老舗企業の革新と伝統の均衡', 'How Centuries-Old Firms Balance Innovation and Tradition', '노포 기업의 혁신과 전통의 균형',
        [
            (None, '数百年続く老舗企業が存続し得たのは、旧来の手法を頑なに守り続けたからではない。', 'Centuries-old enterprises have survived not because they stubbornly clung to old methods unchanged.', '수백 년 이어진 노포 기업이 존속할 수 있었던 것은 구래의 방식을 완고하게 고수했기 때문이 아니다.'),
            (None, 'むしろ、時代ごとの生活様式の変容を敏感に察知し、核となる品質哲学を保ちながら製品や販路を刷新してきた点に本質がある。', 'Rather, their essence lies in keenly sensing shifts in each era\'s lifestyle and renewing products and channels while preserving their core philosophy of quality.', '오히려 시대별 생활 양식의 변화를 민감하게 포착하고 핵심 품질 철학을 지키며 제품과 판로를 쇄신해 온 점에 본질이 있다.'),
            (None, '「不易流行」という言葉が示す通り、守るべき軸と変えるべき表層を見極める眼力が長寿の条件である。', 'As the phrase "fueki ryūkō" (immutability and fluidity) suggests, discernment to judge what core to keep and what surface to adapt is the condition for longevity.', '"불역유행"이라는 말이 뜻하듯 지켜야 할 축과 바꾸어야 할 표층을 판별하는 안목이 장수의 조건이다.'),
        ],
        ('What does 見極める (みきわめる) mean?', '見極める(みきわめる)는 무슨 뜻인가요?',
         ['To discern / ascertain thoroughly', 'To give up halfway', 'To hide from view', 'To admire casually'],
         ['판별하다 / 철저히 간파하다', '도중에 포기하다', '시야에서 감추다', '가볍게 감탄하다'],
         '見極める means assessing something thoroughly to see its true essence.', '見極める는 본질과 상황을 끝까지 지켜보고 정확히 판별한다는 뜻입니다.')
    ),
    (
        'imm-c1-13', 'C1', 'graded-reading', 'nature',
        '生物多様性と生態系サービス', 'Biodiversity and Ecosystem Services', '생물다양성과 생태계 서비스',
        [
            (None, '森林の保水機能や昆虫による受粉など、人間社会は自然界がもたらす無数の恩恵の上に成り立っている。', 'Human society rests upon countless benefits provided by nature, such as forest water retention and insect pollination.', '산림의 보수 기능과 곤충에 의한 수분 등 인간 사회는 자연계가 선사하는 무수한 은혜 위에 성립되어 있다.'),
            (None, 'ひとたび生態系の均衡が崩れれば、人為的な技術で代替するには莫大な費用と歳月を要する。', 'Once ecological equilibrium collapses, substituting it with artificial technology demands enormous cost and decades.', '일단 생태계의 균형이 무너지면 인위적 기술로 대체하는 데 막대한 비용과 세월이 소요된다.'),
            (None, '自然資本を経済活動の外部に追いやるのではなく、保全そのものを合理的投資と位置づける発想の転換が急がれる。', 'Rather than pushing natural capital outside economic accounting, a paradigm shift positioning conservation itself as rational investment is urgently needed.', '자연 자본을 경제 활동의 외부로 밀어내지 않고 보전 자체를 합리적 투자로 자리매김하는 발상의 전환이 시급하다.'),
        ],
        ('What does 恩恵 (おんけい) mean?', '恩恵(おんけい)는 무슨 뜻인가요?',
         ['Blessing / benefit / boon', 'Penalty / fine', 'Pollution / damage', 'Tax burden'],
         ['은혜 / 혜택', '벌칙', '오염 피해', '세금 부담'],
         '恩恵 (おんけい) matches Korean 은혜/혜택 (benefits/blessings).', '恩恵는 자연이나 제도가 베푸는 은혜·혜택을 뜻합니다.')
    ),
    (
        'imm-c1-14', 'C1', 'dialogue', 'culture',
        '建築における余白の美学', 'The Aesthetics of Negative Space in Architecture', '건축에서의 여백의 미학',
        [
            ('建築家', '空間を設計するとき、物を詰め込むのではなく、光や風が抜ける「余白」をどう残すかを最も重視します。', 'When designing a space, rather than packing it full, I prioritize how to leave "negative space" through which light and wind pass.', '공간을 설계할 때 물건을 채워 넣기보다 빛과 바람이 스쳐 지나는 "여백"을 어떻게 남길지를 가장 중시합니다.'),
            ('聞き手', '機能性を突き詰める現代建築において、あえて用途を限定しない空間は贅沢にも感じられますね。', 'In modern architecture pursuing maximum functionality, a space whose use is deliberately left open feels almost luxurious.', '기능성을 극대화하는 현대 건축에서 일부러 용도를 한정하지 않는 공간은 사치처럼 느껴지기도 하네요.'),
            ('建築家', '用途を固定しないからこそ、住む人の季節や年齢の変化にしなやかに寄り添えるのだと思います。', 'Precisely because its use is unfixed, it can adapt supplely alongside the residents\' changing seasons and stages of life.', '용도를 고정하지 않기에 오히려 거주자의 계절과 연령 변화에 유연하게 동행할 수 있다고 생각합니다.'),
        ],
        ('What does しなやかに describe here?', '여기서 しなやかに는 어떤 성질을 묘사하나요?',
         ['Supplely / flexibly adapting without breaking', 'Rigidly / unbendingly', 'Noisily / abruptly', 'Temporarily / cheaply'],
         ['유연하고 부드럽게 적응하는 모습', '딱딱하고 경직되게', '소란스럽게', '임시방편으로'],
         'しなやか describes graceful, resilient flexibility.', 'しなやか는 부러지지 않고 부드럽고 유연하게 대응하는 성질을 뜻합니다.')
    ),
    (
        'imm-c1-15', 'C1', 'graded-reading', 'society',
        'デジタル時代の記憶とアーカイブ', 'Memory and Archiving in the Digital Age', '디지털 시대의 기억과 아카이브',
        [
            (None, '紙媒体と異なり、電子データは複製が容易である反面、保存形式の陳腐化によって一夜にして読めなくなる危うさを孕む。', 'Unlike paper, electronic data is easy to duplicate, yet harbors the peril of becoming unreadable overnight as formats turn obsolete.', '종이 매체와 달리 전자 데이터는 복제가 쉬운 반면 저장 형식의 진부화로 하루아침에 읽을 수 없게 되는 위태로움을 안고 있다.'),
            (None, 'ウェブ上の記録がリンク切れで次々と消滅する現象は、現代史の検証に深刻な空白をもたらしつつある。', 'The steady disappearance of web records via link rot is creating serious gaps in verifying contemporary history.', '웹상의 기록이 링크 단절로 잇따라 소멸하는 현상은 현대사 검증에 심각한 공백을 초래하고 있다.'),
            (None, '何を残し、どのように次世代へ引き継ぐかというアーカイブの設計は、技術問題にとどまらず文化的責任である。', 'Designing archives—deciding what to preserve and how to pass it on—is not merely a technical issue, but a cultural responsibility.', '무엇을 남기고 어떻게 다음 세대에 물려줄지 정하는 아카이브 설계는 기술 문제를 넘어선 문화적 책임이다.'),
        ],
        ('What does 孕む (はらむ) mean in 危うさを孕む?', '危うさを孕む에서 孕む(はらむ)는 무슨 뜻인가요?',
         ['To contain / harbor (latent risk or tension)', 'To eliminate completely', 'To publish openly', 'To borrow briefly'],
         ['잉태하다 / 잠재적 위험을 내포하다', '완전히 제거하다', '공식 출판하다', '잠시 빌리다'],
         '孕む figuratively means harboring a latent danger, contradiction, or possibility.', '孕む는 위험이나 모순 등을 내부에 내포하고 있다는 고급 문어 동사입니다.')
    ),
    (
        'imm-c1-16', 'C1', 'graded-reading', 'academic',
        '反事実的思考と歴史解釈', 'Counterfactual Thinking in Historical Interpretation', '반사실적 사고와 역사 해석',
        [
            (None, '歴史に「もしも」は禁物と言われることがあるが、反事実的な問いは当時の分岐点を見極める思考実験として有益だ。', 'While "what ifs" are sometimes frowned upon in history, counterfactual questions serve usefully as thought experiments to discern turning points.', '역사에 "만약"은 금물이라고들 하지만 반사실적 질문은 당시의 분기점을 판별하는 사고실험으로 유익하다.'),
            (None, '結果を知っている後世の視点から過去を必然の一直線とみなす「後知恵バイアス」を相対化できるからである。', 'That is because they counter hindsight bias, which views the past as an inevitable straight line from a vantage point knowing the outcome.', '결과를 아는 후대의 시선에서 과거를 필연적 일직선으로 보는 "사후 확신 편향"을 상대화할 수 있기 때문이다.'),
            (None, '当時の人々が直面した不確実性を想像してこそ、歴史的選択の重みが立体的に理解できる。', 'Only by imagining the uncertainty people actually faced then can we grasp the weight of historical choices in full dimension.', '당시 사람들이 직면했던 불확실성을 상상해야 비로소 역사적 선택의 무게를 입체적으로 이해할 수 있다.'),
        ],
        ('What does 分岐点 (ぶんきてん) mean?', '分岐点(ぶんきてん)은 무슨 뜻인가요?',
         ['Turning point / crossroads', 'Dead end', 'Starting line', 'Summary table'],
         ['분기점 / 갈림길', '막다른 길', '출발선', '요약표'],
         '分岐点 (ぶんきてん) matches Korean 분기점 (turning point/fork).', '分岐点은 한국어 "분기점"과 일치합니다.')
    ),
    (
        'imm-c1-17', 'C1', 'dialogue', 'business',
        '撤退判断の難しさとサンクコスト', 'The Difficulty of Exit Decisions and Sunk Costs', '철수 판단의 어려움과 매몰 비용',
        [
            ('役員A', 'これまで巨額の開発費を投じてきた事業だけに、ここで撤退すれば投資が無駄になるという反発が根強いです。', 'Precisely because we have poured huge development funds into this venture, resistance remains strong that exiting now wastes the investment.', '지금까지 거액의 개발비를 투입해 온 사업인 만큼 여기서 철수하면 투자가 헛수고가 된다는 반발이 뿌리 깊습니다.'),
            ('役員B', '既に支出した費用は戻ってきません。問うべきは、今後追加投資をして回収できる見込みがあるか否かの一点です。', 'Already-spent costs will not return. The sole question is whether future additional investment has a realistic prospect of recovery.', '이미 지출한 비용은 돌아오지 않습니다. 물어야 할 것은 향후 추가 투자를 해서 회수할 전망이 있는지 여부 단 하나입니다.'),
            ('役員A', '過去への執着を断ち切り、限られた経営資源を成長領域へ振り向ける決断が必要ですね。', 'We need the resolve to sever attachment to the past and redirect finite management resources toward growth areas.', '과거에 대한 집착을 끊고 제한된 경영 자원을 성장 영역으로 돌리는 결단이 필요하군요.'),
        ],
        ('What does 根強い (ねづよい) mean?', '根強い(ねづよい)는 무슨 뜻인가요?',
         ['Deep-rooted / persistent', 'Temporary / fleeting', 'Unanimous / welcoming', 'Careless / shallow'],
         ['뿌리 깊다 / 완강하다', '일시적이다', '만장일치로 환영하다', '경솔하다'],
         '根強い literally "strong-rooted", meaning persistent or deeply entrenched.', '根強い는 저항이나 인식이 뿌리 깊게 자리 잡았음을 뜻합니다.')
    ),
    (
        'imm-c1-18', 'C1', 'graded-reading', 'technology',
        '計測技術の発展と科学の進歩', 'How Measurement Tools Drive Scientific Progress', '계측 기술의 발전과 과학의 진보',
        [
            (None, '科学史を紐解けば、画期的な理論の多くが、これまで見えなかった微細な現象を捉える計測機器の革新に先導されてきたことが分かる。', 'Examining the history of science reveals that many breakthrough theories were spearheaded by measurement innovations capturing previously invisible phenomena.', '과학사를 들춰 보면 획기적인 이론 상당수가 이전까지 보이지 않던 미세 현상을 포착한 계측 기기 혁신에 이끌려 왔음을 알 수 있다.'),
            (None, '観測の分解能が一桁向上するたびに、既存の常識では説明のつかない異常値が現れ、新たな探究の扉が開かれる。', 'Each time observational resolution improves by an order of magnitude, anomalies inexplicable by existing assumptions emerge, opening doors to new inquiry.', '관측 분해능이 한 자릿수 향상될 때마다 기존 상식으로 설명되지 않는 이상치가 나타나 새로운 탐구의 문이 열린다.'),
            (None, '地道な機器改良を支える職人的技量と、大胆な仮説構築の両輪が科学を前進させる。', 'The twin wheels of artisanal skill supporting patient instrument refinement and bold hypothesis building drive science forward.', '꾸준한 기기 개량을 떠받치는 장인적 기량과 대담한 가설 구축이라는 두 바퀴가 과학을 전진시킨다.'),
        ],
        ('What does 紐解く (ひもとく) mean?', '紐解く(ひもとく)는 무슨 뜻인가요?',
         ['To open and examine (history/books) carefully', 'To tie tightly', 'To reject outright', 'To simplify hastily'],
         ['(역사·책 등을) 펼쳐 살피다 / 탐구하다', '단단히 묶다', '단호히 거부하다', '성급히 단순화하다'],
         '紐解く originates from untying a scroll\'s cord, meaning to read/explore deeply.', '紐解く는 두루마리 끈을 풀고 책을 살피듯 역사나 문헌을 깊이 들여다본다는 고급 표현입니다.')
    ),
    (
        'imm-c1-19', 'C1', 'practical-text', 'society',
        '環境影響評価に対する意見書', 'Public Comment on an Environmental Impact Assessment', '환경영향평가에 대한 의견서',
        [
            (None, '本計画の環境影響評価書を精査した結果、湿地帯の地下水脈への影響予測に不十分な点が見受けられます。', 'After closely examining the environmental impact assessment for this project, we find inadequacies in predicting impacts on wetland groundwater veins.', '본 계획의 환경영향평가서를 정밀 조사한 결과 습지대 지하 수맥에 대한 영향 예측에 불충분한 점이 확인됩니다.'),
            (None, '渇水期における生態系への負荷を過小評価している恐れがあるため、通年での追加観測を実施すべきと考えます。', 'Because burdens on ecosystems during dry seasons may be underestimated, we believe year-round additional observation should be conducted.', '갈수기 생태계 부하를 과소평가했을 우려가 있으므로 연중 추가 관측을 실시해야 한다고 생각합니다.'),
            (None, '地域住民との対話の場を拡充し、修正された評価結果を公開されるよう要望いたします。', 'We request expanding dialogue forums with local residents and publishing the revised assessment results.', '지역 주민과의 대화 자리를 확충하고 수정된 평가 결과를 공개해 주실 것을 요청합니다.'),
        ],
        ('What does 精査する (せいさする) mean?', '精査する(せいさする)는 무슨 뜻인가요?',
         ['To scrutinize / examine in detail', 'To skim rapidly', 'To approve automatically', 'To rewrite freely'],
         ['정밀 조사하다 / 꼼꼼히 살피다', '대충 훑어보다', '자동 승인하다', '임의로 고쳐 쓰다'],
         '精査 (せいさ) matches Korean 정사/정밀 조사 (close scrutiny).', '精査는 서류나 데이터를 정밀하게 조사·검토한다는 뜻입니다.')
    ),
    (
        'imm-c1-20', 'C1', 'graded-reading', 'emotions',
        '熟達者の直観を支える経験知', 'Tacit Experience Behind Expert Intuition', '숙달자의 직관을 떠받치는 경험지',
        [
            (None, '熟練の医師や棋士が瞬時に最適解を見抜く姿は、しばしば神秘的な天賦の才のように語られる。', 'The way seasoned doctors or shogi masters spot optimal moves instantaneously is often spoken of as a mystical innate gift.', '숙련된 의사나 기사가 순식간에 최적해를 간파하는 모습은 종종 신비로운 천부적 재능처럼 회자된다.'),
            (None, 'しかし認知科学の研究によれば、その直観の正体は膨大な事例の蓄積から無意識にパターンを照合する高度な経験知である。', 'Yet cognitive science shows that this intuition is actually sophisticated experiential knowledge matching patterns unconsciously from vast accumulated cases.', '하지만 인지과학 연구에 따르면 그 직관의 정체는 방대한 사례 축적에서 무의식적으로 패턴을 대조하는 고도의 경험지다.'),
            (None, '基礎訓練と振り返りを怠らない地道な反復こそが、確かな直観を養う唯一の土壌にほかならない。', 'Steady repetition that never neglects fundamentals and reflection is nothing other than the sole soil that nurtures reliable intuition.', '기초 훈련과 성찰을 게을리하지 않는 꾸준한 반복이야말로 확고한 직관을 기르는 유일한 토양에 다름없다.'),
        ],
        ('What does 〜にほかならない emphasize at the end?', '마지막 문장의 〜にほかならない는 무엇을 강조하나요?',
         ['"Is nothing other than..." (strong identification)', '"Is completely unrelated to..."', '"Might slightly resemble..."', '"Used to be once..."'],
         ['"~에 다름아니다 / 다름 아닌 ~이다" (강한 단정)', '"~와 전혀 무관하다"', '"~와 조금 비슷할지도 모른다"', '"한때 ~였다"'],
         '〜にほかならない is a classic C1/N1 pattern asserting "is precisely / nothing other than".', '〜にほかならない는 강한 단정을 나타내는 고급 문어 표현입니다.')
    ),
    (
        'imm-c1-21', 'C1', 'dialogue', 'academic',
        '多言語を学ぶことの意味', 'The Meaning of Learning Multiple Languages', '다언어 학습의 의미',
        [
            ('司会', '自動翻訳の精度が飛躍的に高まった今、時間と労力をかけて外国語を学ぶ意義はどこにあるのでしょうか。', 'Now that machine translation accuracy has leaped forward, where lies the value of investing time and effort to learn a foreign language?', '자동 번역 정확도가 비약적으로 높아진 지금, 시간과 노력을 들여 외국어를 배우는 의의는 어디에 있을까요?'),
            ('言語学者', '翻訳は結果としての情報を届けてくれますが、言葉の選び方に滲む感情の温度や相手との信頼関係は直接の対話でしか育めません。', 'Translation delivers information as output, yet the emotional warmth seeping through word choice and trust with another person can only be nurtured through direct dialogue.', '번역은 결과로서의 정보를 전해 주지만 단어 선택에 배어 나오는 감정의 온도와 상대와의 신뢰 관계는 직접적인 대화로만 키울 수 있습니다.'),
            ('言語学者', 'もう一つの言語を身につけることは、世界を切り取る新しいレンズを手に入れることなのです。', 'Acquiring another language means gaining a new lens through which to frame the world.', '또 하나의 언어를 익힌다는 것은 세상을 바라보는 새로운 렌즈를 손에 넣는 일입니다.'),
        ],
        ('What does 飛躍的に (ひやくてきに) mean?', '飛躍的に(ひやくてきに)는 무슨 뜻인가요?',
         ['By leaps and bounds / dramatically', 'Gradually and barely', 'Erratically / unevenly', 'Temporarily / briefly'],
         ['비약적으로 / 눈부시게', '아주 더디게', '들쭉날쭉하게', '일시적으로'],
         '飛躍的 (ひやくてき) matches Korean 비약적 (dramatic leap forward).', '飛躍的은 한국어 "비약적"과 정확히 일치합니다.')
    ),
]


def build_coherent_immersion(form_to_lexid, form_to_reading):
    """Build 105 genuinely coherent A1-C1 passages with ruby links and balanced comprehension checks."""
    out = []
    for (pid, lvl, kind, topic, t_ja, t_en, t_ko, sents, chk) in RAW_PASSAGES:
        built_sents = []
        target_ids = []
        for (speaker, ja, en, ko) in sents:
            ruby = _tokenize_with_ruby(ja, form_to_lexid, form_to_reading)
            for seg in ruby:
                lid = seg.get('lexemeId')
                if lid and lid not in target_ids:
                    target_ids.append(lid)
            s_obj = {
                'ja': ja,
                'rubySegments': ruby,
                'en': en,
                'ko': ko,
            }
            if speaker:
                s_obj['speaker'] = speaker
            built_sents.append(s_obj)

        p_en, p_ko, opts_en, opts_ko, exp_en, exp_ko = chk
        shuffled = _shuffle_check(pid, {
            'promptEn': p_en,
            'promptKo': p_ko,
            'optionsEn': opts_en,
            'optionsKo': opts_ko,
            'explanationEn': exp_en,
            'explanationKo': exp_ko,
        })

        out.append({
            'id': pid,
            'level': lvl,
            'kind': kind,
            'topic': topic,
            'titleJa': t_ja,
            'titleEn': t_en,
            'titleKo': t_ko,
            'targetVocabIds': target_ids[:14],
            'sentences': built_sents,
            'comprehensionCheck': shuffled,
        })
    return out
