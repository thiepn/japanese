#!/usr/bin/env python3
"""
Kotoba V2 — 言葉 Reproducible Content-Production Pipeline (Lexical Mastery Edition)
Builds versioned, SHA-256 checksummed, validated runtime content packs in public/data/
from lawful open datasets verified against scripts/sources-lock.json:
  - EDRDG JMdict-examples-eng 3.6.2 (CC-BY-SA 4.0)
  - EDRDG KANJIDIC2 3.6.2 (CC-BY-SA 4.0)
  - EDRDG KRADFILE 3.6.2 (CC-BY-SA 4.0)
  - KanjiVG r20260714 (CC-BY-SA 3.0)
  - Unicode Unihan Variants & Readings (Unicode License v3)
  - Wiktionary Korean & English-Korean extracts (CC-BY-SA 4.0)
  - Curated Kotoba V2 datasets (scripts/data_curated/)
"""

import gzip
import hashlib
import json
import math
import os
import re
import sys
import xml.etree.ElementTree as ET
from collections import Counter, defaultdict
from datetime import datetime, timezone

# Ensure local scripts/ imports work regardless of invocation directory
SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
if SCRIPT_DIR not in sys.path:
    sys.path.insert(0, SCRIPT_DIR)

from data_curated.korean_overrides import (
    A1_UNIT_ANCHORS,
    AUTHORED_A1_EXAMPLES,
    CORE_KO_OVERRIDES,
    CURATED_HANJA_RELATIONS,
)
from data_curated.comparisons_v2 import (
    COLLOCATION_COMPARISON_GROUPS,
    CURATED_COLLOCATIONS,
    FALSE_FRIEND_PAIRS,
    HOMOPHONE_GROUPS,
    NEAR_SYNONYM_GROUPS,
    TRANSITIVITY_PAIRS,
    build_all_comparison_groups,
)
from data_curated.immersion_v2 import build_coherent_immersion
from data_curated.v3_lexical_intelligence import (
    V3_CURATED_PITCH_CONTRASTS,
    V3_EXTRA_COLLOCATIONS,
    V3_EXTRA_HANJA_RELATIONS,
    V3_EXTRA_KO_OVERRIDES,
    V3_PRACTICAL_EXPRESSIONS,
    V3_SEMANTIC_DOMAINS,
)
from data_curated.v4_korean_enrichment import (
    V4_B1_COMPLETE_KO_OVERRIDES,
    V4_SENSE_LEVEL_KO_OVERRIDES,
)
from data_curated.v4_collocations_nuance import (
    V4_EXTRA_COLLOCATIONS,
    build_v4_extra_comparison_groups,
)
from data_curated.v4_expressions_scenarios import (
    V4_BRANCHING_SCENARIOS,
    V4_EXTRA_EXPRESSIONS,
    V4_SCENARIOS,
)
from data_curated.v4_specialized_systems import (
    V4_AFFIXES,
    V4_COUNTERS,
    V4_EXTRA_PITCH_CONTRASTS,
    V4_IDIOMS,
    V4_MIMETICS,
    V4_MORA_CONTRAST_DRILLS,
)
from data_curated.v4_immersion_series import build_v4_immersion_series

# Merge V3 & V4 verified curated Korean overrides and Hanja relations (preserving priority order)
for _k, _v in V3_EXTRA_KO_OVERRIDES.items():
    if _k not in CORE_KO_OVERRIDES:
        CORE_KO_OVERRIDES[_k] = _v
for _k, _v in V4_B1_COMPLETE_KO_OVERRIDES.items():
    if _k not in CORE_KO_OVERRIDES:
        CORE_KO_OVERRIDES[_k] = _v
for _k, _v in V3_EXTRA_HANJA_RELATIONS.items():
    if _k not in CURATED_HANJA_RELATIONS:
        CURATED_HANJA_RELATIONS[_k] = _v

RAW_DIR = os.path.join('scripts', 'raw')
OUT_DIR = os.path.join('public', 'data')
os.makedirs(OUT_DIR, exist_ok=True)

CONTENT_VERSION = '2026.12.4'

# ---------------------------------------------------------------------------
# 1. Editorial Unit Blueprint (with General Core fallback unit per level)
# ---------------------------------------------------------------------------
UNIT_BLUEPRINT = {
    'A1': [
        ('a1-u1', 'Greetings, introductions and essential expressions', '인사, 자기소개 및 필수 표현', 72, ['int', 'exp', 'greet', 'intro', 'hello', 'thank', 'sorry', 'please']),
        ('a1-u2', 'People, family and relationships', '사람, 가족 및 인간관계', 76, ['person', 'family', 'friend', 'people', 'human', 'mother', 'father', 'child', 'teacher', 'student']),
        ('a1-u3', 'Numbers, dates, time and quantities', '숫자, 날짜, 시간 및 수량', 88, ['num', 'ctr', 'time', 'date', 'day', 'month', 'year', 'hour', 'minute', 'week', 'season']),
        ('a1-u4', 'Everyday actions and common verbs', '일상 동작 및 기초 동사', 128, ['v1', 'v5', 'vs', 'vk', 'verb']),
        ('a1-u5', 'Food, drinks and basic dining', '음식, 음료 및 기본 식사', 80, ['food', 'drink', 'eat', 'meal', 'water', 'tea', 'restaurant', 'bread', 'rice', 'fruit', 'vegetable', 'meat', 'fish', 'coffee', 'milk']),
        ('a1-u6', 'Places, directions and transportation', '장소, 방향 및 교통', 84, ['place', 'station', 'train', 'direction', 'left', 'right', 'street', 'bus', 'car', 'airport', 'road', 'map', 'park', 'building']),
        ('a1-u7', 'Home, clothing, shopping and daily essentials', '집, 옷, 쇼핑 및 일상 필수 어휘', 112, ['home', 'room', 'clothes', 'shop', 'buy', 'money', 'house', 'book', 'table', 'window', 'door', 'bag', 'shoe']),
        ('a1-u8', 'Descriptions, feelings and basic adjectives', '묘사, 감정 및 기초 형용사', 96, ['adj-i', 'adj-na', 'big', 'small', 'good', 'bad', 'happy', 'color', 'warm', 'cold', 'pretty', 'quiet']),
        ('a1-u9', 'Questions, connectors and communication basics', '질문, 연결어 및 기초 의사소통', 64, ['question', 'what', 'where', 'when', 'understand', 'prt', 'pn', 'adv', 'conj']),
    ],
    'A2': [
        ('a2-u1', 'Travel, accommodation and transportation', '여행, 숙박 및 교통', 120, ['travel', 'hotel', 'ticket', 'airport', 'bus', 'map', 'trip', 'luggage', 'train', 'station', 'seat', 'flight']),
        ('a2-u2', 'Shopping, payments and everyday services', '쇼핑, 결제 및 일상 서비스', 110, ['shop', 'pay', 'price', 'bank', 'post', 'store', 'discount', 'cash', 'money', 'sell', 'buy', 'receipt']),
        ('a2-u3', 'Food, restaurants and cooking', '음식, 식당 및 요리', 110, ['cook', 'taste', 'menu', 'kitchen', 'vegetable', 'meat', 'fish', 'fruit', 'sweet', 'soup', 'dish', 'meal']),
        ('a2-u4', 'Health, body and personal care', '건강, 신체 및 개인 관리', 100, ['body', 'health', 'hospital', 'doctor', 'medicine', 'pain', 'sleep', 'sick', 'fever', 'hand', 'head', 'eye']),
        ('a2-u5', 'Work, university and education', '직장, 대학 및 교육', 120, ['work', 'school', 'study', 'class', 'office', 'company', 'exam', 'lesson', 'test', 'homework', 'job']),
        ('a2-u6', 'Friends, invitations and social interaction', '친구, 초대 및 사회적 교류', 110, ['friend', 'party', 'invite', 'promise', 'gift', 'letter', 'call', 'visit', 'meet', 'celebrate']),
        ('a2-u7', 'Home, routines and daily responsibilities', '집안일, 생활 습관 및 일상 관리', 120, ['clean', 'wash', 'furniture', 'key', 'door', 'window', 'garden', 'room', 'move', 'live', 'habit']),
        ('a2-u8', 'Weather, nature and geography', '날씨, 자연 및 지리', 100, ['weather', 'rain', 'snow', 'wind', 'mountain', 'sea', 'river', 'season', 'sky', 'sun', 'forest', 'animal']),
        ('a2-u9', 'Experiences, plans and emotions', '경험, 계획 및 감정', 130, ['plan', 'hope', 'worry', 'surprise', 'memory', 'dream', 'hobby', 'feel', 'glad', 'sad', 'enjoy']),
        ('a2-u10', 'Practical expressions and general everyday core', '실용 표현 및 일상 핵심 어휘', 180, ['exp', 'adv', 'conj', 'mistake', 'explain', 'repeat', 'meaning', 'use', 'make', 'think']),
    ],
    'B1': [
        ('b1-u1', 'Personal experiences and narratives', '개인적 경험과 이야기', 180, ['experience', 'story', 'event', 'happen', 'change', 'memory', 'past', 'remember', 'begin', 'continue']),
        ('b1-u2', 'Opinions, reasoning and explanation', '의견, 근거 및 설명', 200, ['opinion', 'reason', 'think', 'agree', 'compare', 'because', 'explain', 'decide', 'judge', 'believe']),
        ('b1-u3', 'Relationships and interpersonal communication', '인간관계와 대인 의사소통', 180, ['relation', 'trust', 'apologize', 'consult', 'feeling', 'attitude', 'partner', 'contact', 'promise']),
        ('b1-u4', 'Education and knowledge', '교육과 지식', 180, ['education', 'knowledge', 'research', 'library', 'lecture', 'skill', 'learn', 'study', 'subject', 'major']),
        ('b1-u5', 'Employment and workplace communication', '취업과 직장 내 소통', 200, ['business', 'meeting', 'salary', 'career', 'manager', 'report', 'client', 'work', 'staff', 'company']),
        ('b1-u6', 'Society, culture and everyday news', '사회, 문화 및 일상 뉴스', 220, ['society', 'culture', 'news', 'tradition', 'citizen', 'rule', 'local', 'public', 'city', 'region']),
        ('b1-u7', 'Travel and unfamiliar situations', '여행과 낯선 상황 대처', 140, ['passport', 'customs', 'delay', 'route', 'emergency', 'lost', 'guide', 'transfer', 'cancel', 'refund']),
        ('b1-u8', 'Technology, media and entertainment', '기술, 미디어 및 엔터테인먼트', 180, ['computer', 'internet', 'movie', 'music', 'video', 'app', 'data', 'screen', 'media', 'program']),
        ('b1-u9', 'Health, sports and lifestyle', '건강, 스포츠 및 라이프스타일', 160, ['exercise', 'sport', 'diet', 'stress', 'habit', 'energy', 'recovery', 'health', 'sleep', 'training']),
        ('b1-u10', 'Abstract concepts, verbs and general intermediate core', '추상 개념과 중급 핵심 어휘·연어', 360, ['concept', 'effect', 'result', 'purpose', 'method', 'degree', 'condition', 'state', 'manner']),
    ],
    'B2': [
        ('b2-u1', 'Argumentation, comparison and evaluation', '논증, 비교 및 평가', 320, ['argument', 'evaluate', 'evidence', 'contrast', 'logic', 'criterion', 'judge', 'prove', 'claim', 'compare']),
        ('b2-u2', 'Society, politics and public affairs', '사회, 정치 및 공공 사안', 320, ['politics', 'law', 'policy', 'election', 'government', 'right', 'public', 'state', 'reform', 'citizen']),
        ('b2-u3', 'Economics, business and employment', '경제, 비즈니스 및 고용', 320, ['economy', 'market', 'trade', 'finance', 'profit', 'contract', 'industry', 'cost', 'budget', 'invest']),
        ('b2-u4', 'Science, technology and research', '과학, 기술 및 연구', 320, ['science', 'experiment', 'theory', 'system', 'energy', 'analysis', 'device', 'data', 'model', 'measure']),
        ('b2-u5', 'Culture, history and media', '문화, 역사 및 미디어', 280, ['history', 'art', 'literature', 'broadcast', 'publish', 'heritage', 'critic', 'culture', 'era', 'press']),
        ('b2-u6', 'Psychology, interpersonal nuance and emotion', '심리, 대인 뉘앙스 및 감정', 240, ['psychology', 'emotion', 'empathy', 'anxiety', 'motive', 'personality', 'mind', 'mental', 'attitude']),
        ('b2-u7', 'Education and academic communication', '교육 및 학술 의사소통', 260, ['academic', 'thesis', 'scholar', 'curriculum', 'discipline', 'summary', 'paper', 'cite', 'lecture']),
        ('b2-u8', 'Health, environment and contemporary issues', '건강, 환경 및 현대 사회 과제', 260, ['environment', 'climate', 'pollution', 'medical', 'welfare', 'sustain', 'ecology', 'resource', 'energy']),
        ('b2-u9', 'Formal expressions, register and keigo', '격식 표현, 어역 및 경어', 300, ['formal', 'hon', 'hum', 'pol', 'respect', 'polite', 'courtesy', 'request', 'apology']),
        ('b2-u10', 'Sophisticated everyday vocabulary and general B2 core', '세련된 일상 어휘 및 중상급 핵심', 380, ['idiom', 'exp', 'onomatopoeia', 'figurative', 'nuance', 'subtle', 'general']),
    ],
    'C1': [
        ('c1-u1', 'Advanced argumentation and reasoning', '고급 논증과 추론', 420, ['premise', 'deduce', 'refute', 'paradox', 'hypothesis', 'valid', 'infer', 'logic', 'proof']),
        ('c1-u2', 'Nuance, modality and precise evaluation', '뉘앙스, 양태 및 정밀한 평가', 420, ['nuance', 'inevitable', 'ambiguous', 'explicit', 'implicit', 'substantial', 'strict', 'accurate']),
        ('c1-u3', 'Academic and research vocabulary', '학술 및 연구 전문 어휘', 420, ['methodology', 'empirical', 'correlate', 'paradigm', 'discourse', 'citation', 'scholar', 'theory']),
        ('c1-u4', 'Professional and institutional communication', '전문 및 기관 의사소통', 380, ['institution', 'protocol', 'compliance', 'governance', 'delegate', 'audit', 'regulation', 'official']),
        ('c1-u5', 'Politics, economics and international affairs', '정치, 경제 및 국제 관계', 420, ['diplomacy', 'sovereignty', 'inflation', 'treaty', 'sanction', 'fiscal', 'policy', 'trade']),
        ('c1-u6', 'Science, engineering and technology', '과학, 공학 및 첨단 기술', 380, ['algorithm', 'molecular', 'quantum', 'synthesis', 'mechanism', 'precision', 'physics', 'chemical']),
        ('c1-u7', 'Culture, literature and rhetorical language', '문화, 문학 및 수사적 언어', 380, ['metaphor', 'aesthetic', 'narrative', 'satire', 'poetic', 'rhetoric', 'classic', 'literary']),
        ('c1-u8', 'Social relationships and sophisticated registers', '사회적 관계와 고도화된 경어·어역', 320, ['deferential', 'etiquette', 'prestige', 'hierarchy', 'decorum', 'hon', 'hum', 'formal']),
        ('c1-u9', 'Idioms, figurative expressions and lexical chunks', '관용 표현, 비유 및 어휘 덩어리', 360, ['idiom', 'proverb', 'exp', 'yoji', 'figurative', 'metaphorical']),
        ('c1-u10', 'Advanced lexical precision and general C1 core', '고급 어휘 정밀성과 심화 핵심', 500, ['distinction', 'subtle', 'connotation', 'register', 'collocation']),
    ],
}

