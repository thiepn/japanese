import type { KanjiEntry } from '../types/content';
import { createSeededRng, shuffleSeeded } from './exerciseGenerator';

/**
 * Curated Keisei (形声文字 — Phono-Semantic) Phonetic Series Catalog.
 * Maps ~95 high-yield phonetic components to their canonical On'yomi readings,
 * Korean Hanja phonetic counterparts, and known Jōyō sound-sibling families.
 */
export interface KeiseiSeriesSpec {
  phonetic: string;
  primaryOnYomi: string[];
  koreanHangul: string[];
  coreMeaningEn: string;
  coreMeaningKo: string;
  noteEn: string;
  noteKo: string;
  /** Curated canonical Jōyō kanji carrying this phonetic component */
  members: string[];
}

export interface KeiseiSiblingEntry {
  kanji: KanjiEntry;
  regular: boolean; // True when kanji shares at least one primary On'yomi with the phonetic series
  matchedOnYomi?: string;
}

export interface KeiseiBreakdown {
  series: KeiseiSeriesSpec;
  targetKanji: KanjiEntry;
  isRegular: boolean;
  matchedOnYomi?: string;
  semanticComponents: string[];
  regularSiblings: KeiseiSiblingEntry[];
  exceptionSiblings: KeiseiSiblingEntry[];
}

export interface VisualTwinCluster {
  id: string;
  titleEn: string;
  titleKo: string;
  kanji: string[];
  focusTipEn: string;
  focusTipKo: string;
}

export interface VisualTwinDiffItem {
  kanji: KanjiEntry;
  sharedComponents: string[];
  uniqueComponents: string[];
}

export interface VisualTwinQuestion {
  clusterId: string;
  promptKanji: KanjiEntry;
  cueEn: string;
  cueKo: string;
  options: KanjiEntry[];
  correctLiteral: string;
  diffHintEn: string;
  diffHintKo: string;
}