# Fallback general-core unit per level (prevents dumping unrelated words into Food/Travel units!)
FALLBACK_UNIT_BY_LEVEL = {
    'A1': 'a1-u7',
    'A2': 'a2-u10',
    'B1': 'b1-u10',
    'B2': 'b2-u10',
    'C1': 'c1-u10',
}

# Natural variable lesson sizes by CEFR level (Defect #5)
LESSON_SIZE_BY_LEVEL = {
    'A1': 8,
    'A2': 10,
    'B1': 10,
    'B2': 12,
    'C1': 12,
}

LEVEL_META = {
    'A1': ('Foundations', '입문 기초', 'Essential greetings, everyday verbs, numbers, food, places, and survival expressions.', '필수 인사, 기초 동사, 숫자·시간, 음식, 장소 및 생존 표현.'),
    'A2': ('Everyday Independence', '일상 자립', 'Travel, services, cooking, health, university, social plans, and practical communication.', '여행, 일상 서비스, 요리, 건강, 대학 생활 및 실용 의사소통.'),
    'B1': ('Intermediate Fluency', '중급 유창성', 'Narratives, opinions, workplace dialogue, society, media, and abstract collocations.', '경험 서술, 의견 제시, 직장 소통, 사회·미디어 및 중급 연어.'),
    'B2': ('Upper-Intermediate Mastery', '중상급 숙달', 'Argumentation, public affairs, economics, science, academic register, and idioms.', '논증, 공공 사안, 경제, 과학, 학술 어역 및 관용 표현.'),
    'C1': ('Advanced Precision', '고급 정밀 표현', 'Nuance, modality, institutional discourse, diplomacy, rhetoric, and subtle distinctions.', '뉘앙스, 양태, 기관 담화, 외교·학술, 수사 및 정밀한 의미 구별.'),
}

KANJI_RE = re.compile(r'[\u4e00-\u9faf\u3400-\u4dbf]')
HANGUL_RE = re.compile(r'[\uac00-\ud7a3]')
LATIN_LEAK_RE = re.compile(r'[A-Za-z]{3,}')
KO_NOISE_RE = re.compile(r'(의\s*(활용|연용형|과거형|종지형|미연형|가정형|명령형)|표기$|고어\)|방언\)|준말$|줄임말$|복수형|단수형|비표준)')

EN_STOPWORDS = {
    'the', 'and', 'for', 'with', 'from', 'that', 'this', 'one', 'make', 'have',
    'used', 'being', 'into', 'over', 'about', 'other', 'some', 'very', 'more',
    'most', 'also', 'such', 'like', 'just', 'only', 'take', 'give', 'get', 'set',
    'put', 'way', 'thing', 'person', 'something', 'someone', 'state', 'action',
}


def clean_gloss(text):
    if not text:
        return ''
    t = re.sub(r'\s+', ' ', text).strip()
    t = re.sub(r'^\([^)]*\)\s*', '', t).strip()
    t = t.rstrip('.')
    return t


def is_clean_korean_gloss(text):
    """Reject empty, overly long, Latin-leaked, or grammatical-meta glosses."""
    if not text or len(text) > 55:
        return False
    if not HANGUL_RE.search(text):
        return False
    if LATIN_LEAK_RE.search(text):
        return False
    if KO_NOISE_RE.search(text):
        return False
    if text.startswith('[') or 'http' in text.lower():
        return False
    return True


def normalize_en_key(text):
    t = text.lower().strip()
    t = re.sub(r'^to\s+', '', t)
    t = re.sub(r'^(a|an|the)\s+', '', t)
    t = re.sub(r'\([^)]*\)', '', t)
    t = re.sub(r'[^a-z0-9\s-]', '', t)
    t = re.sub(r'\s+', ' ', t).strip()
    return t


def map_wikt_pos_to_family(pos_str):
    p = (pos_str or '').lower().strip()
    if p in ('noun', 'name', 'propn', 'pron', 'counter'):
        return 'noun'
    if p in ('verb',):
        return 'verb'
    if p in ('adj', 'adjective', 'adj_noun', 'stem', 'adnominal'):
        return 'adj'
    if p in ('adv', 'adverb'):
        return 'adv'
    if p in ('intj', 'interjection', 'phrase', 'proverb'):
        return 'exp'
    if p in ('num', 'numeral'):
        return 'num'
    if p in ('particle', 'conj', 'conjunction', 'postp', 'prep', 'det', 'prefix', 'suffix'):
        return 'func'
    return 'other'


def map_jmdict_pos_to_families(pos_list):
    fams = set()
    for p in pos_list:
        if p in ('n', 'n-adv', 'n-t', 'n-pref', 'n-suf', 'pn', 'ctr'):
            fams.add('noun')
        if p.startswith('v') and p != 'vt' and p != 'vi':
            fams.add('verb')
        if p in ('vs', 'vs-i', 'vs-s', 'vs-c'):
            fams.add('noun')
            fams.add('verb')
        if p.startswith('adj'):
            fams.add('adj')
            if p == 'adj-na':
                fams.add('noun')
        if p == 'adv' or p == 'adv-to':
            fams.add('adv')
        if p in ('int', 'exp'):
            fams.add('exp')
        if p == 'num':
            fams.add('num')
        if p in ('prt', 'conj', 'pref', 'suf', 'aux', 'aux-v', 'aux-adj'):
            fams.add('func')
    return fams or {'other'}


# ---------------------------------------------------------------------------
# 2. Load Unihan Variants & Readings
# ---------------------------------------------------------------------------
print('[1/8] Parsing Unicode Unihan...')
shinjitai_to_trad = {}
unihan_hangul = defaultdict(list)

variants_path = os.path.join(RAW_DIR, 'unihan', 'Unihan_Variants.txt')
if os.path.exists(variants_path):
    with open(variants_path, encoding='utf-8') as f:
        for line in f:
            if line.startswith('#') or not line.strip():
                continue
            parts = line.strip().split('\t')
            if len(parts) < 3:
                continue
            cp, key, val = parts[0], parts[1], parts[2]
            if key == 'kTraditionalVariant':
                ch = chr(int(cp[2:], 16))
                first_v = val.split()[0].split('<')[0]
                if first_v.startswith('U+'):
                    vch = chr(int(first_v[2:], 16))
                    if vch != ch:
                        shinjitai_to_trad[ch] = vch

SHINJITAI_TO_KOREAN_HANJA = {
    '学': '學', '国': '國', '経': '經', '済': '濟', '数': '數', '体': '體', '気': '氣',
    '駅': '驛', '広': '廣', '応': '應', '変': '變', '伝': '傳', '転': '轉', '電': '電',
    '実': '實', '写': '寫', '真': '眞', '鉄': '鐵', '医': '醫', '図': '圖',
    '会': '會', '絵': '繪', '画': '畫', '楽': '樂', '薬': '藥', '読': '讀', '売': '賣',
    '買': '買', '続': '續', '独': '獨', '触': '觸', '発': '發', '廃': '廢', '帰': '歸',
    '旧': '舊', '児': '兒', '弁': '辨', '声': '聲', '聴': '聽', '歴': '歷', '歳': '歲',
    '残': '殘', '浅': '淺', '践': '踐', '銭': '錢', '戦': '戰', '単': '單', '禅': '禪',
    '弾': '彈', '営': '營', '栄': '榮', '蛍': '螢', '労': '勞', '厳': '嚴', '沢': '澤',
    '訳': '譯', '択': '擇', '釈': '釋', '処': '處', '拠': '據', '総': '總', '窓': '窓',
    '観': '觀', '勧': '勸', '権': '權', '歓': '歡', '関': '關', '剣': '劍', '険': '險',
    '検': '檢', '験': '驗', '点': '點', '県': '縣', '専': '專', '団': '團', '対': '對',
    '当': '當', '党': '黨', '辺': '邊', '遅': '遲', '逓': '遞', '届': '屆',
    '属': '屬', '嘱': '囑', '礼': '禮', '豊': '豐', '証': '證', '誉': '譽', '挙': '擧',
    '与': '與', '余': '餘', '予': '豫', '双': '雙', '雑': '雜', '難': '難',
    '嘆': '歎', '満': '滿', '両': '兩', '万': '萬', '仮': '假', '価': '價',
    '仏': '佛', '払': '拂', '圧': '壓', '囲': '圍', '為': '爲', '偽': '僞',
    '桜': '櫻', '奥': '奧', '温': '溫', '穏': '穩', '懐': '懷',
    '壊': '壞', '拡': '擴', '覚': '覺', '巻': '卷', '寛': '寬', '缶': '罐',
    '陥': '陷', '顔': '顏', '戯': '戲', '犠': '犧', '亀': '龜',
    '駆': '驅', '渓': '溪', '継': '繼', '茎': '莖', '軽': '輕', '鶏': '雞',
    '芸': '藝', '撃': '擊', '欠': '缺', '献': '獻', '研': '硏', '顕': '顯',
    '効': '效', '恒': '恆', '鉱': '礦', '号': '號', '黒': '黑', '砕': '碎',
    '斎': '齋', '剤': '劑', '参': '參', '惨': '慘', '桟': '棧', '蚕': '蠶',
    '賛': '贊', '糸': '絲', '歯': '齒', '辞': '辭', '湿': '濕', '寿': '壽',
    '収': '收', '従': '從', '渋': '澁', '獣': '獸', '縦': '縱', '粛': '肅',
    '叙': '敍', '奨': '獎', '将': '將', '焼': '燒', '称': '稱', '乗': '乘',
    '剰': '剩', '壌': '壤', '嬢': '孃', '条': '條', '浄': '淨', '状': '狀',
    '畳': '疊', '譲': '讓', '醸': '釀', '寝': '寢', '慎': '愼', '尽': '盡',
    '粋': '粹', '酔': '醉', '随': '隨', '髄': '髓', '枢': '樞', '瀬': '瀨',
    '静': '靜', '斉': '齊', '摂': '攝', '窃': '竊', '潜': '潛', '繊': '纖',
    '壮': '壯', '捜': '搜', '挿': '插', '巣': '巢', '争': '爭', '荘': '莊',
    '装': '裝', '騒': '騷', '増': '增', '蔵': '藏', '臓': '臟', '即': '卽',
    '堕': '墮', '帯': '帶', '滞': '滯', '台': '臺', '滝': '瀧', '担': '擔',
    '胆': '膽', '断': '斷', '痴': '癡', '昼': '晝', '虫': '蟲', '鋳': '鑄',
    '庁': '廳', '鎮': '鎭', '盗': '盜', '灯': '燈', '闘': '鬪', '徳': '德',
    '縄': '繩', '弐': '貳', '悩': '惱', '脳': '腦', '覇': '霸', '拝': '拜',
    '麦': '麥', '髪': '髮', '抜': '拔', '蛮': '蠻', '秘': '祕', '浜': '濱',
    '瓶': '甁', '舗': '舖', '穂': '穗', '宝': '寶', '没': '沒', '翻': '飜',
    '毎': '每', '黙': '默', '戻': '戾', '薮': '藪', '揺': '搖', '様': '樣',
    '謡': '謠', '来': '來', '頼': '賴', '乱': '亂', '覧': '覽', '竜': '龍',
    '猟': '獵', '緑': '綠', '涙': '淚', '塁': '壘', '励': '勵', '隷': '隸',
    '霊': '靈', '齢': '齡', '恋': '戀', '錬': '鍊', '炉': '爐', '楼': '樓',
    '録': '錄', '湾': '灣',
}
for k, v in SHINJITAI_TO_KOREAN_HANJA.items():
    shinjitai_to_trad[k] = v

readings_path = os.path.join(RAW_DIR, 'unihan', 'Unihan_Readings.txt')
if os.path.exists(readings_path):
    with open(readings_path, encoding='utf-8') as f:
        for line in f:
            if '\tkHangul\t' in line:
                parts = line.strip().split('\t')
                ch = chr(int(parts[0][2:], 16))
                for tok in parts[2].split():
                    h = tok.split(':')[0]
                    if h and h not in unihan_hangul[ch]:
                        unihan_hangul[ch].append(h)


def to_korean_hanja(jp_str):
    return ''.join(shinjitai_to_trad.get(ch, ch) for ch in jp_str)


# ---------------------------------------------------------------------------
# 3. Parse Wiktionary Korean & English-Korean extracts WITH POS FILTERING
# ---------------------------------------------------------------------------
print('[2/8] Parsing Wiktionary Korean & English-Korean extracts (POS-aware, leak-filtered)...')
ja_to_ko_by_pos = defaultdict(list)     # (word, pos_family) -> [clean Korean glosses]
ja_to_ko_senses = defaultdict(list)     # (word, pos_family) -> [[sense0_ko], [sense1_ko], ...]
ja_to_ko_any = defaultdict(list)        # word -> [clean Korean glosses] (only used for unambiguous multi-kanji)
en_to_ko = defaultdict(list)            # normalized EN -> [clean Korean glosses]
hanja_to_ko_word = {}                   # Traditional Hanja compound -> (Hangul word, [en glosses])
char_to_ko_meaning = defaultdict(list)  # Single CJK char -> Korean meanings

ko_extract_path = os.path.join(RAW_DIR, 'ko-extract.jsonl.gz')
with gzip.open(ko_extract_path, 'rt', encoding='utf-8') as f:
    for line in f:
        try:
            obj = json.loads(line)
        except Exception:
            continue
        lc = obj.get('lang_code', '')
        word = (obj.get('word') or '').strip()
        if not word:
            continue
        pos_fam = map_wikt_pos_to_family(obj.get('pos'))
        senses = obj.get('senses') or []
        glosses = []
        per_sense_glosses = []
        for s in senses:
            s_clean = []
            for g in (s.get('glosses') or []):
                cg = clean_gloss(g)
                short = cg.split('.')[0].strip()
                if is_clean_korean_gloss(short):
                    if short not in s_clean:
                        s_clean.append(short)
                    if short not in glosses:
                        glosses.append(short)
            if s_clean:
                per_sense_glosses.append(s_clean[:2])
        if lc == 'ja' and glosses:
            ja_forms = [word]
            for fm in (obj.get('forms') or []):
                ft = (fm.get('form') or '').strip()
                if ft and ft not in ja_forms and len(ft) <= 14:
                    ja_forms.append(ft)
            for jf in ja_forms[:4]:
                for g in glosses[:3]:
                    if g not in ja_to_ko_by_pos[(jf, pos_fam)]:
                        ja_to_ko_by_pos[(jf, pos_fam)].append(g)
                    if pos_fam == 'adj' and (obj.get('pos') or '').lower() == 'stem':
                        if g not in ja_to_ko_by_pos[(jf, 'noun')]:
                            ja_to_ko_by_pos[(jf, 'noun')].append(g)
                    if g not in ja_to_ko_any[jf]:
                        ja_to_ko_any[jf].append(g)
                if len(per_sense_glosses) >= 2 and len(per_sense_glosses) > len(ja_to_ko_senses[(jf, pos_fam)]):
                    ja_to_ko_senses[(jf, pos_fam)] = per_sense_glosses[:4]
        elif lc == 'ko':
            # Extract direct KO -> JA Wiktionary translations (POS-matched!)
            if is_clean_korean_gloss(word):
                all_trs = list(obj.get('translations') or [])
                for s in senses:
                    all_trs.extend(s.get('translations') or [])
                for tr in all_trs:
                    if tr.get('lang_code') == 'ja' or tr.get('code') == 'ja':
                        tw = (tr.get('word') or '').strip()
                        if tw and len(tw) <= 14 and not LATIN_LEAK_RE.search(tw):
                            if word not in ja_to_ko_by_pos[(tw, pos_fam)] and len(ja_to_ko_by_pos[(tw, pos_fam)]) < 3:
                                ja_to_ko_by_pos[(tw, pos_fam)].append(word)
                            if word not in ja_to_ko_any[tw] and len(ja_to_ko_any[tw]) < 3:
                                ja_to_ko_any[tw].append(word)
            if len(word) == 1 and KANJI_RE.match(word) and glosses:
                for g in glosses[:2]:
                    if g not in char_to_ko_meaning[word]:
                        char_to_ko_meaning[word].append(g)
        elif lc == 'en' and glosses:
            key = normalize_en_key(word)
            if key:
                for g in glosses[:3]:
                    if g not in en_to_ko[key]:
                        en_to_ko[key].append(g)
        elif lc in ('zh', 'mul') and len(word) == 1 and KANJI_RE.match(word) and glosses:
            for g in glosses[:2]:
                if g not in char_to_ko_meaning[word]:
                    char_to_ko_meaning[word].append(g)

enwikt_ko_path = os.path.join(RAW_DIR, 'enwikt-ko.jsonl.gz')
if os.path.exists(enwikt_ko_path):
    with gzip.open(enwikt_ko_path, 'rt', encoding='utf-8') as f:
        for line in f:
            try:
                obj = json.loads(line)
            except Exception:
                continue
            word = (obj.get('word') or '').strip()
            if not word or not is_clean_korean_gloss(word):
                continue
            hanja_forms = []
            for form in (obj.get('forms') or []):
                ft = (form.get('form') or '').strip()
                tags = form.get('tags') or []
                if 'hanja' in tags and ft and all(KANJI_RE.match(c) for c in ft):
                    hanja_forms.append(ft)
            en_glosses = []
            for s in (obj.get('senses') or []):
                for g in (s.get('glosses') or []):
                    cg = clean_gloss(g)
                    if cg and len(cg) <= 60:
                        en_glosses.append(cg)
                        for sub in re.split(r'[;,]', cg):
                            nk = normalize_en_key(sub)
                            if nk and len(nk) >= 2 and len(nk.split()) <= 3:
                                if word not in en_to_ko[nk] and len(en_to_ko[nk]) < 4:
                                    en_to_ko[nk].append(word)
            for hf in hanja_forms:
                if hf not in hanja_to_ko_word:
                    hanja_to_ko_word[hf] = (word, en_glosses[:5])

print(f'  Direct JA->KO (POS-tagged keys): {len(ja_to_ko_by_pos):,}')
print(f'  EN->KO gloss keys:               {len(en_to_ko):,}')
print(f'  Hanja->KO compounds:             {len(hanja_to_ko_word):,}')

# ---------------------------------------------------------------------------
# 4. Parse KanjiVG r20260714 Stroke Paths
# ---------------------------------------------------------------------------
print('[3/8] Parsing KanjiVG stroke order SVG paths...')
kanjivg_paths = {}
kanjivg_file = os.path.join(RAW_DIR, 'kanjivg.xml.gz')
with gzip.open(kanjivg_file, 'rb') as f:
    for event, elem in ET.iterparse(f, events=('end',)):
        if elem.tag == 'kanji':
            kid = elem.attrib.get('id', '')
            if kid.startswith('kvg:kanji_'):
                hex_code = kid.replace('kvg:kanji_', '')
                try:
                    ch = chr(int(hex_code, 16))
                    paths = [p.attrib['d'] for p in elem.iter('path') if 'd' in p.attrib]
                    if paths:
                        kanjivg_paths[ch] = paths
                except Exception:
                    pass
            elem.clear()
print(f'  Parsed KanjiVG stroke data for {len(kanjivg_paths):,} characters.')

# ---------------------------------------------------------------------------
# 5. Parse KANJIDIC2 & KRADFILE -> Exact 2,136 Jōyō Kanji
# ---------------------------------------------------------------------------
print('[4/8] Building exact 2,136 Jōyō Kanji dataset...')
kanjidic = json.load(open(os.path.join(RAW_DIR, 'kanjidic2-en-3.6.2.json'), encoding='utf-8'))
kradfile = json.load(open(os.path.join(RAW_DIR, 'kradfile-3.6.2.json'), encoding='utf-8'))
krad_map = kradfile.get('kanji', {})

joyo_raw = [c for c in kanjidic['characters'] if c.get('misc', {}).get('grade') in (1, 2, 3, 4, 5, 6, 8)]
assert len(joyo_raw) == 2136, f'Expected 2136 Joyo kanji, got {len(joyo_raw)}'


def kanji_sort_key(c):
    m = c.get('misc', {})
    g = m.get('grade') or 9
    freq = m.get('frequency') or 9999
    strokes = (m.get('strokeCounts') or [20])[0]
    grade_weight = {1: 0, 2: 200, 3: 450, 4: 700, 5: 1000, 6: 1300, 8: 1650}.get(g, 2000)
    return (grade_weight + min(freq, 2500) * 0.45, g, strokes, c['literal'])


joyo_sorted = sorted(joyo_raw, key=kanji_sort_key)


def band_for_idx(i):
    if i < 150: return 'A1'
    if i < 350: return 'A2'
    if i < 750: return 'B1'
    if i < 1400: return 'B2'
    return 'C1'


def jlpt_from_old(old_jlpt, band):
    if old_jlpt == 4: return 'N5'
    if old_jlpt == 3: return 'N4'
    if old_jlpt == 2: return 'N3' if band in ('A1', 'A2', 'B1') else 'N2'
    if old_jlpt == 1: return 'N1'
    return {'A1': 'N5', 'A2': 'N4', 'B1': 'N3', 'B2': 'N2', 'C1': 'N1'}[band]


joyo_entries = []
joyo_by_literal = {}
joyo_strokes_out = {}

for idx, c in enumerate(joyo_sorted):
    lit = c['literal']
    band = band_for_idx(idx)
    misc = c.get('misc', {})
    rm = c.get('readingMeaning') or {}
    groups = rm.get('groups') or []
    on_yomi, kun_yomi, ko_h, meanings_en = [], [], [], []
    for g in groups:
        for r in (g.get('readings') or []):
            rt, rv = r.get('type'), r.get('value')
            if rt == 'ja_on' and rv not in on_yomi:
                on_yomi.append(rv)
            elif rt == 'ja_kun' and rv not in kun_yomi:
                kun_yomi.append(rv)
            elif rt == 'korean_h' and rv not in ko_h:
                ko_h.append(rv)
        for m in (g.get('meanings') or []):
            if m.get('lang') == 'en' and m.get('value') not in meanings_en:
                meanings_en.append(m['value'])
    if not ko_h and lit in unihan_hangul:
        ko_h = unihan_hangul[lit][:3]
    trad = shinjitai_to_trad.get(lit)
    if not ko_h and trad and trad in unihan_hangul:
        ko_h = unihan_hangul[trad][:3]

    meanings_ko = []
    for src_ch in ([lit, trad] if trad else [lit]):
        for mk in char_to_ko_meaning.get(src_ch, []):
            if mk not in meanings_ko and len(meanings_ko) < 3:
                meanings_ko.append(mk)
    if not meanings_ko:
        for me in meanings_en:
            nk = normalize_en_key(me)
            for mk in en_to_ko.get(nk, []):
                if mk not in meanings_ko and len(meanings_ko) < 3:
                    meanings_ko.append(mk)
            if not meanings_ko:
                for tok in nk.split():
                    if len(tok) >= 3 and tok in en_to_ko:
                        for mk in en_to_ko[tok][:1]:
                            if mk not in meanings_ko and len(meanings_ko) < 3:
                                meanings_ko.append(mk)

    radicals = c.get('radicals') or []
    classical_rad = next((r['value'] for r in radicals if r.get('type') == 'classical'), 1)
    comps = krad_map.get(lit, [])
    strokes = (misc.get('strokeCounts') or [1])[0]
    has_kvg = lit in kanjivg_paths
    if has_kvg:
        joyo_strokes_out[lit] = kanjivg_paths[lit]

    entry = {
        'id': f'kanji:U+{ord(lit):04X}',
        'literal': lit,
        'unicode': f'U+{ord(lit):04X}',
        'isJoyo': True,
        'band': band,
        'grade': misc.get('grade'),
        'strokes': strokes,
        'freq': misc.get('frequency'),
        'jlptEstimate': jlpt_from_old(misc.get('jlptLevel'), band),
        'radicalNumber': classical_rad,
        'components': comps,
        'onYomi': on_yomi[:6],
        'kunYomi': kun_yomi[:6],
        'nanori': (rm.get('nanori') or [])[:4],
        'meaningsEn': meanings_en[:5],
        'meaningsKo': meanings_ko[:4],
        'koreanHangul': ko_h[:3],
        'koreanHanjaTraditional': trad if trad and trad != lit else None,
        'similarKanji': [],
        'exampleVocabIds': [],
        'hasStrokeOrder': has_kvg,
        'provenance': {
            'source': 'EDRDG KANJIDIC2 + KRADFILE + Unicode Unihan',
            'version': '3.6.2',
            'license': 'CC-BY-SA-4.0',
            'status': 'structurally-validated',
        },
    }
    joyo_entries.append(entry)
    joyo_by_literal[lit] = entry

comp_index = defaultdict(list)
for ke in joyo_entries:
    for cp in ke['components']:
        comp_index[cp].append(ke['literal'])

for ke in joyo_entries:
    lit = ke['literal']
    my_comps = set(ke['components'])
    if not my_comps:
        continue
    scores = Counter()
    for cp in my_comps:
        for other in comp_index[cp]:
            if other != lit:
                scores[other] += 1
    ranked = []
    for other, overlap in scores.most_common(24):
        oe = joyo_by_literal[other]
        stroke_diff = abs(oe['strokes'] - ke['strokes'])
        if stroke_diff <= 3:
            ranked.append((overlap * 3 - stroke_diff, other))
    ranked.sort(reverse=True)
    ke['similarKanji'] = [x[1] for x in ranked[:5]]

print(f'  Joyo exact: {len(joyo_entries)}, KanjiVG strokes: {len(joyo_strokes_out)}')

# ---------------------------------------------------------------------------
# 6. Parse JMdict-examples-eng -> V2 Curated Curriculum + Broad Reference Dict
# ---------------------------------------------------------------------------
print('[5/8] Processing JMdict 3.6.2 with POS-aware Korean, honest Hanja Bridge, & real Tatoeba corpus...')
jmdict = json.load(open(os.path.join(RAW_DIR, 'jmdict-examples-eng-3.6.2.json'), encoding='utf-8'))
jmdict_words = jmdict['words']

# Build a secondary Tatoeba sentence pool from ALL JMdict example sentences
# so entries without direct JMdict-attached examples can still get authentic Japanese sentences!
global_tatoeba_pool = []
seen_tat_ja = set()
for w in jmdict_words:
    for s in (w.get('sense') or []):
        for ex in (s.get('examples') or []):
            sents = ex.get('sentences') or []
            ja_s = next((x['text'] for x in sents if x.get('lang') == 'jpn'), None)
            en_s = next((x['text'] for x in sents if x.get('lang') == 'eng'), None)
            if ja_s and en_s and 6 <= len(ja_s) <= 72 and ja_s not in seen_tat_ja:
                seen_tat_ja.add(ja_s)
                global_tatoeba_pool.append((ja_s, en_s))

print(f'  Indexed {len(global_tatoeba_pool):,} unique authentic Tatoeba bilingual sentences.')

# Inverted index by 2-char and 3-char ngrams for fast authentic multi-context sentence lookup
tat_bigram_idx = defaultdict(list)
for t_idx, (ja_s, _) in enumerate(global_tatoeba_pool):
    for n in (2, 3):
        seen_ng = set()
        for i in range(len(ja_s) - n + 1):
            ng = ja_s[i:i + n]
            if ng not in seen_ng:
                seen_ng.add(ng)
                if len(tat_bigram_idx[ng]) < 180:
                    tat_bigram_idx[ng].append(t_idx)


def estimate_example_difficulty(ja_sentence):
    """Deterministic structural complexity estimate (A1-C1) from sentence length & kanji density."""
    n = len(ja_sentence)
    kanji_n = sum(1 for ch in ja_sentence if KANJI_RE.match(ch))
    score = n + kanji_n * 2.2
    if score <= 22:
        return 'A1'
    if score <= 34:
        return 'A2'
    if score <= 48:
        return 'B1'
    if score <= 66:
        return 'B2'
    return 'C1'


def find_target_spans(ja_sentence, primary_form, kanji_forms, kana_forms, pos_list):
    """
    Compute exact character spans [{start, end, surface}] where the target lexeme
    (including inflected verb / i-adjective stems) appears in ja_sentence.
    Used to guarantee clean, leak-free cloze blanking (Defect #19).
    """
    candidates_forms = []
    for f in [primary_form] + kanji_forms + kana_forms:
        if f and f not in candidates_forms:
            candidates_forms.append(f)

    # 1. Exact literal match (longest form first)
    for f in sorted(candidates_forms, key=len, reverse=True):
        if len(f) == 1 and not KANJI_RE.match(f):
            continue
        idx = ja_sentence.find(f)
        if idx != -1:
            return [{'start': idx, 'end': idx + len(f), 'surface': f}]

    # 2. Inflected verb or i-adjective stem match (e.g., 食べる -> 食べます / 食べた / 食べない)
    is_verb = any(p.startswith('v') and p not in ('vt', 'vi') for p in pos_list)
    is_adj_i = 'adj-i' in pos_list
    if is_verb or is_adj_i:
        for f in sorted(candidates_forms, key=len, reverse=True):
            if len(f) < 2:
                continue
            stem = f[:-1]
            if len(stem) == 1 and not KANJI_RE.match(stem):
                continue
            # Match stem + kana inflectional tail (1..5 hiragana chars)
            pat = re.compile(re.escape(stem) + r'[ぁ-ん]{1,5}')
            m = pat.search(ja_sentence)
            if m:
                surface = m.group(0)
                return [{'start': m.start(), 'end': m.end(), 'surface': surface}]

    return []