export const KEISEI_PHONETIC_SERIES: KeiseiSeriesSpec[] = [
  { phonetic: '青', primaryOnYomi: ['セイ', 'ショウ'], koreanHangul: ['청', '정'], coreMeaningEn: 'blue / pure', coreMeaningKo: '푸를 청', noteEn: 'One of the most reliable phonetic blocks in Japanese: almost every member reads セイ.', noteKo: '일본어에서 가장 규칙성이 높은 성부 중 하나로, 대부분 음독이 セイ입니다.', members: ['青', '清', '晴', '精', '請', '静', '情'] },
  { phonetic: '反', primaryOnYomi: ['ハン', 'バン'], koreanHangul: ['반', '판'], coreMeaningEn: 'turn / oppose', coreMeaningKo: '돌이킬 반', noteEn: 'Carries ハン across slope, board, sell, and edition.', noteKo: '언덕·널빤지·판매·판본 등 폭넓게 ハン 음을 전달합니다.', members: ['反', '坂', '板', '販', '版', '飯', '返', '仮'] },
  { phonetic: '寺', primaryOnYomi: ['ジ', 'シ', 'ト'], koreanHangul: ['사', '시', '지'], coreMeaningEn: 'temple / hand-hold', coreMeaningKo: '절 사', noteEn: 'Strong ジ / シ cluster (also watch kun-shift 特 トク and 待 タイ).', noteKo: 'ジ·シ 계열이 강하며, 特(トク)·待(タイ) 같은 예외음과 대조해 익히면 효과적입니다.', members: ['寺', '時', '持', '侍', '詩', '待', '特', '等'] },
  { phonetic: '亡', primaryOnYomi: ['ボウ', 'モウ'], koreanHangul: ['망', '방'], coreMeaningEn: 'vanish / perish', coreMeaningKo: '망할 망', noteEn: 'Reliably produces ボウ (busy, forget, hope, blind, wild).', noteKo: '바쁠 망·잊을 망·바랄 망 등 대부분 ボウ로 읽힙니다.', members: ['亡', '忙', '忘', '望', '盲', '妄', '荒', '慌', '防', '妨', '訪', '放', '方', '芳', '房', '傍'] },
  { phonetic: '交', primaryOnYomi: ['コウ'], koreanHangul: ['교', '효'], coreMeaningEn: 'cross / exchange', coreMeaningKo: '사귈 교', noteEn: 'Highly consistent コウ reading across school, effect, suburbs, and strangle.', noteKo: '학교·효과·교외 등 예외 없이 コウ로 통일되는 대표 성부입니다.', members: ['交', '校', '効', '郊', '絞', '較', '咬'] },
  { phonetic: '生', primaryOnYomi: ['セイ', 'ショウ'], koreanHangul: ['생', '성'], coreMeaningEn: 'life / grow', coreMeaningKo: '날 생', noteEn: 'Consistent セイ/ショウ family (star, nature, surname, sacrifice).', noteKo: '별·성질·성씨 등 セイ/ショウ 계열 음독을 공유합니다.', members: ['生', '性', '星', '姓', '牲', '醒', '産'] },
  { phonetic: '肖', primaryOnYomi: ['ショウ'], koreanHangul: ['초', '소'], coreMeaningEn: 'resemble / diminish', coreMeaningKo: '닮을 초', noteEn: 'Very pure ショウ phonetic series (erase, glass, night, slight).', noteKo: '消·硝·宵·削(サク 예외) 등 ショウ 계열이 매우 뚜렷합니다.', members: ['肖', '消', '硝', '宵', '梢', '削'] },
  { phonetic: '工', primaryOnYomi: ['コウ', 'ク'], koreanHangul: ['공', '강', '홍'], coreMeaningEn: 'craft / work', coreMeaningKo: '장인 공', noteEn: 'Produces コウ (attack, merit, crimson, empty, river).', noteKo: '공격·공로·붉을 홍·하늘 공 등 コウ 계열을 형성합니다.', members: ['工', '功', '攻', '紅', '虹', '空', '控', '江', '項', '貢'] },
  { phonetic: '占', primaryOnYomi: ['セン', 'テン'], koreanHangul: ['점'], coreMeaningEn: 'occupy / divine', coreMeaningKo: '점칠 점', noteEn: 'Splits cleanly into テン (shop, point) and セン/ネン (occupy, sticky).', noteKo: '店·点(テン)과 占(セン)·粘(ネン)으로 깔끔하게 분기됩니다.', members: ['占', '店', '点', '粘', '貼', '戦'] },
  { phonetic: '白', primaryOnYomi: ['ハク', 'ビャク'], koreanHangul: ['백', '박'], coreMeaningEn: 'white / clear', coreMeaningKo: '흰 백', noteEn: 'Strong ハク series (stay overnight, clap, urge, count, oak).', noteKo: '泊·拍·迫·伯·柏 모두 ハク(한국 한자음 박/백)로 일치합니다.', members: ['白', '泊', '拍', '迫', '伯', '柏', '百', '舶'] },
  { phonetic: '包', primaryOnYomi: ['ホウ'], koreanHangul: ['포'], coreMeaningEn: 'wrap', coreMeaningKo: '쌀 포', noteEn: '100% regular ホウ (wrap, embrace, cannon, bubble, saturated).', noteKo: '包·抱·砲·泡·飽·胞 모두 예외 없이 ホウ(한국음 포)입니다.', members: ['包', '抱', '砲', '泡', '飽', '胞'] },
  { phonetic: '正', primaryOnYomi: ['セイ', 'ショウ'], koreanHangul: ['정', '성'], coreMeaningEn: 'correct / upright', coreMeaningKo: '바를 정', noteEn: 'Reliable セイ/ショウ family (politics, conquer, proof, symptom).', noteKo: '정치·정복·증명·증상 등 セイ/ショウ로 규칙적입니다.', members: ['正', '政', '征', '証', '症', '整', '定'] },
  { phonetic: '成', primaryOnYomi: ['セイ', 'ジョウ'], koreanHangul: ['성'], coreMeaningEn: 'become / accomplish', coreMeaningKo: '이룰 성', noteEn: 'Carries セイ/ジョウ across sincere, castle, flourish.', noteKo: '誠·城·盛·威(イ 예외) 등에서 성/セイ 음이 이어집니다.', members: ['成', '誠', '城', '盛', '筬'] },
  { phonetic: '可', primaryOnYomi: ['カ'], koreanHangul: ['가', '하'], coreMeaningEn: 'possible / approve', coreMeaningKo: '옳을 가', noteEn: 'Clean カ family (river, what, load, song,苛).', noteKo: '河·何·荷·歌·苛 모두 カ(가/하)로 안정적입니다.', members: ['可', '河', '何', '荷', '歌', '苛', '阿', '奇', '寄', '椅', '騎'] },
  { phonetic: '古', primaryOnYomi: ['コ'], koreanHangul: ['고'], coreMeaningEn: 'old / solid', coreMeaningKo: '옛 고', noteEn: 'Strong コ series (solid, reason, individual, lake,枯,苦).', noteKo: '固·故·個·湖·枯·苦·居(キョ) 등 대부분 コ로 읽힙니다.', members: ['古', '固', '故', '個', '湖', '枯', '苦', '胡', '姑', '居'] },
  { phonetic: '主', primaryOnYomi: ['シュ', 'チュウ'], koreanHangul: ['주'], coreMeaningEn: 'master / pillar', coreMeaningKo: '주인 주', noteEn: 'Consistent チュウ/ジュ family (pour, live, pillar, park).', noteKo: '注·住·柱·駐 모두 한국음 주 / 일본음 チュウ·ジュ 계열입니다.', members: ['主', '注', '住', '柱', '駐', '往'] },
  { phonetic: '分', primaryOnYomi: ['ブン', 'フン', 'ブ'], koreanHangul: ['분'], coreMeaningEn: 'divide / part', coreMeaningKo: '나눌 분', noteEn: 'Carries フン/ブン (powder, confusion, atmosphere, tray, poor).', noteKo: '粉·紛·雰·盆·貧(ヒン) 등 분/フン 계열을 형성합니다.', members: ['分', '粉', '紛', '雰', '盆', '貧', '頒'] },
  { phonetic: '半', primaryOnYomi: ['ハン', 'バン'], koreanHangul: ['반', '판'], coreMeaningEn: 'half / split', coreMeaningKo: '반 반', noteEn: 'Very clean ハン/バン cluster (judge, accompany, rebel, shore).', noteKo: '判·伴·畔·叛·絆 모두 ハン/バン으로 매우 규칙적입니다.', members: ['半', '判', '伴', '畔', '叛', '絆'] },
  { phonetic: '皮', primaryOnYomi: ['ヒ', 'ハ'], koreanHangul: ['피', '파'], coreMeaningEn: 'skin / peel', coreMeaningKo: '가죽 피', noteEn: 'Splits cleanly into ヒ (tired, suffer, he) and ハ (wave, break, slope).', noteKo: '疲·被·彼(ヒ)와 波·破·坡(ハ) 두 갈래로 명확히 나뉩니다.', members: ['皮', '疲', '被', '彼', '波', '破', '婆'] },
  { phonetic: '官', primaryOnYomi: ['カン'], koreanHangul: ['관'], coreMeaningEn: 'official / tube', coreMeaningKo: '벼슬 관', noteEn: '100% consistent カン (pipe, hall, coffin).', noteKo: '官·管·館·棺 모두 예외 없이 カン(관)입니다.', members: ['官', '管', '館', '棺'] },
  { phonetic: '干', primaryOnYomi: ['カン'], koreanHangul: ['간', '한'], coreMeaningEn: 'dry / shield', coreMeaningKo: '방패 간', noteEn: 'Consistent カン series (liver, sweat, publish, shore, trunk).', noteKo: '肝·汗·刊·岸·幹·軒(ケン 예외) 등 대부분 カン입니다.', members: ['干', '肝', '汗', '刊', '岸', '幹', '旱', '軒'] },
  { phonetic: '及', primaryOnYomi: ['キュウ'], koreanHangul: ['급', '흡'], coreMeaningEn: 'reach / draw in', coreMeaningKo: '미칠 급', noteEn: 'Clean キュウ series (rank, inhale, treat, hurry).', noteKo: '級·吸·扱·急 모두 キュウ로 통일됩니다.', members: ['及', '級', '吸', '扱', '急'] },
  { phonetic: '求', primaryOnYomi: ['キュウ'], koreanHangul: ['구'], coreMeaningEn: 'seek / sphere', coreMeaningKo: '구할 구', noteEn: '100% regular キュウ (ball, rescue, seek).', noteKo: '求·球·救 모두 キュウ(한국음 구)입니다.', members: ['求', '球', '救'] },
  { phonetic: '同', primaryOnYomi: ['ドウ', 'トウ'], koreanHangul: ['동', '통'], coreMeaningEn: 'same / hollow', coreMeaningKo: '같을 동', noteEn: 'Consistent ドウ/トウ family (copper, torso, cave, cylinder).', noteKo: '銅·胴·洞·筒(トウ) 등 동/통 음이 정확히 대응합니다.', members: ['同', '銅', '胴', '洞', '筒', '桐'] },
  { phonetic: '丁', primaryOnYomi: ['チョウ', 'テイ'], koreanHangul: ['정'], coreMeaningEn: 'nail / block', coreMeaningKo: '고무래 정', noteEn: 'Classic チョウ/テイ split (town, hall, top vs. stop, pavilion, polite).', noteKo: '町·庁·頂(チョウ)과 停·亭·訂(テイ) 모두 한국음 정에 대응합니다.', members: ['丁', '町', '庁', '頂', '打', '灯', '訂', '亭', '停', '貯'] },
  { phonetic: '司', primaryOnYomi: ['シ'], koreanHangul: ['사'], coreMeaningEn: 'direct / manage', coreMeaningKo: '맡을 사', noteEn: 'Pure シ family (word, peek, raise animals, shrine).', noteKo: '司·詞·伺·飼·嗣 모두 예외 없이 シ(사)입니다.', members: ['司', '詞', '伺', '飼', '嗣'] },
  { phonetic: '令', primaryOnYomi: ['レイ'], koreanHangul: ['령', '영'], coreMeaningEn: 'command / pure', coreMeaningKo: '하여금 령', noteEn: 'Strong レイ series (cold, zero, age, bell; watch 領 リョウ).', noteKo: '冷·零·齢·鈴·怜 모두 レイ이며 領(リョウ)만 주의하면 됩니다.', members: ['令', '冷', '零', '齢', '鈴', '領', '隣'] },
  { phonetic: '長', primaryOnYomi: ['チョウ'], koreanHangul: ['장'], coreMeaningEn: 'long / chief', coreMeaningKo: '긴 장', noteEn: '100% regular チョウ (stretch, notebook, swell).', noteKo: '長·張·帳·脹 모두 チョウ(장)로 일치합니다.', members: ['長', '張', '帳', '脹'] },
  { phonetic: '兆', primaryOnYomi: ['チョウ', 'トウ'], koreanHangul: ['조', '도'], coreMeaningEn: 'omen / trillion', coreMeaningKo: '조짐 조', noteEn: 'Splits into チョウ (challenge, gaze, jump) and トウ (flee, peach).', noteKo: '挑·眺·跳(チョウ)와 逃·桃(トウ)로 깔끔하게 정리됩니다.', members: ['兆', '挑', '眺', '跳', '逃', '桃'] },
  { phonetic: '直', primaryOnYomi: ['チョク', 'ジキ', 'チ'], koreanHangul: ['직', '치'], coreMeaningEn: 'straight / set', coreMeaningKo: '곧을 직', noteEn: 'Carries ショク (plant, breed) and チ (value, place).', noteKo: '植·殖(ショク)과 値·置(チ) 두 그룹으로 나뉩니다.', members: ['直', '植', '殖', '値', '置'] },
  { phonetic: '中', primaryOnYomi: ['チュウ'], koreanHangul: ['중', '충'], coreMeaningEn: 'center / inside', coreMeaningKo: '가운데 중', noteEn: 'Produces チュウ (loyal, insect,仲) and チョウ/チュウ.', noteKo: '忠·仲·沖(チュウ/オキ) 등 중/충 계열을 이룹니다.', members: ['中', '忠', '仲', '沖', '虫'] },
  { phonetic: '主', primaryOnYomi: ['シュ', 'チュウ'], koreanHangul: ['주'], coreMeaningEn: 'master', coreMeaningKo: '주인 주', noteEn: 'See 主 above.', noteKo: '주 계열.', members: [] },
  { phonetic: '非', primaryOnYomi: ['ヒ'], koreanHangul: ['비', '배'], coreMeaningEn: 'not / oppose', coreMeaningKo: '아닐 비', noteEn: 'Strong ヒ series (sad, criticize, door) plus ハイ (exclude, actor).', noteKo: '悲·批·扉·緋(ヒ)와 排·俳·輩(ハイ)로 정돈됩니다.', members: ['非', '悲', '批', '扉', '排', '俳', '輩', '罪'] },
  { phonetic: '付', primaryOnYomi: ['フ'], koreanHangul: ['부'], coreMeaningEn: 'attach / hand over', coreMeaningKo: '붙일 부', noteEn: '100% consistent フ (prefecture, attach, talisman, decay, near).', noteKo: '付·府·附·符·腐·俯 모두 예외 없이 フ(부)입니다.', members: ['付', '府', '附', '符', '腐'] },
  { phonetic: '甫', primaryOnYomi: ['ホ'], koreanHangul: ['보', '포'], coreMeaningEn: 'broad / begin', coreMeaningKo: '클 보', noteEn: 'Strong ホ series (assist, catch, pave, bay).', noteKo: '補·捕·舗·浦·哺 모두 ホ로 통일됩니다.', members: ['補', '捕', '舗', '浦', '博', '敷'] },
  { phonetic: '扁', primaryOnYomi: ['ヘン'], koreanHangul: ['편'], coreMeaningEn: 'flat / tablet', coreMeaningKo: '납작할 편', noteEn: '100% regular ヘン (edit, lean/bias, chapter, ubiquitous).', noteKo: '編·偏·篇·遍 모두 ヘン(한국음 편)으로 일치합니다.', members: ['編', '偏', '遍', '篇'] },
  { phonetic: '復', primaryOnYomi: ['フク'], koreanHangul: ['복'], coreMeaningEn: 'return / double', coreMeaningKo: '돌아올 복', noteEn: '100% regular フク (belly, multiple, cover, restore).', noteKo: '復·複·腹·覆 모두 フク(복)로 읽힙니다.', members: ['復', '複', '腹', '覆'] },
  { phonetic: '毎', primaryOnYomi: ['マイ', 'バイ', 'カイ'], koreanHangul: ['매', '해'], coreMeaningEn: 'every / lush', coreMeaningKo: '매양 매', noteEn: 'Produces バイ (plum, regret) and カイ (sea) — notice Korean 매/해 match.', noteKo: '梅(バイ)·悔(カイ)·海(カイ)·敏(ビン) 등 매/해 음 변화가 규칙적입니다.', members: ['毎', '梅', '海', '悔', '侮', '敏', '繁'] },
  { phonetic: '未', primaryOnYomi: ['ミ', 'マイ'], koreanHangul: ['미', '매'], coreMeaningEn: 'not yet', coreMeaningKo: '아닐 미', noteEn: 'Produces ミ (taste, charm) and マイ (younger sister).', noteKo: '未·味·魅(ミ)와 妹(マイ)로 깔끔하게 연결됩니다.', members: ['未', '味', '魅', '妹'] },
  { phonetic: '門', primaryOnYomi: ['モン', 'ブン'], koreanHangul: ['문', '간'], coreMeaningEn: 'gate', coreMeaningKo: '문 문', noteEn: 'Carries モン (ask, crest) and ブン/カン (hear, interval).', noteKo: '問·紋(モン), 聞(ブン), 間(カン) 등으로 이어집니다.', members: ['門', '問', '聞', '間', '閉', '開', '関', '閑', '闇', '潤'] },
  { phonetic: '由', primaryOnYomi: ['ユ', 'ユウ'], koreanHangul: ['유', '주'], coreMeaningEn: 'origin / pass through', coreMeaningKo: '말미암을 유', noteEn: 'Clean ユ/チュウ family (oil, sleeve, pull out, universe, space).', noteKo: '油·抽·宙·軸·届 등 유/주 계열 음이 이어집니다.', members: ['由', '油', '抽', '宙', '軸', '袖', '笛'] },
  { phonetic: '羊', primaryOnYomi: ['ヨウ', 'ショウ'], koreanHangul: ['양', '상'], coreMeaningEn: 'sheep / auspicious', coreMeaningKo: '양 양', noteEn: 'Strong ヨウ/ショウ family (ocean, nourish, style, detailed, omen).', noteKo: '洋·養·様(ヨウ)과 詳·祥(ショウ)로 규칙적입니다.', members: ['羊', '洋', '養', '様', '詳', '祥', '鮮', '群'] },
  { phonetic: '良', primaryOnYomi: ['リョウ', 'ロウ'], koreanHangul: ['량', '랑'], coreMeaningEn: 'good / clear', coreMeaningKo: '좋을 량', noteEn: 'Carries ロウ (bright, wave, corridor, young man) and リョウ.', noteKo: '朗·浪·廊·郎(ロウ) 모두 한국음 랑에 정확히 대응합니다.', members: ['良', '朗', '浪', '廊', '郎', '娘', '食'] },
  { phonetic: '立', primaryOnYomi: ['リツ', 'リュウ'], koreanHangul: ['립', '위'], coreMeaningEn: 'stand', coreMeaningKo: '설 립', noteEn: 'Produces リツ/リュウ (grain, pull) and イ (rank, weep).', noteKo: '粒·拉(リュウ/ラ)와 位·泣(イ/キュウ)로 분기됩니다.', members: ['立', '粒', '位', '泣', '翌', '拉'] },
  { phonetic: '令', primaryOnYomi: ['レイ'], koreanHangul: ['령'], coreMeaningEn: 'command', coreMeaningKo: '령', noteEn: 'See 令.', noteKo: '령.', members: [] },
  { phonetic: '列', primaryOnYomi: ['レツ'], koreanHangul: ['렬', '열'], coreMeaningEn: 'row / split', coreMeaningKo: '벌일 렬', noteEn: '100% regular レツ/レイ (example, fierce, tear/rip).', noteKo: '列·烈·裂(レツ)과 例(レイ) 모두 규칙적입니다.', members: ['列', '例', '烈', '裂'] },
  { phonetic: '連', primaryOnYomi: ['レン'], koreanHangul: ['련', '연'], coreMeaningEn: 'link / continuous', coreMeaningKo: '이을 련', noteEn: 'Produces レン (lotus, link).', noteKo: '連·蓮 등 レン 음을 가집니다.', members: ['連', '蓮'] },
  { phonetic: '呂', primaryOnYomi: ['リョ', 'ロ'], koreanHangul: ['려', '여'], coreMeaningEn: 'spine / pitch pipe', coreMeaningKo: '음률 려', noteEn: 'Carries リョ (partner, travel, barracks).', noteKo: '侶·旅·宮 등과 연결됩니다.', members: ['呂', '侶', '旅', '慮'] },
  { phonetic: '包', primaryOnYomi: ['ホウ'], koreanHangul: ['포'], coreMeaningEn: 'wrap', coreMeaningKo: '포', noteEn: 'See 包.', noteKo: '포.', members: [] },
  { phonetic: '各', primaryOnYomi: ['カク', 'ラク'], koreanHangul: ['각', '낙', '략'], coreMeaningEn: 'each / arrive', coreMeaningKo: '각각 각', noteEn: 'Strong カク/キャク/ラク family (rank, guest, pavilion, drop, omit, entangle).', noteKo: '格·閣·客(カク/キャク)와 落·略·絡(ラク/リャク)로 체계적입니다.', members: ['各', '格', '閣', '客', '額', '落', '略', '絡', '路', '露'] },
  { phonetic: '且', primaryOnYomi: ['ソ', 'ショ'], koreanHangul: ['조', '저'], coreMeaningEn: 'altar / layer', coreMeaningKo: '또 차', noteEn: 'Consistent ソ/ジョ family (group, ancestor, coarse, tax, obstruct, assist).', noteKo: '組·祖·粗·租·阻·狙(ソ)와 助(ジョ) 모두 일관됩니다.', members: ['且', '組', '祖', '粗', '租', '阻', '狙', '助', '査', '宜'] },
  { phonetic: '句', primaryOnYomi: ['ク', 'コウ'], koreanHangul: ['구'], coreMeaningEn: 'hook / phrase', coreMeaningKo: '글귀 구', noteEn: 'Consistent ク/コウ (arrest, detain, dog, respect).', noteKo: '拘·駒·狗·敬(ケイ) 등 구 계열을 형성합니다.', members: ['句', '拘', '駒', '狗', '苟', '敬', '警', '驚'] },
  { phonetic: '召', primaryOnYomi: ['ショウ'], koreanHangul: ['소', '조'], coreMeaningEn: 'summon', coreMeaningKo: '부를 소', noteEn: '100% consistent ショウ (invite, shine, introduce, swamp, surpass).', noteKo: '招·照·紹·沼·超·昭 모두 예외 없이 ショウ입니다.', members: ['召', '招', '照', '紹', '沼', '超', '昭'] },
  { phonetic: '尚', primaryOnYomi: ['ショウ', 'トウ'], koreanHangul: ['상', '당'], coreMeaningEn: 'esteem / high', coreMeaningKo: '오히려 상', noteEn: 'Produces ショウ (prize, compensate, palm, always) and トウ (party, hall).', noteKo: '賞·償·掌·常(ショウ)과 党·堂·当(トウ)으로 정연합니다.', members: ['尚', '賞', '償', '掌', '常', '党', '堂', '当', '裳'] },
  { phonetic: '章', primaryOnYomi: ['ショウ'], koreanHangul: ['장'], coreMeaningEn: 'chapter / emblem', coreMeaningKo: '글 장', noteEn: '100% consistent ショウ (obstacle, shine).', noteKo: '章·障·彰 모두 ショウ(장)로 일치합니다.', members: ['章', '障', '彰'] },
  { phonetic: '相', primaryOnYomi: ['ソウ', 'ショウ'], koreanHangul: ['상'], coreMeaningEn: 'mutual / inspect', coreMeaningKo: '서로 상', noteEn: 'Clean ソウ family (think, frost, box).', noteKo: '相·想·霜·箱 모두 ソウ 계열입니다.', members: ['相', '想', '霜', '箱'] },
  { phonetic: '倉', primaryOnYomi: ['ソウ'], koreanHangul: ['창'], coreMeaningEn: 'storehouse', coreMeaningKo: '곳집 창', noteEn: '100% consistent ソウ (create, deep blue, wound).', noteKo: '倉·創·蒼·槍 모두 ソウ(창)입니다.', members: ['倉', '創', '蒼', '槍'] },
  { phonetic: '曽', primaryOnYomi: ['ソウ', 'ゾウ'], koreanHangul: ['증', '승'], coreMeaningEn: 'pile / layer', coreMeaningKo: '일찍 증', noteEn: 'Clean ソウ/ゾウ family (increase, gift, hate, monk, layer).', noteKo: '増·贈·憎(ゾウ)과 僧·層(ソウ) 모두 일관됩니다.', members: ['増', '贈', '憎', '僧', '層'] },
  { phonetic: '則', primaryOnYomi: ['ソク'], koreanHangul: ['칙', '측'], coreMeaningEn: 'rule / measure', coreMeaningKo: '법칙 칙', noteEn: '100% consistent ソク (measure, side).', noteKo: '則·測·側 모두 예외 없이 ソク입니다.', members: ['則', '測', '側'] },
  { phonetic: '台', primaryOnYomi: ['タイ', 'ダイ', 'シ', 'チ'], koreanHangul: ['태', '대', '시', '치'], coreMeaningEn: 'stand / origin', coreMeaningKo: '대 대', noteEn: 'Splits into タイ (lazy, fetus, moss) and シ/チ (begin, heal).', noteKo: '怠·胎·態(タイ)와 始(シ)·治(チ)로 깔끔히 정리됩니다.', members: ['台', '怠', '胎', '態', '始', '治', '冶'] },
  { phonetic: '単', primaryOnYomi: ['タン', 'セン', 'ゼン'], koreanHangul: ['단', '선', '전'], coreMeaningEn: 'single', coreMeaningKo: '홑 단', noteEn: 'Carries タン/ダン (bullet) and セン/ゼン (battle, zen).', noteKo: '単·弾(ダン), 戦(セン), 禅(ゼン) 등으로 이어집니다.', members: ['単', '弾', '戦', '禅', '闡'] },
  { phonetic: '段', primaryOnYomi: ['ダン'], koreanHangul: ['단'], coreMeaningEn: 'step / forge', coreMeaningKo: '층계 단', noteEn: 'Consistent ダン/タン (forge).', noteKo: '段·鍛(タン/ダン) 계열입니다.', members: ['段', '鍛'] },
  { phonetic: '廷', primaryOnYomi: ['テイ'], koreanHangul: ['정'], coreMeaningEn: 'court / extend', coreMeaningKo: '조정 정', noteEn: '100% consistent テイ (garden, boat, straight, court).', noteKo: '廷·庭·艇·挺 모두 예외 없이 テイ(정)입니다.', members: ['廷', '庭', '艇', '挺'] },
  { phonetic: '弟', primaryOnYomi: ['テイ', 'ダイ'], koreanHangul: ['제'], coreMeaningEn: 'younger brother / order', coreMeaningKo: '아우 제', noteEn: 'Strong テイ/ダイ family (order/number, mansion, shave).', noteKo: '弟·第·邸·梯 모두 テイ/ダイ(제)입니다.', members: ['弟', '第', '邸', '梯'] },
  { phonetic: '唐', primaryOnYomi: ['トウ'], koreanHangul: ['당'], coreMeaningEn: 'Tang / sugar', coreMeaningKo: '당나라 당', noteEn: '100% regular トウ (sugar, pond).', noteKo: '唐·糖·塘 모두 トウ(당)입니다.', members: ['唐', '糖'] },
  { phonetic: '登', primaryOnYomi: ['トウ', 'ト'], koreanHangul: ['등'], coreMeaningEn: 'climb', coreMeaningKo: '오를 등', noteEn: 'Consistent トウ/チョウ (climb, clear/澄, lamp).', noteKo: '登·澄(チョウ)·橙(トウ) 계열입니다.', members: ['登', '澄', '燈'] },
  { phonetic: '同', primaryOnYomi: ['ドウ'], koreanHangul: ['동'], coreMeaningEn: 'same', coreMeaningKo: '동', noteEn: 'See 同.', noteKo: '동.', members: [] },
  { phonetic: '動', primaryOnYomi: ['ドウ'], koreanHangul: ['동', '중'], coreMeaningEn: 'heavy / move', coreMeaningKo: '무거울 중', noteEn: 'Built on 重 (ジュウ/チョウ/ドウ): move, work, seed, swell.', noteKo: '重 기반 성부: 動·働(ドウ), 種·腫(シュ)로 연결됩니다.', members: ['重', '動', '働', '種', '腫', '衝', '薫'] },
  { phonetic: '内', primaryOnYomi: ['ナイ', 'ノウ'], koreanHangul: ['내', '납'], coreMeaningEn: 'inside / enter', coreMeaningKo: '안 내', noteEn: 'Consistent ノウ (pay/deliver, consent).', noteKo: '内·納·訥 등 내/납 계열입니다.', members: ['内', '納'] },
  { phonetic: '任', primaryOnYomi: ['ニン'], koreanHangul: ['임'], coreMeaningEn: 'entrust', coreMeaningKo: '맡길 임', noteEn: 'Consistent ニン/チン (pregnant, wages).', noteKo: '任·妊(ニン)·賃(チン)으로 연결됩니다.', members: ['任', '妊', '賃'] },
  { phonetic: '巴', primaryOnYomi: ['ハ', 'ヒ'], koreanHangul: ['파', '비'], coreMeaningEn: 'coil / grasp', coreMeaningKo: '꼬리 파', noteEn: 'Carries ハ (grasp) and ヒ (fertilize, color).', noteKo: '把(ハ)·肥(ヒ)·色과 연결됩니다.', members: ['把', '肥', '芭'] },
  { phonetic: '馬', primaryOnYomi: ['バ', 'マ'], koreanHangul: ['마'], coreMeaningEn: 'horse', coreMeaningKo: '말 마', noteEn: 'Produces バ/マ (scold, station, ride, test).', noteKo: '馬·罵(バ)·駅(エキ)·駄(ダ) 등과 대조해 익힙니다.', members: ['馬', '罵', '駅', '駆', '駐', '験', '騒', '驚'] },
  { phonetic: '番', primaryOnYomi: ['バン', 'ハン'], koreanHangul: ['번', '반'], coreMeaningEn: 'turn / order', coreMeaningKo: '차례 번', noteEn: 'Consistent ハン/バン (sow, flip, judge, clan).', noteKo: '番·翻·藩·審(シン) 등 반/번 계열입니다.', members: ['番', '翻', '藩', '審', '播'] },
  { phonetic: '必', primaryOnYomi: ['ヒツ', 'ミツ'], koreanHangul: ['필', '밀'], coreMeaningEn: 'certain / tight', coreMeaningKo: '반드시 필', noteEn: 'Produces ヒツ/ミツ (secret, dense, honey,泌).', noteKo: '必·秘(ヒ)·密·蜜(ミツ)·泌(ヒツ)로 정연합니다.', members: ['必', '秘', '密', '蜜', '泌'] },
  { phonetic: '票', primaryOnYomi: ['ヒョウ'], koreanHangul: ['표'], coreMeaningEn: 'ticket / flutter', coreMeaningKo: '표 표', noteEn: '100% consistent ヒョウ (mark, drift, vote).', noteKo: '票·標·漂 모두 예외 없이 ヒョウ(표)입니다.', members: ['票', '標', '漂'] },
  { phonetic: '平', primaryOnYomi: ['ヘイ', 'ビョウ', 'ヒョウ'], koreanHangul: ['평'], coreMeaningEn: 'flat / even', coreMeaningKo: '평평할 평', noteEn: 'Consistent ヒョウ/ヘイ (evaluate, tsubo, call/秤).', noteKo: '平·評(ヒョウ)·坪 모두 평/ヒョウ 계열입니다.', members: ['平', '評', '坪'] },
  { phonetic: '並', primaryOnYomi: ['ヘイ'], koreanHangul: ['병', '보'], coreMeaningEn: 'line up', coreMeaningKo: '나란히 병', noteEn: 'Carries ヘイ/フ (general/universal, touch).', noteKo: '並·普(フ)·譜(フ)와 연결됩니다.', members: ['並', '普', '譜'] },
  { phonetic: '保', primaryOnYomi: ['ホ'], koreanHangul: ['보'], coreMeaningEn: 'protect', coreMeaningKo: '지킬 보', noteEn: 'Consistent ホ/ホウ (praise, treasure).', noteKo: '保·褒(ホウ)로 이어집니다.', members: ['保', '褒'] },
  { phonetic: '方', primaryOnYomi: ['ホウ', 'ボウ'], koreanHangul: ['방'], coreMeaningEn: 'direction / square', coreMeaningKo: '모 방', noteEn: 'Super-productive ホウ/ボウ series (release, visit, defend, hinder, fragrant, room, beside).', noteKo: '放·訪·防·妨·芳·房·傍 모두 한국음 방 / 일본음 ホウ·ボウ입니다.', members: ['方', '放', '訪', '防', '妨', '芳', '房', '傍', '倣', '紡'] },
  { phonetic: '毎', primaryOnYomi: ['マイ'], koreanHangul: ['매'], coreMeaningEn: 'every', coreMeaningKo: '매', noteEn: 'See 毎.', noteKo: '매.', members: [] },
  { phonetic: '曼', primaryOnYomi: ['マン'], koreanHangul: ['만'], coreMeaningEn: 'spread / long', coreMeaningKo: '길 만', noteEn: '100% consistent マン (slow, manga/free, arrogant).', noteKo: '慢·漫·蔓 모두 マン(만)으로 일치합니다.', members: ['慢', '漫', '蔓'] },
  { phonetic: '民', primaryOnYomi: ['ミン'], koreanHangul: ['민'], coreMeaningEn: 'people', coreMeaningKo: '백성 민', noteEn: 'Consistent ミン (sleep).', noteKo: '民·眠 모두 ミン(민)입니다.', members: ['民', '眠'] },
  { phonetic: '免', primaryOnYomi: ['メン', 'バン'], koreanHangul: ['면', '만'], coreMeaningEn: 'exempt / deliver', coreMeaningKo: '면할 면', noteEn: 'Carries ベン/バン (exert, evening, pull).', noteKo: '免·勉(ベン)·晩(バン)·挽(バン)으로 이어집니다.', members: ['免', '勉', '晩', '挽'] },
  { phonetic: '也', primaryOnYomi: ['ヤ', 'チ', 'タ'], koreanHangul: ['야', '지', '타'], coreMeaningEn: 'also / vessel', coreMeaningKo: '어조사 야', noteEn: 'Splits into チ (ground, pond, slack) and タ (other, carry).', noteKo: '地·池·弛(チ)와 他·施(シ)로 깔끔히 구분됩니다.', members: ['地', '池', '他', '施', '馳'] },
  { phonetic: '予', primaryOnYomi: ['ヨ'], koreanHangul: ['예', '여', '서'], coreMeaningEn: 'beforehand / give', coreMeaningKo: '미리 예', noteEn: 'Consistent ヨ/ジョ/ヤ family (entrust, order, field, relax).', noteKo: '予·預(ヨ)·序·抒(ジョ)·野(ヤ)로 이어집니다.', members: ['予', '預', '序', '野', '抒'] },
  { phonetic: '容', primaryOnYomi: ['ヨウ'], koreanHangul: ['용'], coreMeaningEn: 'contain / form', coreMeaningKo: '얼굴 용', noteEn: '100% regular ヨウ (dissolve, contain).', noteKo: '容·溶 모두 ヨウ(용)입니다.', members: ['容', '溶'] },
  { phonetic: '龍', primaryOnYomi: ['リュウ', 'ロウ'], koreanHangul: ['룡', '롱'], coreMeaningEn: 'dragon', coreMeaningKo: '용 룡', noteEn: 'Carries リュウ/ロウ (waterfall, cage, favor, attack).', noteKo: '竜·滝(ロウ)·籠(ロウ)·襲(シュウ) 등과 연결됩니다.', members: ['竜', '滝', '籠', '襲', '寵'] },
  { phonetic: '令', primaryOnYomi: ['レイ'], koreanHangul: ['령'], coreMeaningEn: 'order', coreMeaningKo: '령', noteEn: 'See 令.', noteKo: '령.', members: [] },
  { phonetic: '兼', primaryOnYomi: ['ケン'], koreanHangul: ['겸', '혐', '렴'], coreMeaningEn: 'combine', coreMeaningKo: '겸할 겸', noteEn: '100% consistent ケン/レン (humble, dislike, honest/cheap, sickle).', noteKo: '兼·謙·嫌(ケン)·廉(レン) 모두 규칙적입니다.', members: ['兼', '謙', '嫌', '廉', '鎌'] },
  { phonetic: '建', primaryOnYomi: ['ケン'], koreanHangul: ['건'], coreMeaningEn: 'build', coreMeaningKo: '세울 건', noteEn: '100% regular ケン (healthy, key).', noteKo: '建·健·鍵 모두 ケン(건)입니다.', members: ['建', '健', '鍵'] },
  { phonetic: '原', primaryOnYomi: ['ゲン'], koreanHangul: ['원'], coreMeaningEn: 'origin / plain', coreMeaningKo: '근원 원', noteEn: '100% regular ゲン/ガン (source, wish).', noteKo: '原·源(ゲン)·願(ガン) 모두 한국음 원에 대응합니다.', members: ['原', '源', '願'] },
  { phonetic: '玄', primaryOnYomi: ['ゲン', 'ケン'], koreanHangul: ['현'], coreMeaningEn: 'deep / dark', coreMeaningKo: '검을 현', noteEn: 'Consistent ゲン/ケン (bowstring, cliff/street, dizzy).', noteKo: '玄·弦·舷·県(ケン)·懸(ケン) 계열입니다.', members: ['玄', '弦', '舷', '畜', '蓄'] },
  { phonetic: '光', primaryOnYomi: ['コウ'], koreanHangul: ['광', '황'], coreMeaningEn: 'light', coreMeaningKo: '빛 광', noteEn: 'Produces コウ (bright, luster, wide).', noteKo: '光·晃·幌 등으로 이어집니다.', members: ['光', '晃', '輝'] },
  { phonetic: '皇', primaryOnYomi: ['コウ', 'オウ'], koreanHangul: ['황'], coreMeaningEn: 'emperor', coreMeaningKo: '임금 황', noteEn: 'Consistent コウ (brilliant, flustered).', noteKo: '皇·煌·惶 모두 コウ(황)입니다.', members: ['皇', '煌'] },
  { phonetic: '高', primaryOnYomi: ['コウ'], koreanHangul: ['고', '호'], coreMeaningEn: 'tall / high', coreMeaningKo: '높을 고', noteEn: '100% consistent コウ (draft, strike, sleek, fat).', noteKo: '高·稿·敲·豪(ゴウ)·膏 모두 コウ/ゴウ 계열입니다.', members: ['高', '稿', '豪', '膏'] },
  { phonetic: '合', primaryOnYomi: ['ゴウ', 'トウ'], koreanHangul: ['합', '답', '탑'], coreMeaningEn: 'join / fit', coreMeaningKo: '합할 합', noteEn: 'Splits into ゴウ (join,恰) and トウ (answer, tower, board).', noteKo: '合(ゴウ)와 答·塔·搭(トウ)로 깔끔하게 연결됩니다.', members: ['合', '答', '塔', '搭', '給', '拾', '恰'] },
  { phonetic: '采', primaryOnYomi: ['サイ'], koreanHangul: ['채'], coreMeaningEn: 'pluck / color', coreMeaningKo: '캘 채', noteEn: '100% regular サイ (pick, vegetable, color).', noteKo: '採·菜·彩 모두 예외 없이 サイ(채)입니다.', members: ['采', '採', '菜', '彩'] },
  { phonetic: '妻', primaryOnYomi: ['サイ', 'セイ'], koreanHangul: ['처', '서'], coreMeaningEn: 'wife / dwell', coreMeaningKo: '아내 처', noteEn: 'Produces サイ/セイ (wife, dwell, desolate).', noteKo: '妻(サイ)·凄·棲(セイ) 계열입니다.', members: ['妻', '凄', '棲'] },
  { phonetic: '祭', primaryOnYomi: ['サイ', 'サツ'], koreanHangul: ['제', '찰'], coreMeaningEn: 'ritual / offer', coreMeaningKo: '제사 제', noteEn: 'Produces サイ (border/occasion) and サツ (inspect, rub).', noteKo: '祭·際(サイ)와 察·擦(サツ)로 정리됩니다.', members: ['祭', '際', '察', '擦'] },
  { phonetic: '斬', primaryOnYomi: ['ザン'], koreanHangul: ['참', '잠'], coreMeaningEn: 'cut / slice', coreMeaningKo: '벨 참', noteEn: '100% consistent ザン (temporary, gradually, shameful).', noteKo: '斬·暫·漸·慚 모두 ザン으로 규칙적입니다.', members: ['斬', '暫', '漸'] },
  { phonetic: '氏', primaryOnYomi: ['シ', 'テイ'], koreanHangul: ['씨', '지', '저'], coreMeaningEn: 'clan / root', coreMeaningKo: '성씨 씨', noteEn: 'Splits into シ (paper, clan) and テイ (low, bottom, resist, arrive).', noteKo: '氏·紙(シ)와 低·底·抵·邸(テイ) 두 갈래로 명확합니다.', members: ['氏', '紙', '低', '底', '抵'] },
  { phonetic: '寺', primaryOnYomi: ['ジ'], koreanHangul: ['사'], coreMeaningEn: 'temple', coreMeaningKo: '사', noteEn: 'See 寺.', noteKo: '사.', members: [] },
  { phonetic: '次', primaryOnYomi: ['ジ', 'シ'], koreanHangul: ['차', '자'], coreMeaningEn: 'next / sequence', coreMeaningKo: '버금 차', noteEn: 'Consistent シ/ジ family (resource, posture, consult, envy).', noteKo: '次(ジ)·資·姿·諮(シ) 모두 규칙적입니다.', members: ['次', '資', '姿', '諮', '羨'] },
  { phonetic: '者', primaryOnYomi: ['シャ', 'ショ', 'チョ'], koreanHangul: ['자', '서', '저', '도'], coreMeaningEn: 'person / gather', coreMeaningKo: '놈 자', noteEn: 'High-yield series: 署·暑·緒(ショ), 著·貯(チョ), 煮(シャ), 都·賭(ト).', noteKo: '署·暑·緒(ショ), 著·貯(チョ), 都·賭(ト) 등 필수 한자가 모여 있습니다.', members: ['者', '署', '暑', '緒', '著', '貯', '煮', '都', '賭', '諸'] },
  { phonetic: '周', primaryOnYomi: ['シュウ', 'チョウ'], koreanHangul: ['주', '조'], coreMeaningEn: 'around / cycle', coreMeaningKo: '두루 주', noteEn: 'Clean シュウ/チョウ family (week, investigate, carve, dense).', noteKo: '周·週(シュウ)와 調·彫(チョウ)로 뚜렷하게 연결됩니다.', members: ['周', '週', '調', '彫', '稠'] },
  { phonetic: '主', primaryOnYomi: ['シュ'], koreanHangul: ['주'], coreMeaningEn: 'master', coreMeaningKo: '주', noteEn: 'See 主.', noteKo: '주.', members: [] },
  { phonetic: '朱', primaryOnYomi: ['シュ'], koreanHangul: ['주'], coreMeaningEn: 'vermilion', coreMeaningKo: '붉을 주', noteEn: 'Consistent シュ (pearl, stock/stump, special).', noteKo: '朱·珠·株·殊 모두 シュ(주)로 통일됩니다.', members: ['朱', '珠', '株', '殊'] },
  { phonetic: '寿', primaryOnYomi: ['ジュ', 'チュウ'], koreanHangul: ['수', '주'], coreMeaningEn: 'longevity', coreMeaningKo: '목숨 수', noteEn: 'Carries チュウ (cast metal, pray).', noteKo: '寿·鋳(チュウ)·祷(トウ) 계열입니다.', members: ['寿', '鋳', '涛'] },
  { phonetic: '俊', primaryOnYomi: ['シュン'], koreanHangul: ['준'], coreMeaningEn: 'swift / excel', coreMeaningKo: '준걸 준', noteEn: 'Built on 夋: steep, swift, finish, acid/sour.', noteKo: '俊·峻·駿·竣(シュン)과 酸(サン)으로 이어집니다.', members: ['俊', '峻', '駿', '酸', '唆'] },
  { phonetic: '召', primaryOnYomi: ['ショウ'], koreanHangul: ['소'], coreMeaningEn: 'call', coreMeaningKo: '소', noteEn: 'See 召.', noteKo: '소.', members: [] },
  { phonetic: '少', primaryOnYomi: ['ショウ', 'ビョウ'], koreanHangul: ['소', '초', '묘'], coreMeaningEn: 'few / fine', coreMeaningKo: '적을 소', noteEn: 'Consistent ショウ/ビョウ (copy, province, second, mysterious, stir-fry).', noteKo: '少·抄·省(ショウ)·秒·妙(ビョウ/ミョウ)로 연결됩니다.', members: ['少', '抄', '省', '秒', '妙', '砂', '劣'] },
  { phonetic: '焦', primaryOnYomi: ['ショウ'], koreanHangul: ['초'], coreMeaningEn: 'scorch / focus', coreMeaningKo: '탈 초', noteEn: 'Consistent ショウ (scorch, reef).', noteKo: '焦·礁 모두 ショウ(초)입니다.', members: ['焦', '礁'] },
  { phonetic: '申', primaryOnYomi: ['シン'], koreanHangul: ['신'], coreMeaningEn: 'extend / report', coreMeaningKo: '펼 신', noteEn: '100% consistent シン (stretch, gentleman, god, lightning).', noteKo: '申·伸·紳·神(シン)과 電(デン)으로 이어집니다.', members: ['申', '伸', '紳', '神', '電'] },
  { phonetic: '真', primaryOnYomi: ['シン', 'テン', 'チン'], koreanHangul: ['진', '전'], coreMeaningEn: 'true / fill', coreMeaningKo: '참 진', noteEn: 'Produces シン (cautious) and チン/テン (calm, fill).', noteKo: '真·慎(シン)·鎮(チン)·填(テン) 계열입니다.', members: ['真', '慎', '鎮', '填', '顛'] },
  { phonetic: '刃', primaryOnYomi: ['ジン', 'ニン'], koreanHangul: ['인'], coreMeaningEn: 'blade', coreMeaningKo: '칼날 인', noteEn: 'Consistent ニン (endure, recognize).', noteKo: '刃·忍·認 모두 ニン/ジン(인)입니다.', members: ['刃', '忍', '認'] },
  { phonetic: '寸', primaryOnYomi: ['スン', 'ソン', 'トウ'], koreanHangul: ['촌', '부'], coreMeaningEn: 'hand / inch', coreMeaningKo: '마디 촌', noteEn: 'Produces ソン (village) and トウ/フ (attack, attach).', noteKo: '寸·村(ソン)·討(トウ)·付(フ)로 이어집니다.', members: ['寸', '村', '討', '守', '対', '耐'] },
  { phonetic: '昔', primaryOnYomi: ['セキ', 'シャク'], koreanHangul: ['석', '차', '조'], coreMeaningEn: 'past / layer', coreMeaningKo: '옛 석', noteEn: 'Consistent シャク/セキ/ソ (borrow, regret, measure/handle, vinegar, mistake).', noteKo: '昔·借·惜(シャク/セキ)·錯·措·酢(サク/ソ)로 연결됩니다.', members: ['昔', '借', '惜', '錯', '措', '酢', '籍'] },
  { phonetic: '責', primaryOnYomi: ['セキ'], koreanHangul: ['책', '적', '채'], coreMeaningEn: 'blame / demand', coreMeaningKo: '꾸짖을 책', noteEn: '100% consistent セキ/サイ (pile, achievement, debt, soak).', noteKo: '責·積·績(セキ)·債(サイ)·漬(シ) 모두 깔끔합니다.', members: ['責', '積', '績', '債', '漬'] },
  { phonetic: '浅', primaryOnYomi: ['セン', 'ザン'], koreanHangul: ['천', '잔'], coreMeaningEn: 'shallow / small', coreMeaningKo: '얕을 천', noteEn: 'Built on 戋: shallow, remain, coin, cheap, step/practice.', noteKo: '浅·銭·賤·践(セン)과 残(ザン) 모두 같은 성부입니다.', members: ['浅', '残', '銭', '践', '桟', '賤'] },
  { phonetic: '宣', primaryOnYomi: ['セン'], koreanHangul: ['선', '환'], coreMeaningEn: 'proclaim / circle', coreMeaningKo: '베풀 선', noteEn: 'Built on 亘: proclaim, hedge, noisy.', noteKo: '宣·垣·喧 등과 연결됩니다.', members: ['宣', '喧', '垣'] },
  { phonetic: '専', primaryOnYomi: ['セン', 'デン', 'テン'], koreanHangul: ['전', '박'], coreMeaningEn: 'exclusive / spin', coreMeaningKo: '오로지 전', noteEn: 'Major series: 専(セン), 伝(デン), 転(テン), 団(ダン), 博·縛(ハク/バク).', noteKo: '専·伝·転·団(전/단)과 博·縛(박)으로 나뉩니다.', members: ['専', '伝', '転', '団', '博', '縛', '簿'] },
  { phonetic: '泉', primaryOnYomi: ['セン'], koreanHangul: ['천', '선'], coreMeaningEn: 'spring / line', coreMeaningKo: '샘 천', noteEn: 'Consistent セン (spring, line, gland).', noteKo: '泉·線·腺 모두 セン으로 일치합니다.', members: ['泉', '線', '腺'] },
  { phonetic: '兆', primaryOnYomi: ['チョウ'], koreanHangul: ['조'], coreMeaningEn: 'omen', coreMeaningKo: '조', noteEn: 'See 兆.', noteKo: '조.', members: [] },
  { phonetic: '莫', primaryOnYomi: ['バク', 'ボ', 'マク'], koreanHangul: ['막', '모'], coreMeaningEn: 'sunset / none', coreMeaningKo: '없을 막', noteEn: 'Huge reliable series: 幕·膜·漠(マク/バク) and 暮·墓·募·慕·模(ボ/モ).', noteKo: '幕·膜·漠(막)과 暮·墓·募·慕·模(모)가 한국어 한자음과 100% 맞물립니다.', members: ['幕', '膜', '漠', '暮', '墓', '募', '慕', '模'] },
  { phonetic: '夆', primaryOnYomi: ['ホウ'], koreanHangul: ['봉'], coreMeaningEn: 'meet / peak', coreMeaningKo: '만날 봉', noteEn: '100% consistent ホウ (peak, bee, sew, meet).', noteKo: '峰·蜂·縫·逢 모두 ホウ(한국음 봉)입니다.', members: ['峰', '蜂', '縫', '逢'] },
  { phonetic: '発', primaryOnYomi: ['ハツ', 'ハイ'], koreanHangul: ['발', '폐'], coreMeaningEn: 'emit / discard', coreMeaningKo: '필 발', noteEn: 'Pairs 発(ハツ) with 廃(ハイ).', noteKo: '発(ハツ)·廃(ハイ) 계열입니다.', members: ['発', '廃'] },
  { phonetic: '扁', primaryOnYomi: ['ヘン'], koreanHangul: ['편'], coreMeaningEn: 'flat', coreMeaningKo: '편', noteEn: 'See 扁.', noteKo: '편.', members: [] },
  { phonetic: '義', primaryOnYomi: ['ギ'], koreanHangul: ['의'], coreMeaningEn: 'righteousness', coreMeaningKo: '옳을 의', noteEn: '100% regular ギ (discuss, ceremony, sacrifice, ant).', noteKo: '義·議·儀·犠 모두 예외 없이 ギ(의)입니다.', members: ['義', '議', '儀', '犠'] },
  { phonetic: '幾', primaryOnYomi: ['キ'], koreanHangul: ['기'], coreMeaningEn: 'how many / loom', coreMeaningKo: '몇 기', noteEn: '100% regular キ (machine, hunger, shore).', noteKo: '幾·機·飢·磯 모두 キ(기)로 일치합니다.', members: ['幾', '機', '飢', '磯'] },
  { phonetic: '己', primaryOnYomi: ['キ', 'コ'], koreanHangul: ['기'], coreMeaningEn: 'self', coreMeaningKo: '몸 기', noteEn: 'Strong キ family (record, era, rise, avoid, reform).', noteKo: '記·紀·起·忌 모두 キ(기)로 일치합니다.', members: ['己', '記', '紀', '起', '忌', '改', '配'] },
  { phonetic: '奇', primaryOnYomi: ['キ'], koreanHangul: ['기'], coreMeaningEn: 'strange / lean', coreMeaningKo: '기이할 기', noteEn: '100% regular キ (approach, ride, chair, cliff).', noteKo: '奇·寄·騎·椅·崎 모두 キ(기)입니다.', members: ['奇', '寄', '騎', '椅', '崎'] },
  { phonetic: '共', primaryOnYomi: ['キョウ', 'コウ'], koreanHangul: ['공', '홍'], coreMeaningEn: 'together', coreMeaningKo: '함께 공', noteEn: 'Consistent キョウ/コウ (offer, flood, bow, alley).', noteKo: '共·供(キョウ)·洪·恭·巷(コウ) 모두 공/홍 계열입니다.', members: ['共', '供', '洪', '恭', '巷', '異', '翼'] },
  { phonetic: '京', primaryOnYomi: ['キョウ', 'ケイ'], koreanHangul: ['경', '량'], coreMeaningEn: 'capital / tower', coreMeaningKo: '서울 경', noteEn: 'Consistent ケイ/キョウ (scene, whale, surprise) and リョウ (cool, forgive).', noteKo: '京·景·鯨(ケイ/キョウ)과 涼·諒(リョウ)로 이어집니다.', members: ['京', '景', '鯨', '驚', '涼', '諒', '影'] },
  { phonetic: '圭', primaryOnYomi: ['ケイ', 'ガイ', 'カイ'], koreanHangul: ['규', '가', '계'], coreMeaningEn: 'jade tablet', coreMeaningKo: '홀 규', noteEn: 'Produces ケイ/ガイ/カイ (street, hang, cliff, frog, shoe).', noteKo: '街·崖(ガイ)·掛(カイ)·桂(ケイ)·鮭 계열입니다.', members: ['街', '崖', '掛', '桂', '封', '佳'] },
  { phonetic: '兼', primaryOnYomi: ['ケン'], koreanHangul: ['겸'], coreMeaningEn: 'combine', coreMeaningKo: '겸', noteEn: 'See 兼.', noteKo: '겸.', members: [] },
  { phonetic: '胡', primaryOnYomi: ['コ'], koreanHangul: ['호'], coreMeaningEn: 'beard / distant', coreMeaningKo: '오랑캐 호', noteEn: 'Consistent コ (lake, paste).', noteKo: '湖·糊 모두 コ(호)입니다.', members: ['湖', '糊'] },
  { phonetic: '吾', primaryOnYomi: ['ゴ'], koreanHangul: ['오'], coreMeaningEn: 'I / speak', coreMeaningKo: '나 오', noteEn: '100% regular ゴ (language, realize, entertain).', noteKo: '語·悟·娯 모두 예외 없이 ゴ(어/오)입니다.', members: ['語', '悟', '娯'] },
  { phonetic: '孝', primaryOnYomi: ['コウ'], koreanHangul: ['효', '교'], coreMeaningEn: 'filial piety', coreMeaningKo: '효도 효', noteEn: 'Consistent コウ/キョウ (teach, ferment).', noteKo: '孝·酵(コウ)·教(キョウ)로 이어집니다.', members: ['孝', '酵', '教'] },
  { phonetic: '皇', primaryOnYomi: ['コウ'], koreanHangul: ['황'], coreMeaningEn: 'emperor', coreMeaningKo: '황', noteEn: 'See 皇.', noteKo: '황.', members: [] },
  { phonetic: '監', primaryOnYomi: ['カン', 'ラン'], koreanHangul: ['감', '람'], coreMeaningEn: 'oversee / look down', coreMeaningKo: '볼 감', noteEn: 'Consistent カン/ラン (ship, inspect, indigo, basket).', noteKo: '監·艦·鑑(カン)·覧·藍(ラン) 모두 깔끔합니다.', members: ['監', '艦', '鑑', '覧', '藍'] },
  { phonetic: '軍', primaryOnYomi: ['グン', 'ウン', 'キ'], koreanHangul: ['군', '운', '휘'], coreMeaningEn: 'army / circle', coreMeaningKo: '군사 군', noteEn: 'Produces ウン (carry, dizzy) and キ (shine, brandish).', noteKo: '軍(グン)·運(ウン)·揮·輝(キ)로 연결됩니다.', members: ['軍', '運', '揮', '輝'] },
  { phonetic: '喿', primaryOnYomi: ['ソウ'], koreanHangul: ['조'], coreMeaningEn: 'chirp / dry', coreMeaningKo: '지저귈 조', noteEn: '100% consistent ソウ (operate, dry, noisy, algae).', noteKo: '操·燥·騒·藻 모두 예외 없이 ソウ(조)입니다.', members: ['操', '燥', '騒', '藻'] },
  { phonetic: '登', primaryOnYomi: ['トウ'], koreanHangul: ['등'], coreMeaningEn: 'climb', coreMeaningKo: '등', noteEn: 'See 登.', noteKo: '등.', members: [] },
  { phonetic: '辟', primaryOnYomi: ['ヘキ', 'ヒ'], koreanHangul: ['벽', '피'], coreMeaningEn: 'rule / cleave', coreMeaningKo: '임금 벽', noteEn: 'Consistent ヘキ/ヒ (wall, habit, avoid).', noteKo: '壁·癖(ヘキ)·避(ヒ) 모두 규칙적입니다.', members: ['壁', '癖', '避'] },
  { phonetic: '叚', primaryOnYomi: ['カ'], koreanHangul: ['가', '하'], coreMeaningEn: 'borrow / leisure', coreMeaningKo: '빌릴 가', noteEn: '100% consistent カ (temporary, leisure, glow).', noteKo: '仮·暇·霞 모두 カ(가/하)로 일치합니다.', members: ['仮', '暇', '霞'] },
  { phonetic: '夬', primaryOnYomi: ['カイ', 'ケツ'], koreanHangul: ['쾌', '결'], coreMeaningEn: 'part / decide', coreMeaningKo: '터놓을 쾌', noteEn: 'Clean ケツ/カイ split (decide, lack vs. pleasant, swift).', noteKo: '決·欠(ケツ)과 快(カイ)로 깔끔히 정리됩니다.', members: ['決', '快', '抉'] },
  { phonetic: '隹', primaryOnYomi: ['スイ', 'タイ', 'イ'], koreanHangul: ['추', '유', '준'], coreMeaningEn: 'short-tailed bird', coreMeaningKo: '새 추', noteEn: 'High-yield series: 推·錐(スイ), 誰·唯·維(イ), 堆(タイ), 準(ジュン).', noteKo: '推(スイ)·維·唯(イ)·雑·難 등 새 추 성부 계열입니다.', members: ['推', '誰', '唯', '維', '堆', '準', '集', '進', '雑', '難', '雇', '確'] },
  { phonetic: '僉', primaryOnYomi: ['ケン'], koreanHangul: ['검', '험'], coreMeaningEn: 'all / verify', coreMeaningKo: '다 첨', noteEn: '100% regular ケン (examine, test, danger, sword, frugal).', noteKo: '検·験·険·剣·倹 모두 예외 없이 ケン(검/험)입니다.', members: ['検', '験', '険', '剣', '倹'] },
  { phonetic: '逢', primaryOnYomi: ['ホウ'], koreanHangul: ['봉'], coreMeaningEn: 'meet', coreMeaningKo: '봉', noteEn: 'See 夆.', noteKo: '봉.', members: [] },
].filter((s) => s.members.length >= 2);

// Deduplicate by phonetic key
export const CLEAN_KEISEI_SERIES: KeiseiSeriesSpec[] = Array.from(
  new Map(KEISEI_PHONETIC_SERIES.map((s) => [s.phonetic, s])).values()
);

function normalizeKatakanaOn(reading: string): string {
  return reading.replace(/[-・.\s]/g, '').trim();
}

function matchesSeriesOnYomi(kanji: KanjiEntry, series: KeiseiSeriesSpec): string | undefined {
  const primaries = series.primaryOnYomi.map(normalizeKatakanaOn);
  for (const on of kanji.onYomi) {
    const clean = normalizeKatakanaOn(on);
    if (primaries.includes(clean)) return on;
  }
  return undefined;
}

/**
 * Resolves a Keisei (phono-semantic) breakdown for any Jōyō kanji.
 * Returns null if the kanji is a pictograph/ideograph not belonging to a curated phonetic series.
 */
export function getKeiseiBreakdown(
  kanji: KanjiEntry,
  kanjiByLiteral: Map<string, KanjiEntry>
): KeiseiBreakdown | null {
  const series = CLEAN_KEISEI_SERIES.find(
    (s) => s.members.includes(kanji.literal) || (s.phonetic !== kanji.literal && kanji.components.includes(s.phonetic))
  );
  if (!series) return null;

  const memberLiterals = new Set<string>(series.members);
  memberLiterals.add(kanji.literal);
  if (kanjiByLiteral.has(series.phonetic)) {
    memberLiterals.add(series.phonetic);
  }

  const regularSiblings: KeiseiSiblingEntry[] = [];
  const exceptionSiblings: KeiseiSiblingEntry[] = [];

  for (const lit of memberLiterals) {
    const k = kanjiByLiteral.get(lit);
    if (!k) continue;
    const matchedOn = matchesSeriesOnYomi(k, series);
    const entry: KeiseiSiblingEntry = {
      kanji: k,
      regular: Boolean(matchedOn),
      matchedOnYomi: matchedOn,
    };
    if (entry.regular) regularSiblings.push(entry);
    else exceptionSiblings.push(entry);
  }

  const matchedSelf = matchesSeriesOnYomi(kanji, series);
  const semanticComponents = kanji.components.filter((c) => c !== series.phonetic && c !== kanji.literal);

  return {
    series,
    targetKanji: kanji,
    isRegular: Boolean(matchedSelf),
    matchedOnYomi: matchedSelf,
    semanticComponents,
    regularSiblings,
    exceptionSiblings,
  };
}