def lookup_authentic_tatoeba_multi(primary_form, kanji_forms, kana_forms, pos_list, existing_ja, max_hits=2):
    """Find up to max_hits distinct genuine Tatoeba sentences with valid targetSpans."""
    hits = []
    search_keys = []
    for f in [primary_form] + kanji_forms[:2]:
        if len(f) >= 3:
            search_keys.append(f[:3])
        if len(f) >= 2:
            search_keys.append(f[:2])
    seen_idx = set()
    for key in search_keys:
        for t_idx in tat_bigram_idx.get(key, []):
            if t_idx in seen_idx:
                continue
            seen_idx.add(t_idx)
            ja_s, en_s = global_tatoeba_pool[t_idx]
            if ja_s in existing_ja:
                continue
            spans = find_target_spans(ja_s, primary_form, kanji_forms, kana_forms, pos_list)
            if spans:
                existing_ja.add(ja_s)
                hits.append((ja_s, en_s, spans))
                if len(hits) >= max_hits:
                    return hits
    return hits


def resolve_hanja_link(primary_form, en_glosses):
    """Honest Hanja Bridge builder: never fabricates verified=True from bare orthographic similarity."""
    if not (primary_form and all(KANJI_RE.match(c) for c in primary_form) and len(primary_form) >= 2):
        return None
    trad_form = to_korean_hanja(primary_form)

    if primary_form in CURATED_HANJA_RELATIONS:
        kw, rel, note_ko, note_en = CURATED_HANJA_RELATIONS[primary_form]
        ko_reading = ''.join(
            joyo_by_literal[c]['koreanHangul'][0]
            if c in joyo_by_literal and joyo_by_literal[c]['koreanHangul'] else ''
            for c in primary_form
        )
        return {
            'hanja': trad_form,
            'koreanWord': kw.split('(')[0].strip(),
            'koreanReading': ko_reading or kw.split('(')[0].strip(),
            'relation': rel,
            'noteEn': note_en,
            'noteKo': note_ko,
            'verified': True,
        }

    if trad_form in hanja_to_ko_word or primary_form in hanja_to_ko_word:
        kw, kw_en = hanja_to_ko_word.get(trad_form) or hanja_to_ko_word.get(primary_form)
        jp_en_norms = {normalize_en_key(g) for g in en_glosses if normalize_en_key(g)}
        ko_en_norms = {normalize_en_key(g) for g in kw_en if normalize_en_key(g)}
        exact_gloss_hit = bool(jp_en_norms & ko_en_norms)

        jp_tokens = {tok for g in en_glosses for tok in normalize_en_key(g).split() if len(tok) >= 4 and tok not in EN_STOPWORDS}
        ko_tokens = {tok for g in kw_en for tok in normalize_en_key(g).split() if len(tok) >= 4 and tok not in EN_STOPWORDS}
        overlap = jp_tokens & ko_tokens

        if exact_gloss_hit or len(overlap) >= 2:
            return {
                'hanja': trad_form,
                'koreanWord': kw,
                'koreanReading': kw,
                'relation': 'strong-equivalent',
                'noteEn': f'Corroborated Sino-Korean cognate {kw} ({trad_form}); still master the Japanese reading independently.',
                'noteKo': f'의미가 대조 확인된 한국어 한자어 "{kw}({trad_form})"와 대응합니다. 일본어 독음과 용법은 별도로 익히세요.',
                'verified': True,
            }
        elif len(overlap) == 1:
            return {
                'hanja': trad_form,
                'koreanWord': kw,
                'koreanReading': kw,
                'relation': 'partial-equivalent',
                'noteEn': f'Related Hanja form {kw} ({trad_form}) exists in Korean, with partial semantic overlap — check usage nuance.',
                'noteKo': f'유사 한자어 "{kw}({trad_form})"가 있으나 의미 범위가 부분적으로만 겹치므로 용법 차이를 확인하세요.',
                'verified': False,
            }
        else:
            return {
                'hanja': trad_form,
                'koreanWord': kw,
                'koreanReading': kw,
                'relation': 'divergent-meaning',
                'noteEn': f'Same Hanja characters as Korean {kw} ({trad_form}), but dictionary glosses diverge — do not assume identical meaning.',
                'noteKo': f'한국어 한자어 "{kw}({trad_form})"와 한자는 같지만 사전 의미가 일치하지 않으므로 가짜 동계어 가능성에 주의하세요.',
                'verified': False,
            }
    return None


def resolve_korean_for_sense0(primary_form, kanji_forms, kana_forms, usually_kana, sense0_en, sense0_pos, hanja_link, anchor_override_ok=True):
    """
    Resolve Sense 0 Korean glosses with explicit quality tier & gradability flag.
    Returns (ko_list, ko_quality_status, ko_gradable, ko_source).
    """
    # 1. Curated Verified Override (guard homographs so e.g. 白='white' gets override, not 白='to wear')
    if anchor_override_ok and primary_form in CORE_KO_OVERRIDES:
        # Guard specific known homographs
        en_blob = ' '.join(sense0_en).lower()
        ok = True
        if primary_form == '白' and 'white' not in en_blob:
            ok = False
        elif primary_form == 'はい' and 'yes' not in en_blob:
            ok = False
        elif primary_form == 'ほら' and not any(k in en_blob for k in ('look', 'hey', 'see', 'there', 'boast')):
            ok = False
        elif primary_form == 'いいえ' and 'no' not in en_blob:
            ok = False
        elif primary_form == '分' and 'minute' not in en_blob and 'part' not in en_blob:
            ok = False
        elif primary_form == '日' and 'day' not in en_blob and 'sun' not in en_blob:
            ok = False
        elif primary_form == '月' and 'month' not in en_blob and 'moon' not in en_blob:
            ok = False
        elif primary_form == '木' and 'tree' not in en_blob and 'wood' not in en_blob:
            ok = False
        elif primary_form == '本' and 'book' not in en_blob:
            ok = False
        if ok:
            return (CORE_KO_OVERRIDES[primary_form][:3], 'curated-override', True, 'kotoba-curated-v2')

    # 2. Direct Korean Wiktionary JA->KO match WITH POS-family compatibility
    pos_fams = map_jmdict_pos_to_families(sense0_pos)
    # V4: Search primary_form, ALL kanji variants (including when usually_kana, since ko.wiktionary often indexes kanji headwords),
    # and kana variants (length >= 2) — strictly requiring POS-family compatibility!
    search_forms = [primary_form]
    for k in kanji_forms:
        if k and k not in search_forms:
            search_forms.append(k)
    if usually_kana or not kanji_forms:
        for r in kana_forms:
            if r and r not in search_forms and len(r) >= 2:
                search_forms.append(r)

    matched_ko = []
    for form in search_forms:
        for pf in pos_fams:
            for g in ja_to_ko_by_pos.get((form, pf), []):
                if g not in matched_ko and len(matched_ko) < 3:
                    matched_ko.append(g)
        if matched_ko:
            return (matched_ko, 'direct-wiktionary-pos-matched', True, 'ko-wiktionary-pos-matched')

    # For unambiguous multi-kanji compounds (len>=2, all kanji across primary or alt kanji forms), allow direct ko-wiktionary match
    for form in [primary_form] + kanji_forms:
        if len(form) >= 2 and all(KANJI_RE.match(c) for c in form):
            for g in ja_to_ko_any.get(form, []):
                if g not in matched_ko and len(matched_ko) < 3:
                    matched_ko.append(g)
            if matched_ko:
                return (matched_ko, 'direct-wiktionary-pos-matched', True, 'ko-wiktionary-compound')

    # 3. Verified Hanja-corroborated strong equivalent (including verified alt kanji forms)
    if hanja_link and hanja_link.get('verified') and hanja_link.get('relation') == 'strong-equivalent':
        kw = hanja_link['koreanWord']
        if is_clean_korean_gloss(kw):
            return ([kw], 'hanja-corroborated', True, 'hanja-corroborated')
    # Also check if a multi-kanji alternate form or 〜する stem has strict Hanja strong-equivalent corroboration
    for k_alt in kanji_forms:
        stem = k_alt[:-2] if (k_alt.endswith('する') and len(k_alt) >= 4) else k_alt
        if stem != primary_form and len(stem) >= 2 and all(KANJI_RE.match(c) for c in stem):
            alt_hl = resolve_hanja_link(stem, sense0_en)
            if alt_hl and alt_hl.get('verified') and alt_hl.get('relation') == 'strong-equivalent':
                kw = alt_hl['koreanWord'] + ('하다' if k_alt.endswith('する') else '')
                if is_clean_korean_gloss(kw):
                    return ([kw], 'hanja-corroborated', True, 'hanja-corroborated')

    # 4. English-mediated Wiktionary fallback -> explicitly marked unverified & koGradable=False!
    en_ko = []
    for g in sense0_en:
        for seg in re.split(r'[;,]', g):
            nk = normalize_en_key(seg)
            if nk in en_to_ko:
                for kg in en_to_ko[nk][:2]:
                    if is_clean_korean_gloss(kg) and kg not in en_ko and len(en_ko) < 3:
                        en_ko.append(kg)
                if en_ko:
                    return (en_ko, 'english-mediated-unverified', False, 'wiktionary-en-ko-unverified')

    # 2-word English fallback (still explicitly unverified & koGradable=False)
    for g in sense0_en[:2]:
        nk = normalize_en_key(g)
        words_tok = nk.split()
        if len(words_tok) == 2 and words_tok[1] in en_to_ko and words_tok[0] in ('very', 'most', 'be', 'get', 'make', 'become'):
            for kg in en_to_ko[words_tok[1]][:2]:
                if is_clean_korean_gloss(kg) and kg not in en_ko:
                    en_ko.append(kg)
            if en_ko:
                return (en_ko, 'english-mediated-unverified', False, 'wiktionary-en-ko-unverified')

    return ([], 'missing', False, 'none')


def resolve_korean_for_secondary_sense(primary_form, kanji_forms, s_idx, sense_en, sense_pos):
    """
    Never blindly copy Sense 0 onto secondary senses!
    1. Curated V4 sense-level Korean override (gradable)
    2. Direct multi-sense Korean Wiktionary POS-matched sense alignment (gradable)
    3. Honest English-mediated fallback (strictly unverified / koGradable=False) or missing.
    """
    if primary_form in V4_SENSE_LEVEL_KO_OVERRIDES and s_idx in V4_SENSE_LEVEL_KO_OVERRIDES[primary_form]:
        return (V4_SENSE_LEVEL_KO_OVERRIDES[primary_form][s_idx][:3], 'curated-override', True)

    pos_fams = map_jmdict_pos_to_families(sense_pos)
    for form in [primary_form] + [k for k in kanji_forms if k != primary_form]:
        for pf in pos_fams:
            wikt_senses = ja_to_ko_senses.get((form, pf))
            if wikt_senses and s_idx < len(wikt_senses):
                return (wikt_senses[s_idx][:2], 'direct-wiktionary-pos-matched', True)

    sub_ko = []
    for g in sense_en[:2]:
        for seg in re.split(r'[;,]', g):
            nk = normalize_en_key(seg)
            if nk in en_to_ko:
                for kg in en_to_ko[nk][:2]:
                    if is_clean_korean_gloss(kg) and kg not in sub_ko and len(sub_ko) < 2:
                        sub_ko.append(kg)
                if sub_ko:
                    return (sub_ko, 'english-mediated-unverified', False)
    return ([], 'missing', False)


def extract_pos_register(pos_list, misc_list):
    register = 'neutral'
    if 'hon' in misc_list: register = 'honorific'
    elif 'hum' in misc_list: register = 'humble'
    elif 'pol' in misc_list: register = 'polite'
    elif 'form' in misc_list: register = 'formal'
    elif 'col' in misc_list or 'fam' in misc_list or 'sl' in misc_list: register = 'casual'
    elif 'arch' in misc_list or 'poet' in misc_list: register = 'literary'

    trans = None
    has_vt = 'vt' in pos_list
    has_vi = 'vi' in pos_list
    if has_vt and has_vi: trans = 'both'
    elif has_vt: trans = 'transitive'
    elif has_vi: trans = 'intransitive'

    verb_class = None
    for p in pos_list:
        if p == 'v1': verb_class = 'ichidan'
        elif p.startswith('v5'): verb_class = f'godan ({p})'
        elif p in ('vs', 'vs-i', 'vs-s'): verb_class = 'suru-verb'
        elif p == 'vk': verb_class = 'kuru-verb'
    return register, trans, verb_class


# Pass 1: Parse JMdict into candidate pool + reference entries
raw_candidates = []
reference_entries = []

for w in jmdict_words:
    wid = str(w['id'])
    kanji_objs = w.get('kanji') or []
    kana_objs = w.get('kana') or []
    senses_raw = w.get('sense') or []
    if not kana_objs or not senses_raw:
        continue

    common_k = [k['text'] for k in kanji_objs if k.get('common')]
    common_r = [r['text'] for r in kana_objs if r.get('common')]
    is_common = bool(common_k or common_r)

    all_k = [k['text'] for k in kanji_objs]
    all_r = [r['text'] for r in kana_objs]

    first_misc = senses_raw[0].get('misc') or []
    usually_kana = 'uk' in first_misc

    if usually_kana or not all_k:
        primary_form = (common_r[0] if common_r else all_r[0])
    else:
        primary_form = (common_k[0] if common_k else all_k[0])
    primary_reading = (common_r[0] if common_r else all_r[0])

    en_all = []
    pos_all = []
    misc_all = []
    tatoeba_examples = []
    parsed_senses = []

    for s_idx, s in enumerate(senses_raw[:4]):
        s_en = [g['text'] for g in (s.get('gloss') or []) if g.get('lang') == 'eng' and g.get('text')]
        if not s_en:
            continue
        s_pos = s.get('partOfSpeech') or []
        s_misc = s.get('misc') or []
        en_all.extend(s_en[:3])
        pos_all.extend(s_pos)
        misc_all.extend(s_misc)

        parsed_senses.append({
            'index': len(parsed_senses),
            'en': s_en[:4],
            'ko': [],
            'koQualityStatus': 'missing',
            'koGradable': False,
            'pos': s_pos[:4],
            'misc': s_misc[:3] if s_misc else None,
            'appliesToKanji': s.get('appliesToKanji') if s.get('appliesToKanji') != ['*'] else None,
            'appliesToKana': s.get('appliesToKana') if s.get('appliesToKana') != ['*'] else None,
        })

        for ex in (s.get('examples') or []):
            sents = ex.get('sentences') or []
            ja_s = next((x['text'] for x in sents if x.get('lang') == 'jpn'), None)
            en_s = next((x['text'] for x in sents if x.get('lang') == 'eng'), None)
            if ja_s and en_s and len(tatoeba_examples) < 4:
                tatoeba_examples.append((len(parsed_senses) - 1, ja_s, en_s))

    if not en_all or not parsed_senses:
        continue

    first_sense_misc = parsed_senses[0].get('misc') or []
    is_obscure = (not is_common) and any(m in ('arch', 'obs', 'obsc', 'vulg', 'derog', 'rare') for m in first_sense_misc)

    hanja_link = resolve_hanja_link(primary_form, en_all)
    ko_list, ko_status, ko_gradable, ko_source = resolve_korean_for_sense0(
        primary_form, all_k, all_r, usually_kana,
        parsed_senses[0]['en'], parsed_senses[0]['pos'] or pos_all, hanja_link
    )

    # Populate Sense 0 and secondary senses (NO blind copying from Sense 0!)
    parsed_senses[0]['ko'] = ko_list[:3]
    parsed_senses[0]['koQualityStatus'] = ko_status
    parsed_senses[0]['koGradable'] = ko_gradable

    for ps in parsed_senses[1:]:
        sub_ko, sub_status, sub_gradable = resolve_korean_for_secondary_sense(
            primary_form, all_k, ps['index'], ps['en'], ps['pos'] or pos_all
        )
        ps['ko'] = sub_ko
        ps['koQualityStatus'] = sub_status
        ps['koGradable'] = sub_gradable

    ref_priority = (3 if is_common else 0) + (2 if tatoeba_examples else 0) + (1 if ko_list else 0)
    if ref_priority >= 1 or len(reference_entries) < 60000:
        reference_entries.append((ref_priority, wid, all_k[:3], all_r[:3], en_all[:4], ko_list[:3], list(dict.fromkeys(pos_all))[:3], is_common))

    if is_obscure or len(primary_form) > 14:
        continue

    raw_candidates.append({
        'wid': wid,
        'is_common': is_common,
        'usually_kana': usually_kana,
        'primary_form': primary_form,
        'primary_reading': primary_reading,
        'kanji': all_k[:4],
        'kana': all_r[:4],
        'senses': parsed_senses,
        'en_all': en_all,
        'ko_list': ko_list,
        'ko_status': ko_status,
        'ko_gradable': ko_gradable,
        'ko_source': ko_source,
        'pos_all': list(dict.fromkeys(pos_all)),
        'misc_all': list(dict.fromkeys(misc_all)),
        'tatoeba_examples': tatoeba_examples,
        'hanja_link': hanja_link,
        'pinned_unit': None,
        'anchor_rank': None,
    })