/**
 * Returns all Keisei phonetic series hydrated against the loaded 2,136 Jōyō kanji list,
 * sorted by number of Jōyō members descending.
 */
export function getAllKeiseiSeriesHydrated(kanjiByLiteral: Map<string, KanjiEntry>) {
  return CLEAN_KEISEI_SERIES.map((series) => {
    const siblings: KeiseiSiblingEntry[] = [];
    for (const lit of series.members) {
      const k = kanjiByLiteral.get(lit);
      if (!k) continue;
      const matched = matchesSeriesOnYomi(k, series);
      siblings.push({ kanji: k, regular: Boolean(matched), matchedOnYomi: matched });
    }
    const regularCount = siblings.filter((s) => s.regular).length;
    return {
      series,
      siblings,
      regularCount,
      regularityPct: siblings.length > 0 ? Math.round((regularCount / siblings.length) * 100) : 0,
    };
  })
    .filter((item) => item.siblings.length >= 2)
    .sort((a, b) => b.siblings.length - a.siblings.length);
}

// ---------------------------------------------------------------------------
// Visual Twin ("Doppelgänger") Kanji Contrast Lab
// ---------------------------------------------------------------------------

export const VISUAL_TWIN_CLUSTERS: VisualTwinCluster[] = [
  {
    id: 'twin:teru-series',
    titleEn: 'Wait · Hold · Special · Time',
    titleKo: '기다리다 · 가지다 · 특별 · 시간 (寺 계열)',
    kanji: ['待', '持', '特', '時'],
    focusTipEn: 'All share 寺 on the right. Lock onto the left radical: 彳 step (wait), 扌 hand (hold), 牛 cow (special), 日 sun (time).',
    focusTipKo: '오른쪽 寺가 모두 같습니다. 왼쪽 부수로 구분하세요: 彳 발걸음(기다리다), 扌 손(가지다), 牛 소(특별), 日 해(시간).',
  },
  {
    id: 'twin:mi-matsu',
    titleEn: 'Not Yet · Tip/End · Vermilion · Come',
    titleKo: '아직(未) · 끝(末) · 붉다(朱) · 오다(来)',
    kanji: ['未', '末', '朱', '来'],
    focusTipEn: 'Compare the two horizontal strokes: 未 has a SHORTER top bar (not yet grown); 末 has a LONGER top bar (widest at the end).',
    focusTipKo: '두 가로획 길이를 비교하세요: 未는 윗획이 짧고(아직 덜 자람), 末은 윗획이 깁니다(끝까지 자람).',
  },
  {
    id: 'twin:hito-iru',
    titleEn: 'Person · Enter · Eight',
    titleKo: '사람(人) · 들다(入) · 여덟(八)',
    kanji: ['人', '入', '八'],
    focusTipEn: 'In 人 the left stroke leans over the right; in 入 the right stroke rises higher and leans left; 八 stays open at the top.',
    focusTipKo: '人은 왼쪽 획이 위에서 뻗고, 入은 오른쪽 획이 위에서 꺾여 들어오며, 八은 위가 열려 있습니다.',
  },
  {
    id: 'twin:migi-ishi',
    titleEn: 'Right · Stone · Left · Exist',
    titleKo: '오른쪽(右) · 돌(石) · 왼쪽(左) · 있다(在)',
    kanji: ['右', '石', '左', '在'],
    focusTipEn: 'In 右 the diagonal cuts through the horizontal bar (stroke 1 is ノ); in 石 the horizontal bar sits cleanly on top of the cliff.',
    focusTipKo: '右는 삐침(ノ)이 가로획을 뚫고 내려오지만, 石은 가로획 아래에 삐침이 붙습니다.',
  },
  {
    id: 'twin:tsuchi-samurai',
    titleEn: 'Earth · Samurai/Scholar · Exit',
    titleKo: '흙(土) · 선비(士) · 나가다(出)',
    kanji: ['土', '士', '工'],
    focusTipEn: '土 (earth) has a WIDE base like solid ground; 士 (scholar/samurai) has wide shoulders on top.',
    focusTipKo: '土(흙)는 바닥 획이 길어 땅처럼 넓고, 士(선비)는 윗획이 어깨처럼 넓습니다.',
  },
  {
    id: 'twin:dai-futo-inu',
    titleEn: 'Big · Thick · Dog · Heaven · Husband',
    titleKo: '크다(大) · 굵다(太) · 개(犬) · 하늘(天) · 남편(夫)',
    kanji: ['大', '太', '犬', '天', '夫'],
    focusTipEn: 'Track the single extra dot or bar: 太 dot below, 犬 dot at upper-right, 天 bar on top, 夫 vertical pierces the top bar.',
    focusTipKo: '추가된 점·획 위치로 구분하세요: 太 아래 점, 犬 오른쪽 위 점, 天 윗가로획, 夫 세로획이 뚫고 올라감.',
  },
  {
    id: 'twin:tori-karasu-shima',
    titleEn: 'Bird · Island · Cry/Chirp',
    titleKo: '새(鳥) · 섬(島) · 울다(鳴)',
    kanji: ['鳥', '島', '鳴'],
    focusTipEn: '鳥 rests on four dots (灬 legs); 島 replaces the legs with 山 (a bird perched on a mountain = island).',
    focusTipKo: '鳥는 아래 네 점(灬), 島는 아래가 山(새가 쉬는 산 = 섬), 鳴은 왼쪽에 口(입)가 붙습니다.',
  },
  {
    id: 'twin:mon-family',
    titleEn: 'Ask · Interval · Hear · Open · Close',
    titleKo: '묻다(問) · 사이(間) · 듣다(聞) · 열다(開) · 닫다(閉)',
    kanji: ['問', '間', '聞', '開', '閉'],
    focusTipEn: 'Focus inside the gate 門: 口 mouth (ask), 日 sun peeking through (interval), 耳 ear at the gate (hear).',
    focusTipKo: '門 안쪽 요소에 집중하세요: 口 입(묻다), 日 해(사이), 耳 귀(듣다), 才(닫다).',
  },
  {
    id: 'twin:sei-family',
    titleEn: 'Clear Sky · Pure Water · Spirit · Request · Quiet',
    titleKo: '맑다(晴) · 깨끗(清) · 정밀(精) · 청하다(請) · 고요(静)',
    kanji: ['晴', '清', '精', '請', '静'],
    focusTipEn: 'Same phonetic 青 (セイ). Distinguish the left semantic clue: 日 sun, 氵 water, 米 rice, 言 words, 争 quiet settle.',
    focusTipKo: '모두 성부 青(セイ)을 공유합니다. 왼쪽 의미부(日 해·氵 물·米 쌀·言 말)로 뜻을 구분하세요.',
  },
  {
    id: 'twin:en-midori',
    titleEn: 'Edge/Fate · Green · Record · Continuity',
    titleKo: '인연(縁) · 초록(緑) · 기록(録) · 잇다(続)',
    kanji: ['縁', '緑', '録', '続'],
    focusTipEn: 'Compare 縁 (snout 彑 + pig 豕 on right) vs 緑 (彑 + water 氺 = green dye) vs 録 (metal 金 on left = engrave record).',
    focusTipKo: '縁(실+돼지 豕) vs 緑(실+물 氺 = 초록 물감) vs 録(쇠 金 = 새겨 기록하다)를 대조하세요.',
  },
  {
    id: 'twin:bi-chou',
    titleEn: 'Slight · Sign/Collect · Thorough',
    titleKo: '미세(微) · 징조(徴) · 철저(徹)',
    kanji: ['微', '徴', '徹'],
    focusTipEn: 'All three frame the center with 彳 + 攵. Look at the bottom middle: 几 (微 subtle), 王 (徴 imperial summons), 月 (徹 pierce through).',
    focusTipKo: '양쪽 彳와 攵가 같습니다. 가운데 아래로 구분하세요: 几(微 미세), 王(徴 징수·징조), 月(徹 철저).',
  },
  {
    id: 'twin:kashi-ka-chin',
    titleEn: 'Lend · Goods/Currency · Wages · Resources',
    titleKo: '빌려주다(貸) · 화폐(貨) · 임금(賃) · 자산(資)',
    kanji: ['貸', '貨', '賃', '資'],
    focusTipEn: 'All sit on 貝 (shell/money). Read the top component: 代 substitute (lend), 化 change (currency), 任 entrust (wages), 次 next (resources).',
    focusTipKo: '모두 아래가 貝(재물)입니다. 윗부분으로 구분하세요: 代(빌려주다), 化(화폐), 任(임금), 次(자원).',
  },
  {
    id: 'twin:haku-ji-hyaku',
    titleEn: 'White · Self · Hundred · Eye',
    titleKo: '희다(白) · 스스로(自) · 백(百) · 눈(目)',
    kanji: ['白', '自', '百', '目'],
    focusTipEn: 'Count the inner horizontal bars: 白 has 1 bar + top flick; 自 has 2 bars + top flick (nose); 百 adds a ceiling bar above 白.',
    focusTipKo: '안쪽 가로획 개수를 세세요: 白(1줄+꼭지), 自(2줄+꼭지), 百(白 위 가로획), 目(꼭지 없이 2줄).',
  },
  {
    id: 'twin:ushi-uma-han',
    titleEn: 'Cow · Noon · Year · Half',
    titleKo: '소(牛) · 낮(午) · 해(年) · 반(半)',
    kanji: ['牛', '午', '年', '半'],
    focusTipEn: 'In 牛 the vertical stroke pokes ABOVE the top bar (horns); in 午 the top stays flat with no poke-through.',
    focusTipKo: '牛(소)는 세로획이 윗가로획을 뚫고 올라가고(뿔), 午(낮)는 위를 뚫지 않습니다.',
  },
  {
    id: 'twin:kyou-sakai-kiso',
    titleEn: 'Mirror · Border · Compete · Hundred Million',
    titleKo: '거울(鏡) · 경계(境) · 겨루다(競) · 억(億)',
    kanji: ['鏡', '境', '競', '億'],
    focusTipEn: 'Look at the left radical before 竟/意: 金 metal (mirror), 土 earth (border), doubled 兄 (compete), 亻+意 (100 million).',
    focusTipKo: '왼쪽 부수로 구분하세요: 金 쇠(거울), 土 땅(경계), 兄 나란히(겨루다), 亻+意(억).',
  },
  {
    id: 'twin:bai-uri-yomu',
    titleEn: 'Buy · Sell · Read · Continue',
    titleKo: '사다(買) · 팔다(売) · 읽다(読) · 잇다(続)',
    kanji: ['買', '売', '読', '続'],
    focusTipEn: '買 has net 罒 + shell 貝 (catch & buy); 売 has 士 + 儿 (go out and sell); 読 adds 言 (speak/read); 続 adds 糸 (thread/continue).',
    focusTipKo: '買(罒+貝 사다) vs 売(士+儿 팔다), 여기에 言(読 읽다)·糸(続 잇다)가 붙습니다.',
  },
  {
    id: 'twin:kaku-kyaku-raku',
    titleEn: 'Each · Rank · Guest · Fall · Omit · Entangle',
    titleKo: '각각(各) · 격식(格) · 손님(客) · 떨어지다(落) · 생략(略)',
    kanji: ['各', '格', '客', '落', '略', '絡'],
    focusTipEn: 'Every character embeds 各. Distinguish the outer radical: 木 wood (framework), 宀 roof (guest), 艹+氵 (fall), 田 field (strategy/omit), 糸 thread (entangle).',
    focusTipKo: '모두 各을 품고 있습니다: 木(格 격식), 宀(客 손님), 艹+氵(落 떨어지다), 田(略 생략), 糸(絡 얽히다).',
  },
  {
    id: 'twin:kan-kuda-yakata',
    titleEn: 'Official · Pipe/Control · Building · Palace',
    titleKo: '관청(官) · 관·관리(管) · 회관(館) · 궁전(宮)',
    kanji: ['官', '管', '館', '宮'],
    focusTipEn: '官 is the base; 管 tops it with 竹 bamboo (flute/pipe); 館 adds 食 food/shelter (hall/inn); 宮 stacks two 口 rooms.',
    focusTipKo: '官 위에 竹(管 관·관리), 왼쪽에 食(館 건물·회관), 두 개의 口가 겹치면 宮(궁전)입니다.',
  },
  {
    id: 'twin:sen-haku-den-ten',
    titleEn: 'Exclusive · Broad/Dr. · Transmit · Roll/Turn',
    titleKo: '전문(専) · 박사(博) · 전하다(伝) · 구르다(転)',
    kanji: ['専', '博', '伝', '転'],
    focusTipEn: '専 stands alone; 博 adds 十 on the left + top dot; 伝 adds 亻 person (pass on); 転 adds 車 wheel (turn/roll).',
    focusTipKo: '専(전문), 十+점(博 넓다·박사), 亻 사람(伝 전하다), 車 수레(転 구르다)로 구분하세요.',
  },
  {
    id: 'twin:shi-ben-kou',
    titleEn: 'Use · Convenience · Renew · Hard',
    titleKo: '쓰다(使) · 편리(便) · 바꾸다(更) · 단단(硬)',
    kanji: ['使', '便', '更', '硬'],
    focusTipEn: 'Compare 吏 (使 use — single box 口) vs 更 (便 convenient — taller 日-like body with extra horizontal bar).',
    focusTipKo: '使는 오른쪽이 吏(네모 1칸), 便은 오른쪽이 更(가로획 1줄 추가)으로 구분합니다.',
  },
  {
    id: 'twin:ya-shitsu-otto',
    titleEn: 'Arrow · Lose · Husband · Unfinished',
    titleKo: '화살(矢) · 잃다(失) · 남편(夫) · 아직(未)',
    kanji: ['矢', '失', '夫', '天'],
    focusTipEn: '矢 (arrow) has NO vertical poking above the top bar; 失 (lose) lets the diagonal poke slightly above the top bar.',
    focusTipKo: '矢(화살)는 윗가로획 위로 삐침이 뚫지 않고, 失(잃다)은 삐침이 윗가로획을 뚫고 올라갑니다.',
  },
  {
    id: 'twin:sen-hosu-hiru',
    titleEn: 'Thousand · Dry · Noon · Flat',
    titleKo: '천(千) · 말리다(干) · 정오(午) · 평평(平)',
    kanji: ['千', '干', '午', '平'],
    focusTipEn: '千 tilts its top stroke downward-left; 干 is completely flat and symmetrical on top.',
    focusTipKo: '千은 맨 위 획이 비스듬히 삐치고, 干은 맨 위 획이 반듯한 가로획입니다.',
  },
  {
    id: 'twin:katana-chikara-kyuu',
    titleEn: 'Sword · Power · Nine · Ten Thousand',
    titleKo: '칼(刀) · 힘(力) · 아홉(九) · 만(万)',
    kanji: ['刀', '力', '九', '万'],
    focusTipEn: '刀 (sword) stays flat on top; 力 (power) pokes its curved stroke upward past the top bar; 万 starts with a flat roof.',
    focusTipKo: '刀(칼)는 위가 평평하고, 力(힘)은 획이 위를 뚫고 나가며, 万은 위 가로획이 먼저 옵니다.',
  },
  {
    id: 'twin:kyuu-tai-hon-ki',
    titleEn: 'Rest · Body · Book/Root · Tree',
    titleKo: '쉬다(休) · 몸(体) · 근본(本) · 나무(木)',
    kanji: ['休', '体', '本', '木'],
    focusTipEn: '休 is person 亻 leaning against a tree 木 (rest); 体 is person 亻 + root 本 (body).',
    focusTipKo: '休(사람 亻 + 나무 木 = 쉬다)와 体(사람 亻 + 근본 本 = 몸)의 아랫획 유무로 구분하세요.',
  },
  {
    id: 'twin:setsu-botsu-tou-yaku',
    titleEn: 'Establish · Sink · Throw · Duty',
    titleKo: '설치(設) · 몰락(没) · 던지다(投) · 역할(役)',
    kanji: ['設', '没', '投', '役'],
    focusTipEn: 'All share 殳 on the right. Lock onto the left radical: 言 words (establish), 氵 water (sink), 扌 hand (throw), 彳 step (duty).',
    focusTipKo: '오른쪽 殳가 같습니다. 왼쪽 부수 言(설치)·氵(가라앉다)·扌(던지다)·彳(역할)로 구분하세요.',
  },
  {
    id: 'twin:rei-rei-ryou',
    titleEn: 'Cold · Command · Territory · Bell · Neighbor',
    titleKo: '차갑다(冷) · 명령(令) · 영토(領) · 방울(鈴)',
    kanji: ['冷', '令', '領', '鈴'],
    focusTipEn: 'Watch the left/right additions around 令: 冫 ice (cold), 頁 head (territory/lead), 金 metal (bell).',
    focusTipKo: '令 주변 부수를 보세요: 冫 얼음(冷 차갑다), 頁 머리(領 영토), 金 쇠(鈴 방울).',
  },
];

/**
 * Computes exact shared vs. unique KRADFILE components for every kanji in a Visual Twin cluster.
 */
export function computeVisualTwinDiff(
  cluster: VisualTwinCluster,
  kanjiByLiteral: Map<string, KanjiEntry>
): VisualTwinDiffItem[] {
  const entries = cluster.kanji
    .map((lit) => kanjiByLiteral.get(lit))
    .filter((k): k is KanjiEntry => Boolean(k));
  if (entries.length === 0) return [];

  const freq = new Map<string, number>();
  for (const k of entries) {
    for (const c of new Set(k.components)) {
      freq.set(c, (freq.get(c) || 0) + 1);
    }
  }

  return entries.map((k) => {
    const sharedComponents = k.components.filter((c) => (freq.get(c) || 0) >= 2);
    const uniqueComponents = k.components.filter((c) => (freq.get(c) || 0) < 2);
    return {
      kanji: k,
      sharedComponents,
      uniqueComponents,
    };
  });
}

/**
 * Finds all Visual Twin clusters containing a specific kanji literal.
 */
export function getVisualTwinsForKanji(
  literal: string,
  kanjiByLiteral: Map<string, KanjiEntry>
): { cluster: VisualTwinCluster; diffs: VisualTwinDiffItem[] }[] {
  const matched = VISUAL_TWIN_CLUSTERS.filter((c) => c.kanji.includes(literal));
  return matched.map((cluster) => ({
    cluster,
    diffs: computeVisualTwinDiff(cluster, kanjiByLiteral),
  }));
}