# Pass 2: Match ALL ~285 A1_UNIT_ANCHORS cleanly before scoring (Fixes Defect #1 & #2!)
form_to_raw_cands = defaultdict(list)
for idx, c in enumerate(raw_candidates):
    for f in set([c['primary_form'], c['primary_reading']] + c['kanji'] + c['kana']):
        form_to_raw_cands[f].append(idx)

A1_UNIT_ORDER = {u[0]: i for i, u in enumerate(UNIT_BLUEPRINT['A1'])}
claimed_raw_indices = set()
anchors_matched = 0
anchors_missed = []

for a_idx, (a_form, a_unit, en_hint) in enumerate(A1_UNIT_ANCHORS):
    cand_indices = form_to_raw_cands.get(a_form, [])
    best_idx = None
    best_key = None

    for ci in cand_indices:
        if ci in claimed_raw_indices:
            continue
        c = raw_candidates[ci]
        sense0_en_blob = ' '.join(c['senses'][0]['en']).lower()
        all_en_blob = ' '.join(c['en_all']).lower()
        if en_hint:
            # Check exact word or clear substring in English glosses
            hint_in_s0 = bool(re.search(r'\b' + re.escape(en_hint.lower()), sense0_en_blob)) or (en_hint.lower() in sense0_en_blob)
            hint_in_all = bool(re.search(r'\b' + re.escape(en_hint.lower()), all_en_blob)) or (en_hint.lower() in all_en_blob)
            if not hint_in_all:
                continue
        else:
            hint_in_s0 = True

        exact_primary = (c['primary_form'] == a_form)
        exact_reading = (c['primary_reading'] == a_form)
        rank_tuple = (
            1 if exact_primary else 0,
            1 if hint_in_s0 else 0,
            1 if c['is_common'] else 0,
            1 if exact_reading else 0,
            1 if c['tatoeba_examples'] else 0,
            -int(c['wid']),
        )
        if best_key is None or rank_tuple > best_key:
            best_key = rank_tuple
            best_idx = ci

    if best_idx is not None:
        claimed_raw_indices.add(best_idx)
        c = raw_candidates[best_idx]
        # Ensure primaryForm displays the familiar anchor form if it is listed in kanji/kana
        if a_form in c['kanji'] or a_form in c['kana']:
            c['primary_form'] = a_form
        # Re-apply curated Korean override for matched anchor if available
        if a_form in CORE_KO_OVERRIDES:
            c['ko_list'] = CORE_KO_OVERRIDES[a_form][:3]
            c['ko_status'] = 'curated-override'
            c['ko_gradable'] = True
            c['ko_source'] = 'kotoba-curated-v2'
            c['senses'][0]['ko'] = c['ko_list']
            c['senses'][0]['koQualityStatus'] = 'curated-override'
            c['senses'][0]['koGradable'] = True
        c['pinned_unit'] = a_unit
        c['anchor_rank'] = (A1_UNIT_ORDER[a_unit], a_idx)
        anchors_matched += 1
    else:
        anchors_missed.append((a_form, a_unit, en_hint))

print(f'  A1 Priority Anchors matched: {anchors_matched}/{len(A1_UNIT_ANCHORS)} (missed: {len(anchors_missed)})')
if anchors_missed:
    print(f'    Missed anchors sample: {anchors_missed[:10]}')

# Pass 3: Score & deduplicate curated curriculum candidates
candidates = []
seen_forms_for_curated = set()

# Process anchored items FIRST so they never lose a dedup slot to a homograph
ordered_raw = [c for c in raw_candidates if c['pinned_unit'] is not None] + [c for c in raw_candidates if c['pinned_unit'] is None]

for c in ordered_raw:
    is_pinned = c['pinned_unit'] is not None
    # Non-pinned candidates must have valid Korean gloss AND practical evidence
    if not is_pinned:
        if not c['ko_list']:
            continue
        if not (c['is_common'] or c['tatoeba_examples'] or c['ko_gradable']):
            continue

    dedup_key = (c['primary_form'], c['primary_reading'])
    if dedup_key in seen_forms_for_curated:
        continue
    seen_forms_for_curated.add(dedup_key)

    c_kanji = list(dict.fromkeys(ch for ch in c['primary_form'] if ch in joyo_by_literal))
    all_kanji_in_form = [ch for ch in c['primary_form'] if KANJI_RE.match(ch)]
    has_non_joyo = any(ch not in joyo_by_literal for ch in all_kanji_in_form)

    max_grade = max((joyo_by_literal[ch]['grade'] or 8 for ch in c_kanji), default=0)
    avg_freq = sum((joyo_by_literal[ch]['freq'] or 2000 for ch in c_kanji)) / len(c_kanji) if c_kanji else 400

    if is_pinned:
        u_ord, a_idx = c['anchor_rank']
        # Strictly negative score GUARANTEES 100% of priority anchors land in A1!
        score = -10000.0 + u_ord * 200.0 + a_idx
    else:
        score = 1000.0
        if c['is_common']:
            score -= 580.0
        if c['tatoeba_examples']:
            score -= 200.0
        if c['ko_gradable']:
            score -= 160.0
        if not has_non_joyo:
            score -= 110.0
        score += max_grade * 42.0
        score += (avg_freq / 2500.0) * 320.0
        if len(c['primary_form']) >= 4:
            score += 95.0
        if any(p in ('v1', 'v5r', 'v5u', 'v5k', 'v5s', 'v5t', 'v5m', 'v5n', 'v5b', 'v5g', 'adj-i', 'adj-na', 'adv', 'int', 'ctr') for p in c['pos_all']):
            score -= 60.0
        if 'exp' in c['pos_all'] or 'id' in c['misc_all']:
            score += 120.0
        if 'form' in c['misc_all'] or 'hon' in c['misc_all'] or 'hum' in c['misc_all']:
            score += 240.0

    c['c_kanji'] = c_kanji
    c['score'] = score
    candidates.append(c)

candidates.sort(key=lambda x: (x['score'], int(x['wid'])))
print(f'  Eligible high-quality bilingual curated candidates: {len(candidates):,}')

TARGET_LEVEL_COUNTS = {'A1': 800, 'A2': 1200, 'B1': 2000, 'B2': 3000, 'C1': 4000}
TOTAL_TARGET = sum(TARGET_LEVEL_COUNTS.values())
selected = candidates[:TOTAL_TARGET]
assert len(selected) >= 11000, f'Expected >=11000 eligible candidates, got {len(selected)}'

level_slices = {}
cursor = 0
for lvl in ('A1', 'A2', 'B1', 'B2', 'C1'):
    cnt = TARGET_LEVEL_COUNTS[lvl]
    level_slices[lvl] = selected[cursor:cursor + cnt]
    cursor += cnt


def infer_topics(c):
    blob = (' '.join(c['en_all']) + ' ' + ' '.join(c['pos_all'])).lower()
    topics = []
    if any(k in blob for k in ('food', 'eat', 'drink', 'meal', 'cook', 'tea', 'restaurant', 'fruit', 'vegetable', 'rice')): topics.append('food')
    if any(k in blob for k in ('train', 'station', 'travel', 'hotel', 'ticket', 'car', 'road', 'airport', 'bus', 'trip')): topics.append('travel')
    if any(k in blob for k in ('work', 'company', 'office', 'business', 'economy', 'market', 'salary', 'trade', 'finance', 'contract')): topics.append('business')
    if any(k in blob for k in ('school', 'study', 'university', 'learn', 'book', 'exam', 'research', 'thesis', 'lecture')): topics.append('education')
    if any(k in blob for k in ('health', 'body', 'doctor', 'hospital', 'medicine', 'ill', 'pain', 'sleep', 'exercise')): topics.append('health')
    if any(k in blob for k in ('weather', 'rain', 'mountain', 'sea', 'river', 'tree', 'flower', 'animal', 'climate', 'environment')): topics.append('nature')
    if any(k in blob for k in ('computer', 'science', 'technology', 'data', 'internet', 'system', 'energy', 'theory', 'device')): topics.append('technology')
    if any(k in blob for k in ('society', 'culture', 'politics', 'law', 'government', 'history', 'news', 'public', 'art', 'music')): topics.append('society')
    if any(k in blob for k in ('happy', 'sad', 'angry', 'love', 'fear', 'worry', 'feel', 'emotion', 'heart', 'mind')): topics.append('emotions')
    if any(k in blob for k in ('family', 'mother', 'father', 'friend', 'person', 'child', 'teacher', 'student', 'people')): topics.append('people')
    if any(k in blob for k in ('day', 'time', 'year', 'month', 'hour', 'minute', 'number', 'counter', 'num', 'ctr')): topics.append('time')
    if not topics:
        topics.append('daily-life')
    return topics[:3]


def infer_semantic_domains(c):
    blob = (' '.join(c['en_all']) + ' ' + ' '.join(c['pos_all']) + ' ' + ' '.join(c['misc_all'])).lower()
    matched = []
    for dom_id, _le, _lk, kws in V3_SEMANTIC_DOMAINS:
        if any(kw in blob for kw in kws):
            matched.append(dom_id)
            if len(matched) >= 3:
                break
    return matched


# Build final LexicalEntry objects and CurriculumData
curated_by_level = {}
curated_id_to_level = {}
curated_by_id = {}
form_to_lexid = {}
form_to_reading = {}
curriculum_levels = []
topic_counter = Counter()
domain_counter = Counter()
jlpt_counter = Counter()
ko_status_counter = Counter()
ko_gradable_by_level = Counter()
ko_gradable_count = 0
ko_full_sense_gradable_count = 0
ko_full_sense_gradable_by_level = Counter()
ko_gradable_senses_total = 0
total_lessons = 0
total_examples = 0
cloze_eligible_examples = 0
authored_examples_count = 0
tatoeba_direct_count = 0
tatoeba_corpus_matched_count = 0
entries_with_examples = 0
entries_with_multi_examples = 0
total_senses = 0
single_word_count = 0
multiword_expr_count = 0
kanji_vocab_links = defaultdict(list)

JLPT_BY_CEFR = {'A1': 'N5', 'A2': 'N4', 'B1': 'N3', 'B2': 'N2', 'C1': 'N1'}
FREQ_TIER_BY_CEFR = {
    'A1': 'core-spoken',
    'A2': 'high-common',
    'B1': 'standard',
    'B2': 'upper-intermediate',
    'C1': 'advanced',
}

# Build expanded collocation map from V4_EXTRA_COLLOCATIONS + V3_EXTRA_COLLOCATIONS + CURATED_COLLOCATIONS + COLLOCATION_COMPARISON_GROUPS
collocation_map = defaultdict(list)
for (headword, ja_c, rd_c, en_c, ko_c, cat_c, reg_c, note_en, note_ko) in V4_EXTRA_COLLOCATIONS:
    item = {
        'ja': ja_c, 'reading': rd_c, 'en': en_c, 'ko': ko_c, 'senseIndex': 0,
        'category': cat_c, 'register': reg_c, 'source': 'kotoba-curated-v4',
    }
    if note_en: item['naturalnessNoteEn'] = note_en
    if note_ko: item['naturalnessNoteKo'] = note_ko
    if not any(x['ja'] == ja_c for x in collocation_map[headword]):
        collocation_map[headword].append(item)

for headword, cols in V3_EXTRA_COLLOCATIONS.items():
    for (ja_c, rd_c, en_c, ko_c, s_idx, cat_c, reg_c, note_en, note_ko) in cols:
        item = {
            'ja': ja_c, 'reading': rd_c, 'en': en_c, 'ko': ko_c, 'senseIndex': s_idx,
            'category': cat_c, 'register': reg_c, 'source': 'kotoba-curated',
        }
        if note_en: item['naturalnessNoteEn'] = note_en
        if note_ko: item['naturalnessNoteKo'] = note_ko
        if not any(x['ja'] == ja_c for x in collocation_map[headword]):
            collocation_map[headword].append(item)

for headword, cols in CURATED_COLLOCATIONS.items():
    for (ja_c, rd_c, en_c, ko_c, s_idx) in cols:
        if not any(x['ja'] == ja_c for x in collocation_map[headword]):
            collocation_map[headword].append({
                'ja': ja_c, 'reading': rd_c, 'en': en_c, 'ko': ko_c, 'senseIndex': s_idx,
                'category': 'verb-noun', 'register': 'neutral', 'source': 'kotoba-curated',
            })
for _, _, items_raw in COLLOCATION_COMPARISON_GROUPS:
    for (ja_c, rd_c, en_c, ko_c, _) in items_raw:
        for sep in ('を', 'が', 'に', 'で'):
            if sep in ja_c:
                left, right = ja_c.split(sep, 1)
                for part in (left, right):
                    if part and len(part) >= 1 and not any(x['ja'] == ja_c for x in collocation_map[part]):
                        collocation_map[part].append({
                            'ja': ja_c, 'reading': rd_c, 'en': en_c, 'ko': ko_c, 'senseIndex': 0,
                            'category': 'particle-verb' if sep in ('に', 'で') else 'verb-noun',
                            'register': 'neutral', 'source': 'kotoba-curated',
                        })
                break