/**
 * Generates deterministic Visual Twin discrimination quiz questions.
 */
export function buildVisualTwinQuiz(
  kanjiByLiteral: Map<string, KanjiEntry>,
  clusterId?: string,
  seed = 42,
  count = 10
): VisualTwinQuestion[] {
  const rng = createSeededRng(seed);
  const pool = clusterId
    ? VISUAL_TWIN_CLUSTERS.filter((c) => c.id === clusterId)
    : shuffleSeeded(VISUAL_TWIN_CLUSTERS, rng);

  const questions: VisualTwinQuestion[] = [];
  for (const cluster of pool) {
    const entries = cluster.kanji
      .map((lit) => kanjiByLiteral.get(lit))
      .filter((k): k is KanjiEntry => Boolean(k));
    if (entries.length < 2) continue;

    const targets = clusterId ? shuffleSeeded(entries, rng) : [entries[Math.floor(rng() * entries.length)]];
    for (const target of targets) {
      if (questions.length >= count) break;
      const options = shuffleSeeded(entries, rng).slice(0, 4);
      if (!options.some((o) => o.literal === target.literal)) {
        options[0] = target;
      }
      const onStr = target.onYomi.slice(0, 2).join('・');
      const kunStr = target.kunYomi.slice(0, 1).join('');
      const readingCue = [onStr, kunStr].filter(Boolean).join(' / ');
      questions.push({
        clusterId: cluster.id,
        promptKanji: target,
        cueEn: `${target.meaningsEn.slice(0, 2).join(', ')}${readingCue ? ` (${readingCue})` : ''}`,
        cueKo: `${(target.meaningsKo.length > 0 ? target.meaningsKo : target.meaningsEn).slice(0, 2).join(', ')}${readingCue ? ` (${readingCue})` : ''}`,
        options: shuffleSeeded(options, rng),
        correctLiteral: target.literal,
        diffHintEn: cluster.focusTipEn,
        diffHintKo: cluster.focusTipKo,
      });
    }
    if (questions.length >= count) break;
  }
  return questions;
}