cum_count = 0
for lvl in ('A1', 'A2', 'B1', 'B2', 'C1'):
    items = level_slices[lvl]
    units_spec = UNIT_BLUEPRINT[lvl]
    fallback_uid = FALLBACK_UNIT_BY_LEVEL[lvl]
    buckets = {u[0]: [] for u in units_spec}
    remaining = []

    # 1. Place pinned anchors FIRST in exact anchor order
    for c in items:
        if c['pinned_unit'] and c['pinned_unit'] in buckets:
            buckets[c['pinned_unit']].append(c)

    # 2. Place non-pinned items ONLY into units where they genuinely match keywords/POS (elasticity up to 1.2x target)
    for c in items:
        if c['pinned_unit'] and c['pinned_unit'] in buckets:
            continue
        blob = (' '.join(c['en_all']) + ' ' + ' '.join(c['pos_all']) + ' ' + ' '.join(c['misc_all'])).lower()
        best_u = None
        best_hits = 0
        for uid, _, _, target_n, kws in units_spec:
            cap = int(target_n * 1.2)
            if len(buckets[uid]) >= cap:
                continue
            hits = sum(1 for kw in kws if kw in blob)
            if hits > best_hits:
                best_hits = hits
                best_u = uid
        if best_u and best_hits > 0:
            buckets[best_u].append(c)
        else:
            remaining.append(c)

    # 3. Route unmatched general items into general/broad units rather than narrow food/travel units
    broad_units = [fallback_uid]
    if lvl == 'A1':
        broad_units = ['a1-u7', 'a1-u4', 'a1-u8', 'a1-u9']
    elif lvl == 'A2':
        broad_units = ['a2-u10', 'a2-u9', 'a2-u7']
    elif lvl == 'B1':
        broad_units = ['b1-u10', 'b1-u2', 'b1-u1']
    elif lvl == 'B2':
        broad_units = ['b2-u10', 'b2-u1', 'b2-u9']
    elif lvl == 'C1':
        broad_units = ['c1-u10', 'c1-u2', 'c1-u1']

    for r_idx, c in enumerate(remaining):
        placed = False
        for bu in broad_units:
            target_n = next(u[3] for u in units_spec if u[0] == bu)
            if len(buckets[bu]) < int(target_n * 1.5):
                buckets[bu].append(c)
                placed = True
                break
        if not placed:
            buckets[fallback_uid].append(c)

    lvl_entries = []
    lvl_units_out = []
    lesson_size = LESSON_SIZE_BY_LEVEL[lvl]

    for u_idx, (uid, title_en, title_ko, target_n, _) in enumerate(units_spec):
        u_items = buckets[uid]
        lessons_out = []
        num_lessons = max(1, math.ceil(len(u_items) / lesson_size))
        for l_idx in range(num_lessons):
            batch = u_items[l_idx * lesson_size:(l_idx + 1) * lesson_size]
            if not batch:
                continue
            lesson_id = f'{uid}-l{l_idx + 1}'
            chapter_idx = (l_idx // 3) + 1
            entry_ids = []
            kanji_focus = []

            for c in batch:
                lex_id = f'lex:jmdict:{c["wid"]}'
                curated_id_to_level[c['wid']] = lvl
                entry_ids.append(lex_id)
                if c['primary_form'] not in form_to_lexid:
                    form_to_lexid[c['primary_form']] = lex_id
                    form_to_reading[c['primary_form']] = c['primary_reading']

                for ch in c['c_kanji']:
                    if ch not in kanji_focus and len(kanji_focus) < 8:
                        kanji_focus.append(ch)
                    if len(kanji_vocab_links[ch]) < 12:
                        kanji_vocab_links[ch].append(lex_id)

                register, trans, verb_class = extract_pos_register(c['pos_all'], c['misc_all'])
                topics = infer_topics(c)
                domains = infer_semantic_domains(c)
                for tp in topics:
                    topic_counter[tp] += 1
                for dm in domains:
                    domain_counter[dm] += 1
                jlpt_est = JLPT_BY_CEFR[lvl]
                jlpt_counter[jlpt_est] += 1

                # Quality stats tracking (BOTH entry-level AND full-sense-level!)
                s0_status = c['senses'][0]['koQualityStatus']
                ko_status_counter[s0_status] += 1
                if c['senses'][0]['koGradable']:
                    ko_gradable_count += 1
                    ko_gradable_by_level[lvl] += 1
                if all(s['koGradable'] for s in c['senses']):
                    ko_full_sense_gradable_count += 1
                    ko_full_sense_gradable_by_level[lvl] += 1
                ko_gradable_senses_total += sum(1 for s in c['senses'] if s['koGradable'])

                # Build GENUINE multi-context examples ONLY (ZERO templates, ZERO fake Korean!)
                examples_out = []
                existing_ja = set()

                # 1. Authored genuine bilingual A1 example if available
                if c['primary_form'] in AUTHORED_A1_EXAMPLES:
                    a_ja, a_en, a_ko = AUTHORED_A1_EXAMPLES[c['primary_form']]
                    existing_ja.add(a_ja)
                    spans = find_target_spans(a_ja, c['primary_form'], c['kanji'], c['kana'], c['pos_all'])
                    is_cloze = len(spans) > 0
                    if is_cloze:
                        cloze_eligible_examples += 1
                    authored_examples_count += 1
                    examples_out.append({
                        'id': f'ex:{lex_id}:a0',
                        'ja': a_ja,
                        'en': a_en,
                        'ko': a_ko,
                        'senseIndex': 0,
                        'source': 'kotoba-authored',
                        'difficultyLevel': estimate_example_difficulty(a_ja),
                        'targetSpans': spans,
                        'clozeEligible': is_cloze,
                    })

                # 2. Direct JMdict Tatoeba examples (up to 3 distinct authentic contexts)
                for e_idx, (s_idx, ja_s, en_s) in enumerate(c['tatoeba_examples'][:4]):
                    if len(examples_out) >= 3:
                        break
                    if ja_s in existing_ja:
                        continue
                    existing_ja.add(ja_s)
                    spans = find_target_spans(ja_s, c['primary_form'], c['kanji'], c['kana'], c['pos_all'])
                    is_cloze = len(spans) > 0
                    if is_cloze:
                        cloze_eligible_examples += 1
                    tatoeba_direct_count += 1
                    examples_out.append({
                        'id': f'ex:{lex_id}:t{e_idx}',
                        'ja': ja_s,
                        'en': en_s,
                        'ko': '',
                        'senseIndex': s_idx,
                        'source': 'tatoeba-jmdict',
                        'difficultyLevel': estimate_example_difficulty(ja_s),
                        'targetSpans': spans,
                        'clozeEligible': is_cloze,
                    })

                # 3. Authentic Tatoeba corpus multi-context enrichment (top up to 2 distinct authentic examples)
                if len(examples_out) < 2:
                    needed = 2 - len(examples_out)
                    corpus_hits = lookup_authentic_tatoeba_multi(
                        c['primary_form'], c['kanji'], c['kana'], c['pos_all'], existing_ja, max_hits=needed
                    )
                    for ch_idx, (ja_s, en_s, spans) in enumerate(corpus_hits):
                        cloze_eligible_examples += 1
                        tatoeba_corpus_matched_count += 1
                        examples_out.append({
                            'id': f'ex:{lex_id}:tc{ch_idx}',
                            'ja': ja_s,
                            'en': en_s,
                            'ko': '',
                            'senseIndex': 0,
                            'source': 'tatoeba-corpus',
                            'difficultyLevel': estimate_example_difficulty(ja_s),
                            'targetSpans': spans,
                            'clozeEligible': True,
                        })

                if examples_out:
                    entries_with_examples += 1
                if len(examples_out) >= 2:
                    entries_with_multi_examples += 1
                total_examples += len(examples_out)
                total_senses += len(c['senses'])

                is_expr = ('exp' in c['pos_all']) or (' ' in c['primary_form']) or (len(c['primary_form']) >= 5 and any(x in c['primary_form'] for x in ('する', 'になる', 'がある', 'をする', 'ている')))
                if is_expr:
                    multiword_expr_count += 1
                else:
                    single_word_count += 1

                irregular = c['primary_form'] in (
                    '今日', '明日', '昨日', '大人', '一人', '二人', '友達', '田舎', '土産',
                    '部屋', '時計', '眼鏡', '煙草', '果物', '天気', '上手', '下手', '真面目',
                    '大丈夫', '二十歳', '八百屋', '梅雨', '紅葉', '浴衣', '相撲',
                )

                entry_collocs = list(collocation_map.get(c['primary_form'], []))[:6]

                lex_obj = {
                    'id': lex_id,
                    'jmdictId': c['wid'],
                    'isExpression': is_expr,
                    'kanji': c['kanji'],
                    'kana': c['kana'],
                    'primaryForm': c['primary_form'],
                    'primaryReading': c['primary_reading'],
                    'common': c['is_common'],
                    'senses': c['senses'],
                    'level': lvl,
                    'unitId': uid,
                    'chapterIndex': chapter_idx,
                    'lessonId': lesson_id,
                    'jlptEstimate': jlpt_est,
                    'topics': topics,
                    'domains': domains if domains else None,
                    'frequencyTier': FREQ_TIER_BY_CEFR[lvl],
                    'register': register,
                    'transitivity': trans,
                    'verbClass': verb_class,
                    'examples': examples_out,
                    'collocations': entry_collocs if entry_collocs else None,
                    'relations': [],
                    'relatedIds': [],
                    'constituentKanji': c['c_kanji'],
                    'irregularReading': irregular or None,
                    'hanjaLink': c['hanja_link'],
                    'provenance': {
                        'source': 'EDRDG JMdict 3.6.2',
                        'version': '3.6.2',
                        'license': 'CC-BY-SA-4.0',
                        'status': 'curated' if s0_status == 'curated-override' else 'structurally-validated',
                        'koSource': c['ko_source'],
                    },
                }
                lvl_entries.append(lex_obj)
                curated_by_id[lex_id] = lex_obj

            total_lessons += 1
            sample_preview = '・'.join(c['primary_form'] for c in batch[:3])
            lessons_out.append({
                'id': lesson_id,
                'level': lvl,
                'unitId': uid,
                'chapterIndex': chapter_idx,
                'lessonIndex': l_idx + 1,
                'titleEn': f'Lesson {l_idx + 1}: {sample_preview}',
                'titleKo': f'레슨 {l_idx + 1}: {sample_preview}',
                'entryIds': entry_ids,
                'kanjiFocus': kanji_focus,
            })

        lvl_units_out.append({
            'id': uid,
            'level': lvl,
            'unitIndex': u_idx + 1,
            'titleEn': title_en,
            'titleKo': title_ko,
            'descriptionEn': f'{len(u_items)} curated lexical entries across {len(lessons_out)} micro-lessons.',
            'descriptionKo': f'{len(lessons_out)}개 마이크로 레슨으로 구성된 {len(u_items)}개의 엄선 어휘.',
            'targetEntries': target_n,
            'actualEntries': len(u_items),
            'lessons': lessons_out,
        })

    cum_count += len(lvl_entries)
    curated_by_level[lvl] = lvl_entries
    t_en, t_ko, desc_en, desc_ko = LEVEL_META[lvl]
    curriculum_levels.append({
        'level': lvl,
        'titleEn': f'{lvl} · {t_en}',
        'titleKo': f'{lvl} · {t_ko}',
        'descriptionEn': desc_en,
        'descriptionKo': desc_ko,
        'entryCount': len(lvl_entries),
        'cumulativeCount': cum_count,
        'units': lvl_units_out,
    })

# ---------------------------------------------------------------------------
# 6b. Populate Typed Lexical Relationships (Defect #18)
# ---------------------------------------------------------------------------
print('[6/8] Linking typed lexical relationships & collocations across curriculum...')


def add_typed_relation(id_a, id_b, rel_type, note_en=None, note_ko=None):
    if not id_a or not id_b or id_a == id_b:
        return
    ea = curated_by_id.get(id_a)
    if not ea:
        return
    if any(r['targetId'] == id_b for r in ea['relations']):
        return
    if len(ea['relations']) >= 6:
        return
    rel_obj = {'targetId': id_b, 'type': rel_type}
    if note_en: rel_obj['noteEn'] = note_en
    if note_ko: rel_obj['noteKo'] = note_ko
    ea['relations'].append(rel_obj)
    if id_b not in ea['relatedIds']:
        ea['relatedIds'].append(id_b)


# 1. Transitivity pairs
for (vi_f, _vi_r, vt_f, _vt_r, en_desc, ko_desc, _ex_vi, _ex_vt) in TRANSITIVITY_PAIRS:
    id_vi = form_to_lexid.get(vi_f)
    id_vt = form_to_lexid.get(vt_f)
    add_typed_relation(id_vi, id_vt, 'transitivity-pair', f'Transitive partner: {vt_f} ({en_desc})', f'타동사 짝: {vt_f} ({ko_desc})')
    add_typed_relation(id_vt, id_vi, 'transitivity-pair', f'Intransitive partner: {vi_f} ({en_desc})', f'자동사 짝: {vi_f} ({ko_desc})')

# 2. Near-synonym groups
for (_, _, items_raw) in NEAR_SYNONYM_GROUPS:
    ids = [(f, form_to_lexid.get(f)) for (f, _, _, _, _) in items_raw if form_to_lexid.get(f)]
    for i in range(len(ids)):
        for j in range(len(ids)):
            if i != j:
                add_typed_relation(ids[i][1], ids[j][1], 'near-synonym', f'Compare nuance with {ids[j][0]}', f'{ids[j][0]}와 뉘앙스 비교')

# 3. Homophone groups
for (reading, items_raw) in HOMOPHONE_GROUPS:
    ids = [(f, form_to_lexid.get(f)) for (f, _, _) in items_raw if form_to_lexid.get(f)]
    for i in range(len(ids)):
        for j in range(len(ids)):
            if i != j:
                add_typed_relation(ids[i][1], ids[j][1], 'homophone', f'Same reading ({reading}): distinguish from {ids[j][0]}', f'동음이의어 ({reading}): {ids[j][0]}와 구별')

# 4. Shared-kanji lexical family links (for multi-kanji compounds sharing at least one Jōyō kanji)
kanji_to_curated_ids = defaultdict(list)
for lvl in ('A1', 'A2', 'B1', 'B2', 'C1'):
    for e in curated_by_level[lvl]:
        for ch in e['constituentKanji']:
            kanji_to_curated_ids[ch].append(e['id'])

for lvl in ('A1', 'A2', 'B1', 'B2', 'C1'):
    for e in curated_by_level[lvl]:
        if len(e['relations']) >= 4 or not e['constituentKanji']:
            continue
        # Pick up to 2 high-value lexical family neighbors sharing the primary kanji
        for ch in e['constituentKanji'][:2]:
            neighbors = kanji_to_curated_ids[ch]
            added = 0
            for nid in neighbors:
                if nid != e['id'] and not any(r['targetId'] == nid for r in e['relations']):
                    add_typed_relation(e['id'], nid, 'same-kanji-family', f'Shares kanji {ch}', f'공통 한자 {ch} 어휘 가족')
                    added += 1
                    if added >= 2 or len(e['relations']) >= 4:
                        break
            if len(e['relations']) >= 4:
                break

# ---------------------------------------------------------------------------
# 6c. Deterministic Tatoeba-Attested Collocation Extractor (V4)
# ---------------------------------------------------------------------------
print('[6c/8] Extracting authentic Tatoeba-attested collocations with provenance...')
curated_nouns_by_form = {}
curated_preds_by_form = {}
curated_pred_stem_to_form = {}
for e in curated_by_id.values():
    pf = e['primaryForm']
    pos0 = e['senses'][0]['pos'] if e['senses'] else []
    is_noun = any(p in ('n', 'vs', 'n-adv', 'n-t', 'adj-no') for p in pos0)
    is_pred = any(p.startswith('v') or p in ('adj-i', 'adj-na') for p in pos0)
    if is_noun and len(pf) >= 2 and any(KANJI_RE.match(ch) for ch in pf):
        curated_nouns_by_form[pf] = e
    if is_pred and len(pf) >= 2 and KANJI_RE.match(pf[0]):
        curated_preds_by_form[pf] = e
        if len(pf) >= 2 and not KANJI_RE.match(pf[-1]):
            stem = pf[:-1]
            if len(stem) >= 1 and stem not in curated_pred_stem_to_form:
                curated_pred_stem_to_form[stem] = pf

ATTESTED_COLLOC_RE = re.compile(r'([一-龯々]{2,5})(を|が|に|で)([一-龯々][一-龯々ぁ-ん]{1,4})')
attested_colloc_counts = Counter()
attested_colloc_examples = {}
for ja_s, en_s in global_tatoeba_pool:
    for m in ATTESTED_COLLOC_RE.finditer(ja_s):
        noun_f, part_c, pred_surf = m.group(1), m.group(2), m.group(3)
        if noun_f not in curated_nouns_by_form:
            continue
        pred_f = None
        if pred_surf in curated_preds_by_form:
            pred_f = pred_surf
        else:
            for slen in (3, 2, 1):
                if len(pred_surf) > slen and pred_surf[:slen] in curated_pred_stem_to_form:
                    cand_p = curated_pred_stem_to_form[pred_surf[:slen]]
                    if KANJI_RE.match(cand_p[0]):
                        pred_f = cand_p
                        break
        if not pred_f or pred_f == noun_f:
            continue
        key = (noun_f, part_c, pred_f)
        attested_colloc_counts[key] += 1
        if key not in attested_colloc_examples:
            attested_colloc_examples[key] = (ja_s, en_s)

attested_collocations_list = []
attested_by_headword = defaultdict(list)
for (noun_f, part_c, pred_f), freq in attested_colloc_counts.most_common():
    if freq < 2 and len(attested_collocations_list) >= 4200:
        continue
    if len(attested_collocations_list) >= 4800:
        break
    ne = curated_nouns_by_form[noun_f]
    pe = curated_preds_by_form[pred_f]
    ja_phrase = f'{noun_f}{part_c}{pred_f}'
    rd_phrase = f'{ne["primaryReading"]}{part_c}{pe["primaryReading"]}'
    n_en = ne['senses'][0]['en'][0] if ne['senses'] and ne['senses'][0]['en'] else noun_f
    p_en = pe['senses'][0]['en'][0] if pe['senses'] and pe['senses'][0]['en'] else pred_f
    en_gloss = f'{p_en} ({n_en})'
    n_ko = ne['senses'][0]['ko'][0] if (ne['senses'] and ne['senses'][0].get('koGradable') and ne['senses'][0]['ko']) else ''
    p_ko = pe['senses'][0]['ko'][0] if (pe['senses'] and pe['senses'][0].get('koGradable') and pe['senses'][0]['ko']) else ''
    ko_gloss = f'{n_ko} {p_ko}'.strip() if (n_ko and p_ko) else ''
    ex_ja, ex_en = attested_colloc_examples[(noun_f, part_c, pred_f)]
    cat = 'particle-verb' if part_c in ('に', 'で') else 'verb-noun'
    rec = {
        'ja': ja_phrase,
        'reading': rd_phrase,
        'en': en_gloss,
        'ko': ko_gloss,
        'senseIndex': 0,
        'category': cat,
        'register': pe.get('register', 'neutral'),
        'source': 'tatoeba-attested',
        'attestationCount': freq,
        'exampleJa': ex_ja,
        'exampleEn': ex_en,
    }
    attested_collocations_list.append((ne, rec))
    attested_by_headword[noun_f].append(rec)
    if len(attested_by_headword[pred_f]) < 6:
        attested_by_headword[pred_f].append(rec)

# Attach Tatoeba-attested collocations to entries (preserving curated collocations first, up to 6 per entry)
for e in curated_by_id.values():
    existing = list(e.get('collocations') or [])
    existing_ja = {x['ja'] for x in existing}
    for rec in attested_by_headword.get(e['primaryForm'], []):
        if len(existing) >= 6:
            break
        if rec['ja'] not in existing_ja:
            existing_ja.add(rec['ja'])
            existing.append({
                'ja': rec['ja'],
                'reading': rec['reading'],
                'en': rec['en'],
                'ko': rec['ko'],
                'senseIndex': 0,
                'category': rec['category'],
                'register': rec['register'],
                'source': 'tatoeba-attested',
                'exampleJa': rec['exampleJa'],
                'exampleEn': rec['exampleEn'],
            })
    e['collocations'] = existing if existing else None

# Clean empty arrays to None where appropriate for compact JSON
entries_with_collocations = 0
entries_with_relations = 0
total_relation_links = 0
for e in curated_by_id.values():
    if e['collocations']:
        entries_with_collocations += 1
    if e['relations']:
        entries_with_relations += 1
        total_relation_links += len(e['relations'])
    else:
        e['relations'] = None
        e['relatedIds'] = None

# Attach connected curriculum vocab IDs back to Joyo kanji entries
for ke in joyo_entries:
    ke['exampleVocabIds'] = kanji_vocab_links.get(ke['literal'], [])[:10]

# Write vocab level packs
for lvl, entries in curated_by_level.items():
    out_path = os.path.join(OUT_DIR, f'vocab-{lvl.lower()}.json')
    with open(out_path, 'w', encoding='utf-8') as f:
        json.dump(entries, f, ensure_ascii=False, separators=(',', ':'))

# Write curriculum pack
topic_defs = [
    ('daily-life', 'Daily Life & Home', '일상·생활'),
    ('people', 'People & Relationships', '사람·관계'),
    ('time', 'Numbers & Time', '숫자·시간'),
    ('food', 'Food & Dining', '음식·식사'),
    ('travel', 'Travel & Transport', '여행·교통'),
    ('business', 'Work & Economics', '직장·경제'),
    ('education', 'Education & Academic', '교육·학술'),
    ('health', 'Health & Lifestyle', '건강·생활'),
    ('nature', 'Nature & Weather', '자연·날씨'),
    ('technology', 'Science & Technology', '과학·기술'),
    ('society', 'Society, Culture & News', '사회·문화·뉴스'),
    ('emotions', 'Emotions & Nuance', '감정·뉘앙스'),
]
curriculum_data = {
    'version': CONTENT_VERSION,
    'levels': curriculum_levels,
    'topics': [{'id': tid, 'labelEn': le, 'labelKo': lk, 'count': topic_counter.get(tid, 0)} for tid, le, lk in topic_defs],
    'jlptCounts': dict(jlpt_counter),
}
with open(os.path.join(OUT_DIR, 'curriculum.json'), 'w', encoding='utf-8') as f:
    json.dump(curriculum_data, f, ensure_ascii=False, separators=(',', ':'))

with open(os.path.join(OUT_DIR, 'kanji-joyo.json'), 'w', encoding='utf-8') as f:
    json.dump(joyo_entries, f, ensure_ascii=False, separators=(',', ':'))

with open(os.path.join(OUT_DIR, 'kanjivg-strokes.json'), 'w', encoding='utf-8') as f:
    json.dump(joyo_strokes_out, f, ensure_ascii=False, separators=(',', ':'))

# Write Broad Reference Dictionary (60,000 real JMdict entries across 4 lazy chunks of 15,000)
print('[7/8] Packaging broad 60,000-entry JMdict reference dictionary...')
reference_entries.sort(key=lambda x: (-x[0], int(x[1])))
reference_top = reference_entries[:60000]
ref_with_ko = 0
CHUNK_SIZE = 15000
for chunk_idx in range(4):
    chunk = reference_top[chunk_idx * CHUNK_SIZE:(chunk_idx + 1) * CHUNK_SIZE]
    compact = []
    for _, wid, ks, rs, ens, kos, poss, is_c in chunk:
        if kos:
            ref_with_ko += 1
        compact.append({
            'id': f'lex:jmdict:{wid}',
            'k': ks,
            'r': rs,
            'e': ens,
            'ko': kos if kos else None,
            'p': poss,
            'c': True if is_c else None,
            'curatedLevel': curated_id_to_level.get(wid),
        })
    with open(os.path.join(OUT_DIR, f'dict-ref-{chunk_idx}.json'), 'w', encoding='utf-8') as f:
        json.dump(compact, f, ensure_ascii=False, separators=(',', ':'))

# ---------------------------------------------------------------------------
# 8. Write V4 Nuance Groups, Immersion + Series, Scenarios, Specialized Systems & Manifest
# ---------------------------------------------------------------------------
print('[8/8] Writing V4 nuance groups, connected immersion series, scenarios, specialized systems & manifest...')

comparison_groups = build_all_comparison_groups(form_to_lexid)
v4_extra_groups = build_v4_extra_comparison_groups(form_to_lexid)
seen_cg_ids = {g['id'] for g in comparison_groups}
for g in v4_extra_groups:
    if g['id'] not in seen_cg_ids:
        seen_cg_ids.add(g['id'])
        comparison_groups.append(g)
with open(os.path.join(OUT_DIR, 'relations.json'), 'w', encoding='utf-8') as f:
    json.dump(comparison_groups, f, ensure_ascii=False, separators=(',', ':'))

immersion_passages = build_coherent_immersion(form_to_lexid, form_to_reading)
series_list, series_episodes = build_v4_immersion_series(form_to_lexid, form_to_reading)
immersion_passages.extend(series_episodes)
with open(os.path.join(OUT_DIR, 'immersion.json'), 'w', encoding='utf-8') as f:
    json.dump(immersion_passages, f, ensure_ascii=False, separators=(',', ':'))

v4_series_pack = {
    'version': CONTENT_VERSION,
    'series': series_list,
}
with open(os.path.join(OUT_DIR, 'v4-immersion-series.json'), 'w', encoding='utf-8') as f:
    json.dump(v4_series_pack, f, ensure_ascii=False, separators=(',', ':'))

# Combined Practical Expressions (V3 60 + V4 extra)
expressions_out = []
seen_expr_ja = set()
for (eid, ja, rd, en, ko, lvl, sit, reg, fn, vars_list, note_en, note_ko, ex_ja, ex_en, ex_ko) in list(V3_PRACTICAL_EXPRESSIONS) + list(V4_EXTRA_EXPRESSIONS):
    if ja in seen_expr_ja:
        continue
    seen_expr_ja.add(ja)
    expressions_out.append({
        'id': eid,
        'ja': ja,
        'reading': rd,
        'meaningEn': en,
        'meaningKo': ko,
        'level': lvl,
        'situation': sit,
        'register': reg,
        'communicativeFunction': fn,
        'variations': vars_list,
        'usageNoteEn': note_en,
        'usageNoteKo': note_ko,
        'example': {'ja': ex_ja, 'en': ex_en, 'ko': ex_ko},
        'lexemeId': form_to_lexid.get(ja),
    })

# Combined Verified Standard Tokyo Pitch Contrasts (24 V3 + 76 V4 = 100)
pitch_contrasts_out = []
for pc in list(V3_CURATED_PITCH_CONTRASTS) + list(V4_EXTRA_PITCH_CONTRASTS):
    linked_items = []
    for it in pc['items']:
        linked_items.append({
            **it,
            'lexemeId': form_to_lexid.get(it['form'].split(' / ')[0]),
        })
    pitch_contrasts_out.append({
        'id': pc['id'],
        'reading': pc['reading'],
        'moraCount': pc['moraCount'],
        'source': 'curated-tokyo-contrast',
        'items': linked_items,
        'noteEn': pc['noteEn'],
        'noteKo': pc['noteKo'],
    })

# Curated Collocation Catalog (kept inside intelligence.json for instant access)
curated_collocation_catalog = []
seen_cat_collocs = set()
for lvl in ('A1', 'A2', 'B1', 'B2', 'C1'):
    for e in curated_by_level[lvl]:
        for col in (e.get('collocations') or []):
            if col.get('source') == 'tatoeba-attested':
                continue
            key = (e['primaryForm'], col['ja'])
            if key in seen_cat_collocs:
                continue
            seen_cat_collocs.add(key)
            curated_collocation_catalog.append({
                'id': f'col:{len(curated_collocation_catalog) + 1}',
                'headword': e['primaryForm'],
                'headwordId': e['id'],
                'level': e['level'],
                'ja': col['ja'],
                'reading': col['reading'],
                'en': col['en'],
                'ko': col['ko'],
                'category': col.get('category', 'verb-noun'),
                'register': col.get('register', 'neutral'),
                'source': col.get('source', 'kotoba-curated'),
                'naturalnessNoteEn': col.get('naturalnessNoteEn'),
                'naturalnessNoteKo': col.get('naturalnessNoteKo'),
            })

# Full V4 Collocation Pack (curated + Tatoeba-attested in lazy v4-collocations.json)
v4_full_collocations = list(curated_collocation_catalog)
attested_catalog_count = 0
for (ne, rec) in attested_collocations_list:
    key = (ne['primaryForm'], rec['ja'])
    if key in seen_cat_collocs:
        continue
    seen_cat_collocs.add(key)
    attested_catalog_count += 1
    v4_full_collocations.append({
        'id': f'col:att:{attested_catalog_count}',
        'headword': ne['primaryForm'],
        'headwordId': ne['id'],
        'level': ne['level'],
        'ja': rec['ja'],
        'reading': rec['reading'],
        'en': rec['en'],
        'ko': rec['ko'],
        'category': rec['category'],
        'register': rec['register'],
        'source': 'tatoeba-attested',
        'attestationCount': rec['attestationCount'],
        'exampleJa': rec['exampleJa'],
        'exampleEn': rec['exampleEn'],
    })

v4_collocations_pack = {
    'version': CONTENT_VERSION,
    'curatedCount': len(curated_collocation_catalog),
    'attestedCount': attested_catalog_count,
    'totalCount': len(v4_full_collocations),
    'items': v4_full_collocations,
}
with open(os.path.join(OUT_DIR, 'v4-collocations.json'), 'w', encoding='utf-8') as f:
    json.dump(v4_collocations_pack, f, ensure_ascii=False, separators=(',', ':'))

# V4 Scenarios & Deterministic Branching Dialogues Pack
scenarios_out = []
for (sid, dom, lvl, te, tk, se, sk, fns) in V4_SCENARIOS:
    matched_expr_ids = [ex['id'] for ex in expressions_out if ex['situation'] == sid]
    scenarios_out.append({
        'id': sid,
        'domain': dom,
        'level': lvl,
        'titleEn': te,
        'titleKo': tk,
        'summaryEn': se,
        'summaryKo': sk,
        'keyFunctions': fns,
        'expressionIds': matched_expr_ids,
    })

v4_scenarios_pack = {
    'version': CONTENT_VERSION,
    'scenarios': scenarios_out,
    'branchingScenarios': V4_BRANCHING_SCENARIOS,
}
with open(os.path.join(OUT_DIR, 'v4-scenarios.json'), 'w', encoding='utf-8') as f:
    json.dump(v4_scenarios_pack, f, ensure_ascii=False, separators=(',', ':'))

# V4 Specialized Systems Pack (30 Counters, 120 Mimetics, 100 Idioms, 18 Productive Affixes, 40 Mora Drills)
counters_out = []
for (cid, ctr, rd, lvl, cat, men, mko, kctr, nen, nko, forms_raw, ex_ja, ex_en, ex_ko) in V4_COUNTERS:
    counters_out.append({
        'id': cid,
        'counter': ctr,
        'reading': rd,
        'level': lvl,
        'category': cat,
        'meaningEn': men,
        'meaningKo': mko,
        'koCounter': kctr,
        'noteEn': nen,
        'noteKo': nko,
        'forms': [{'num': n, 'kanji': kf, 'reading': kr, 'flag': fl} for (n, kf, kr, fl) in forms_raw],
        'example': {'ja': ex_ja, 'en': ex_en, 'ko': ex_ko},
    })

mimetics_out = []
for (mid, form, rd, lvl, cat, gram, men, mko, pat, nen, nko, ex_ja, ex_en, ex_ko) in V4_MIMETICS:
    mimetics_out.append({
        'id': mid,
        'form': form,
        'reading': rd,
        'level': lvl,
        'category': cat,
        'grammarFrame': gram,
        'meaningEn': men,
        'meaningKo': mko,
        'commonPattern': pat,
        'noteEn': nen,
        'noteKo': nko,
        'example': {'ja': ex_ja, 'en': ex_en, 'ko': ex_ko},
        'lexemeId': form_to_lexid.get(form) or form_to_lexid.get(rd),
    })

idioms_out = []
for (iid, form, rd, lvl, dom, lit_en, fig_en, fig_ko, ko_par, nen, nko, ex_ja, ex_en, ex_ko) in V4_IDIOMS:
    idioms_out.append({
        'id': iid,
        'form': form,
        'reading': rd,
        'level': lvl,
        'domain': dom,
        'literalEn': lit_en,
        'meaningEn': fig_en,
        'meaningKo': fig_ko,
        'koParallel': ko_par,
        'noteEn': nen,
        'noteKo': nko,
        'example': {'ja': ex_ja, 'en': ex_en, 'ko': ex_ko},
        'lexemeId': form_to_lexid.get(form),
    })

# Dynamically link each productive affix to canonical curated curriculum lexemes!
affixes_out = []
for (aid, afx, rd, pos_type, lvl, men, mko, een, eko, kpar) in V4_AFFIXES:
    matched_lex_ids = []
    for clvl in ('A1', 'A2', 'B1', 'B2', 'C1'):
        for e in curated_by_level[clvl]:
            pf = e['primaryForm']
            if len(pf) < 2:
                continue
            if pos_type == 'prefix' and pf.startswith(afx) and len(pf) >= 2:
                matched_lex_ids.append(e['id'])
            elif pos_type == 'suffix' and pf.endswith(afx) and len(pf) >= 2:
                # For kana suffixes さ/み require a kanji stem so we don't match random hiragana
                if afx in ('さ', 'み') and not any(KANJI_RE.match(ch) for ch in pf[:-1]):
                    continue
                matched_lex_ids.append(e['id'])
            if len(matched_lex_ids) >= 24:
                break
        if len(matched_lex_ids) >= 24:
            break
    affixes_out.append({
        'id': aid,
        'affix': afx,
        'reading': rd,
        'position': pos_type,
        'level': lvl,
        'meaningEn': men,
        'meaningKo': mko,
        'effectEn': een,
        'effectKo': eko,
        'koParallel': kpar,
        'attestedLexemeIds': matched_lex_ids,
    })

mora_drills_out = []
for (mdid, cat, wA, rA, mA, eA, kA, wB, rB, mB, eB, kB, tEn, tKo) in V4_MORA_CONTRAST_DRILLS:
    mora_drills_out.append({
        'id': mdid,
        'category': cat,
        'pairA': {'form': wA, 'reading': rA, 'moraCount': mA, 'en': eA, 'ko': kA, 'lexemeId': form_to_lexid.get(wA)},
        'pairB': {'form': wB, 'reading': rB, 'moraCount': mB, 'en': eB, 'ko': kB, 'lexemeId': form_to_lexid.get(wB)},
        'tipEn': tEn,
        'tipKo': tKo,
    })

v4_specialized_pack = {
    'version': CONTENT_VERSION,
    'counters': counters_out,
    'mimetics': mimetics_out,
    'idioms': idioms_out,
    'affixes': affixes_out,
    'moraDrills': mora_drills_out,
}
with open(os.path.join(OUT_DIR, 'v4-specialized.json'), 'w', encoding='utf-8') as f:
    json.dump(v4_specialized_pack, f, ensure_ascii=False, separators=(',', ':'))

semantic_domains_out = [
    {'id': dom_id, 'labelEn': le, 'labelKo': lk, 'count': domain_counter.get(dom_id, 0)}
    for dom_id, le, lk, _ in V3_SEMANTIC_DOMAINS
]

intelligence_pack = {
    'version': CONTENT_VERSION,
    'expressions': expressions_out,
    'pitchContrasts': pitch_contrasts_out,
    'semanticDomains': semantic_domains_out,
    'collocationCatalog': curated_collocation_catalog,
}
with open(os.path.join(OUT_DIR, 'intelligence.json'), 'w', encoding='utf-8') as f:
    json.dump(intelligence_pack, f, ensure_ascii=False, separators=(',', ':'))


def pack_meta(pid, label_en, label_ko, rel_path, count, tier):
    full = os.path.join('public', rel_path)
    raw_bytes = open(full, 'rb').read()
    size = len(raw_bytes)
    sha = hashlib.sha256(raw_bytes).hexdigest()
    return {
        'id': pid,
        'labelEn': label_en,
        'labelKo': label_ko,
        'path': rel_path,
        'sizeBytes': size,
        'sha256': sha,
        'entryCount': count,
        'tier': tier,
    }


manifest = {
    'contentVersion': CONTENT_VERSION,
    'builtAt': datetime.now(timezone.utc).isoformat(),
    'counts': {
        'curatedVocabTotal': len(selected),
        'curatedByLevel': {lvl: len(curated_by_level[lvl]) for lvl in ('A1', 'A2', 'B1', 'B2', 'C1')},
        'singleWords': single_word_count,
        'multiwordExpressions': multiword_expr_count,
        'totalSenses': total_senses,
        'totalExamples': total_examples,
        'totalLessons': total_lessons,
        'joyoKanji': len(joyo_entries),
        'kanjiWithStrokeOrder': len(joyo_strokes_out),
        'kanjiWithKoreanHangul': sum(1 for k in joyo_entries if k['koreanHangul']),
        'kanjiWithKoreanMeaning': sum(1 for k in joyo_entries if k['meaningsKo']),
        'referenceDictionaryTotal': len(reference_top),
        'referenceDictionaryWithKorean': ref_with_ko,
        'immersionPassages': len(immersion_passages),
        'immersionSeries': len(series_list),
        'comparisonGroups': len(comparison_groups),
        'practicalExpressions': len(expressions_out),
        'situationalScenarios': len(scenarios_out),
        'branchingScenarios': len(V4_BRANCHING_SCENARIOS),
        'curatedPitchContrasts': len(pitch_contrasts_out),
        'moraContrastDrills': len(mora_drills_out),
        'counters': len(counters_out),
        'mimetics': len(mimetics_out),
        'idioms': len(idioms_out),
        'affixes': len(affixes_out),
        'semanticDomains': len(semantic_domains_out),
        'collocationCatalogItems': len(v4_full_collocations),
        'curatedCollocations': len(curated_collocation_catalog),
        'tatoebaAttestedCollocations': attested_catalog_count,
    },
    'qualityStats': {
        'a1AnchorsMatched': anchors_matched,
        'a1AnchorsTotal': len(A1_UNIT_ANCHORS),
        'koreanQualityBreakdown': dict(ko_status_counter),
        'koreanGradableEntries': ko_gradable_count,
        'koreanGradableByLevel': {lvl: ko_gradable_by_level.get(lvl, 0) for lvl in ('A1', 'A2', 'B1', 'B2', 'C1')},
        'koreanFullSenseGradableEntries': ko_full_sense_gradable_count,
        'koreanFullSenseGradableByLevel': {lvl: ko_full_sense_gradable_by_level.get(lvl, 0) for lvl in ('A1', 'A2', 'B1', 'B2', 'C1')},
        'koreanGradableSensesTotal': ko_gradable_senses_total,
        'entriesWithExamples': entries_with_examples,
        'entriesWithMultiExamples': entries_with_multi_examples,
        'clozeEligibleExamples': cloze_eligible_examples,
        'authoredBilingualExamples': authored_examples_count,
        'tatoebaDirectExamples': tatoeba_direct_count,
        'tatoebaCorpusExamples': tatoeba_corpus_matched_count,
        'syntheticTemplateExamples': 0,
        'entriesWithCollocations': entries_with_collocations,
        'entriesWithTypedRelations': entries_with_relations,
        'totalTypedRelationLinks': total_relation_links,
        'coherentImmersionPassages': len(immersion_passages),
    },
    'packs': [
        pack_meta('curriculum', 'Curriculum Structure & Units', '커리큘럼 구조 및 유닛', 'data/curriculum.json', total_lessons, 'core'),
        pack_meta('vocab-a1', 'A1 Foundations Vocabulary', 'A1 입문 기초 어휘', 'data/vocab-a1.json', len(curated_by_level['A1']), 'core'),
        pack_meta('vocab-a2', 'A2 Everyday Vocabulary', 'A2 일상 자립 어휘', 'data/vocab-a2.json', len(curated_by_level['A2']), 'core'),
        pack_meta('vocab-b1', 'B1 Intermediate Vocabulary', 'B1 중급 어휘', 'data/vocab-b1.json', len(curated_by_level['B1']), 'optional'),
        pack_meta('vocab-b2', 'B2 Upper-Intermediate Vocabulary', 'B2 중상급 어휘', 'data/vocab-b2.json', len(curated_by_level['B2']), 'optional'),
        pack_meta('vocab-c1', 'C1 Advanced Vocabulary', 'C1 고급 어휘', 'data/vocab-c1.json', len(curated_by_level['C1']), 'optional'),
        pack_meta('kanji-joyo', 'Complete 2,136 Jōyō Kanji', '상용한자 2,136자 전체', 'data/kanji-joyo.json', len(joyo_entries), 'core'),
        pack_meta('kanjivg-strokes', 'KanjiVG Stroke Order Data', 'KanjiVG 필순 벡터 데이터', 'data/kanjivg-strokes.json', len(joyo_strokes_out), 'optional'),
        pack_meta('immersion', 'Coherent Graded Reading, Dialogues & Story Series', '단계별 통합 독해·대화문·연속 스토리', 'data/immersion.json', len(immersion_passages), 'core'),
        pack_meta('relations', '370 Nuance Comparisons & Hanja Bridges', '370종 어휘 뉘앙스 비교 및 한자어 브리지', 'data/relations.json', len(comparison_groups), 'core'),
        pack_meta('intelligence', 'Practical Expressions, 100 Tokyo Pitch Contrasts & Domains', '실용 표현·도쿄 표준 피치 100대조·19개 영역', 'data/intelligence.json', len(expressions_out) + len(pitch_contrasts_out), 'core'),
        pack_meta('v4-collocations', 'V4 Full Curated & Tatoeba-Attested Collocations', 'V4 엄선·코퍼스 검증 연어 대사전', 'data/v4-collocations.json', len(v4_full_collocations), 'v4'),
        pack_meta('v4-scenarios', 'V4 60 Situational Scenarios & 12 Branching Dialogues', 'V4 60개 실전 시나리오 및 12개 분기 회화', 'data/v4-scenarios.json', len(scenarios_out) + len(V4_BRANCHING_SCENARIOS), 'v4'),
        pack_meta('v4-specialized', 'V4 Counters, Mimetics, Idioms, Affixes & Mora Drills', 'V4 조수사·의성어·관용구·접사·모라 훈련', 'data/v4-specialized.json', len(counters_out) + len(mimetics_out) + len(idioms_out) + len(affixes_out) + len(mora_drills_out), 'v4'),
        pack_meta('v4-immersion-series', 'V4 10 Connected Multi-Episode Story Series', 'V4 10개 연속 에피소드 스토리 시리즈', 'data/v4-immersion-series.json', len(series_list), 'v4'),
        pack_meta('dict-ref-0', 'Reference Dictionary Pack 1 (Common)', '대사전 팩 1 (상용)', 'data/dict-ref-0.json', CHUNK_SIZE, 'reference'),
        pack_meta('dict-ref-1', 'Reference Dictionary Pack 2', '대사전 팩 2', 'data/dict-ref-1.json', CHUNK_SIZE, 'reference'),
        pack_meta('dict-ref-2', 'Reference Dictionary Pack 3', '대사전 팩 3', 'data/dict-ref-2.json', CHUNK_SIZE, 'reference'),
        pack_meta('dict-ref-3', 'Reference Dictionary Pack 4', '대사전 팩 4', 'data/dict-ref-3.json', CHUNK_SIZE, 'reference'),
    ],
    'attributions': [
        {'name': 'EDRDG JMdict / Tanaka-Tatoeba Examples', 'version': '3.6.2', 'license': 'CC-BY-SA 4.0', 'url': 'https://www.edrdg.org/jmdict/j_jmdict.html'},
        {'name': 'EDRDG KANJIDIC2 & KRADFILE', 'version': '3.6.2', 'license': 'CC-BY-SA 4.0', 'url': 'https://www.edrdg.org/wiki/index.php/KANJIDIC_Project'},
        {'name': 'KanjiVG Stroke Order Project', 'version': 'r20260714', 'license': 'CC-BY-SA 3.0', 'url': 'https://kanjivg.tagaini.net/'},
        {'name': 'Unicode Unihan Database', 'version': 'Unicode 16.0', 'license': 'Unicode License v3', 'url': 'https://unicode.org/charts/unihan.html'},
        {'name': 'Wiktionary Korean & English Extracts (via Kaikki)', 'version': '2026 snapshot', 'license': 'CC-BY-SA 4.0', 'url': 'https://kaikki.org/'},
    ],
}

with open(os.path.join(OUT_DIR, 'manifest.json'), 'w', encoding='utf-8') as f:
    json.dump(manifest, f, ensure_ascii=False, indent=2)

print('\n=== KOTOBA V4 CONTENT BUILD COMPLETE ===')
print(json.dumps({'counts': manifest['counts'], 'qualityStats': manifest['qualityStats']}, ensure_ascii=False, indent=2))
