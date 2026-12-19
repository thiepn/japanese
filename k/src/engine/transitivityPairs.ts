import type { CEFRLevel } from '../types/content';
import { createSeededRng, shuffleSeeded } from './exerciseGenerator';

export type TransitivityPatternId = 'aru-eru' | 'eru-asu' | 'u-eru' | 'reru-su' | 'other';

export interface TransitivityPairSpec {
  id: string;
  level: CEFRLevel;
  pattern: TransitivityPatternId;
  intransitive: {
    form: string;
    reading: string;
    meaningEn: string;
    meaningKo: string;
    exampleJa: string;
    exampleBlankJa: string;
    exampleEn: string;
    exampleKo: string;
  };
  transitive: {
    form: string;
    reading: string;
    meaningEn: string;
    meaningKo: string;
    exampleJa: string;
    exampleBlankJa: string;
    exampleEn: string;
    exampleKo: string;
  };
  noteEn: string;
  noteKo: string;
}

export interface TransitivityDrillItem {
  pair: TransitivityPairSpec;
  targetSide: 'intransitive' | 'transitive';
  particleCue: 'が' | 'を';
  sentenceBlankJa: string;
  sentenceFullJa: string;
  meaningEn: string;
  meaningKo: string;
  correctForm: string;
  correctReading: string;
  distractorForm: string;
  distractorReading: string;
  options: { form: string; reading: string; side: 'intransitive' | 'transitive' }[];
}

export const TRANSITIVITY_PATTERN_META: Record<
  TransitivityPatternId,
  { labelEn: string; labelKo: string; tipEn: string; tipKo: string }
> = {
  'aru-eru': {
    labelEn: '-aru (自) ↔ -eru (他)',
    labelKo: '-aru (자동사) ↔ -eru (타동사)',
    tipEn: 'Verbs ending in -aru are almost always intransitive (が); their -eru partners are transitive (を).',
    tipKo: '-aru로 끝나는 동사는 거의 자동사(が), 대응하는 -eru 동사는 타동사(を)입니다.',
  },
  'eru-asu': {
    labelEn: '-eru (自) ↔ -asu (他)',
    labelKo: '-eru (자동사) ↔ -asu (타동사)',
    tipEn: 'When paired with -asu/-osu/-usu (-su ending = causative/transitive を), the -eru/-iru verb is intransitive (が).',
    tipKo: '-す(asu·osu·usu)로 끝나는 짝은 타동사(を), 대응하는 -eru/-iru 동사는 자동사(が)입니다.',
  },
  'u-eru': {
    labelEn: '-u (自) ↔ -eru (他)',
    labelKo: '-u (자동사) ↔ -eru (타동사)',
    tipEn: 'Classic godan-to-ichidan pairs (開く→開ける, 並ぶ→並べる, 立つ→立てる).',
    tipKo: '5단 자동사와 1단 타동사 짝입니다 (開く→開ける, 並ぶ→並べる, 立つ→立てる).',
  },
  'reru-su': {
    labelEn: '-reru (自) ↔ -su / -ru (他)',
    labelKo: '-reru (자동사) ↔ -su / -ru (타동사)',
    tipEn: 'Spontaneous/passive-like -reru forms describe what happened (が); the -su/-ru partner performs the action (を).',
    tipKo: '-れる는 저절로 일어난 상태(が), 대응하는 -す/-る는 주체가 행하는 타동사(を)입니다.',
  },
  other: {
    labelEn: 'High-Frequency Core Pairs',
    labelKo: '필수 기본 자·타동사 짝',
    tipEn: 'Everyday foundation pairs with distinctive stem changes (入る/入れる, 出る/出す, 消える/消す).',
    tipKo: '어간 변화가 뚜렷한 핵심 일상 자·타동사 짝입니다 (入る/入れる, 出る/出す, 消える/消す).',
  },
};

export const TRANSITIVITY_PAIRS: TransitivityPairSpec[] = [
  {
    id: 'tr:aku-akeru',
    level: 'A1',
    pattern: 'u-eru',
    intransitive: { form: '開く', reading: 'あく', meaningEn: 'to open (by itself)', meaningKo: '열리다', exampleJa: 'ドアが開きました。', exampleBlankJa: 'ドアが（　　）ました。', exampleEn: 'The door opened.', exampleKo: '문이 열렸습니다.' },
    transitive: { form: '開ける', reading: 'あける', meaningEn: 'to open (something)', meaningKo: '열다', exampleJa: '窓を開けてください。', exampleBlankJa: '窓を（　　）てください。', exampleEn: 'Please open the window.', exampleKo: '창문을 열어 주세요.' },
    noteEn: 'が marks the door opening on its own (開く); を marks the window you open (開ける).',
    noteKo: 'ドアが開く(문이 열리다)는 が, 窓を開ける(창문을 열다)는 を를 씁니다.',
  },
  {
    id: 'tr:shimaru-shimeru',
    level: 'A1',
    pattern: 'aru-eru',
    intransitive: { form: '閉まる', reading: 'しまる', meaningEn: 'to close (by itself)', meaningKo: '닫히다', exampleJa: '店のドアが閉まります。', exampleBlankJa: '店のドアが（　　）ます。', exampleEn: 'The shop door closes.', exampleKo: '가게 문이 닫힙니다.' },
    transitive: { form: '閉める', reading: 'しめる', meaningEn: 'to close (something)', meaningKo: '닫다', exampleJa: '寒いのでドアを閉めました。', exampleBlankJa: '寒いのでドアを（　　）ました。', exampleEn: 'It was cold, so I closed the door.', exampleKo: '추워서 문을 닫았습니다.' },
    noteEn: '-aru (閉まる) = intransitive; -eru (閉める) = transitive.',
    noteKo: '-aru(閉まる)는 자동사, -eru(閉める)는 타동사입니다.',
  },
  {
    id: 'tr:hajimaru-hajimeru',
    level: 'A1',
    pattern: 'aru-eru',
    intransitive: { form: '始まる', reading: 'はじまる', meaningEn: 'to begin', meaningKo: '시작되다', exampleJa: '九時に授業が始まります。', exampleBlankJa: '九時に授業が（　　）ます。', exampleEn: 'Class starts at nine.', exampleKo: '9시에 수업이 시작됩니다.' },
    transitive: { form: '始める', reading: 'はじめる', meaningEn: 'to start (something)', meaningKo: '시작하다', exampleJa: '新しい勉強を始めました。', exampleBlankJa: '新しい勉強を（　　）ました。', exampleEn: 'I started a new study routine.', exampleKo: '새로운 공부를 시작했습니다.' },
    noteEn: 'Events begin with が始まる; people start activities with を始める.',
    noteKo: '행사가 시작될 때는 が始まる, 사람이 무언가를 시작할 때는 を始める입니다.',
  },
  {
    id: 'tr:owaru-oeru',
    level: 'A1',
    pattern: 'other',
    intransitive: { form: '終わる', reading: 'おわる', meaningEn: 'to end / finish', meaningKo: '끝나다', exampleJa: '会議がやっと終わりました。', exampleBlankJa: '会議がやっと（　　）ました。', exampleEn: 'The meeting finally ended.', exampleKo: '회의가 드디어 끝났습니다.' },
    transitive: { form: '終える', reading: 'おえる', meaningEn: 'to complete (a task)', meaningKo: '끝마치다', exampleJa: '無事に仕事を終えました。', exampleBlankJa: '無事に仕事を（　　）ました。', exampleEn: 'I completed the work safely.', exampleKo: '무사히 일을 끝마쳤습니다.' },
    noteEn: '終わる is everyday for events ending; 終える emphasizes purposefully completing a task.',
    noteKo: '終わる는 일이 끝나는 것, 終える는 과제를 의도적으로 끝마치는 뉘앙스입니다.',
  },
  {
    id: 'tr:tsuku-tsukeru',
    level: 'A1',
    pattern: 'u-eru',
    intransitive: { form: '点く', reading: 'つく', meaningEn: 'to turn on (light)', meaningKo: '(불이) 켜지다', exampleJa: '部屋の電気が点きました。', exampleBlankJa: '部屋の電気が（　　）ました。', exampleEn: 'The room light came on.', exampleKo: '방에 불이 켜졌습니다.' },
    transitive: { form: '点ける', reading: 'つける', meaningEn: 'to turn on (light/device)', meaningKo: '(불을) 켜다', exampleJa: '暗いので電気を点けましょう。', exampleBlankJa: '暗いので電気を（　　）ましょう。', exampleEn: 'It is dark, so let us turn on the light.', exampleKo: '어두우니 불을 켭시다.' },
    noteEn: 'Often written in kana (つく/つける) for lights, air-conditioners, and TVs.',
    noteKo: '조명·에어컨·TV 등에 가나 표기(つく/つける)로도 매우 자주 쓰입니다.',
  },
  {
    id: 'tr:kieru-kesu',
    level: 'A1',
    pattern: 'other',
    intransitive: { form: '消える', reading: 'きえる', meaningEn: 'to go out / disappear', meaningKo: '꺼지다 · 사라지다', exampleJa: '急に電気が消えました。', exampleBlankJa: '急に電気が（　　）ました。', exampleEn: 'The light suddenly went out.', exampleKo: '갑자기 불이 꺼졌습니다.' },
    transitive: { form: '消す', reading: 'けす', meaningEn: 'to turn off / erase', meaningKo: '끄다 · 지우다', exampleJa: '寝る前に電気を消します。', exampleBlankJa: '寝る前に電気を（　　）ます。', exampleEn: 'I turn off the light before sleeping.', exampleKo: '자기 전에 불을 끕니다.' },
    noteEn: 'Remember: any verb ending in -su (消す) is transitive.',
    noteKo: '-す로 끝나는 消す는 타동사(끄다·지우다)로 기억하면 헷갈리지 않습니다.',
  },
  {
    id: 'tr:hairu-ireru',
    level: 'A1',
    pattern: 'other',
    intransitive: { form: '入る', reading: 'はいる', meaningEn: 'to enter / go in', meaningKo: '들어가다', exampleJa: '猫が箱に入りました。', exampleBlankJa: '猫が箱に（　　）ました。', exampleEn: 'The cat went into the box.', exampleKo: '고양이가 상자에 들어갔습니다.' },
    transitive: { form: '入れる', reading: 'いれる', meaningEn: 'to put in / insert', meaningKo: '넣다', exampleJa: 'かばんに本を入れました。', exampleBlankJa: 'かばんに本を（　　）ました。', exampleEn: 'I put the book into the bag.', exampleKo: '가방에 책을 넣었습니다.' },
    noteEn: 'Watch the reading change too: はいる (in) vs. いれる (put in).',
    noteKo: '같은 한자 入이지만 독음이 はいる(들어가다) / いれる(넣다)로 다릅니다.',
  },
  {
    id: 'tr:deru-dasu',
    level: 'A1',
    pattern: 'other',
    intransitive: { form: '出る', reading: 'でる', meaningEn: 'to go out / appear', meaningKo: '나가다 · 나오다', exampleJa: '八時に家を出ます。', exampleBlankJa: '八時に家を（　　）ます。', exampleEn: 'I leave home at eight.', exampleKo: '8시에 집을 나섭니다.' },
    transitive: { form: '出す', reading: 'だす', meaningEn: 'to take out / submit', meaningKo: '꺼내다 · 제출하다', exampleJa: '先生にレポートを出しました。', exampleBlankJa: '先生にレポートを（　　）ました。', exampleEn: 'I submitted the report to the teacher.', exampleKo: '선생님께 리포트를 제출했습니다.' },
    noteEn: 'Note: 家を出る uses を for departure point, while 出す always acts on an object you take out or send.',
    noteKo: '出る는 이동(나오다·떠나다), 出す(-す)는 무언가를 꺼내거나 제출하는 타동사입니다.',
  },
  {
    id: 'tr:tomaru-tomeru',
    level: 'A1',
    pattern: 'aru-eru',
    intransitive: { form: '止まる', reading: 'とまる', meaningEn: 'to stop (moving)', meaningKo: '멈추다', exampleJa: '駅の前でバスが止まります。', exampleBlankJa: '駅の前でバスが（　　）ます。', exampleEn: 'The bus stops in front of the station.', exampleKo: '역 앞에서 버스가 멈춥니다.' },
    transitive: { form: '止める', reading: 'とめる', meaningEn: 'to stop / park (something)', meaningKo: '멈추다 · 세우다', exampleJa: 'ここに車を止めました。', exampleBlankJa: 'ここに車を（　　）ました。', exampleEn: 'I parked the car here.', exampleKo: '여기에 차를 세웠습니다.' },
    noteEn: 'Classic -aru (止まる) vs. -eru (止める) pair.',
    noteKo: '대표적인 -aru(止まる) / -eru(止める) 짝입니다.',
  },
  {
    id: 'tr:kimaru-kimeru',
    level: 'A2',
    pattern: 'aru-eru',
    intransitive: { form: '決まる', reading: 'きまる', meaningEn: 'to be decided', meaningKo: '정해지다', exampleJa: '旅行の日程が決まりました。', exampleBlankJa: '旅行の日程が（　　）ました。', exampleEn: 'The travel schedule was decided.', exampleKo: '여행 일정이 정해졌습니다.' },
    transitive: { form: '決める', reading: 'きめる', meaningEn: 'to decide (something)', meaningKo: '정하다', exampleJa: '自分で進路を決めました。', exampleBlankJa: '自分で進路を（　　）ました。', exampleEn: 'I decided my own path.', exampleKo: '스스로 진로를 정했습니다.' },
    noteEn: 'Use が決まる when reporting a finalized outcome; を決める when focusing on the decision-maker.',
    noteKo: '결과가 정해졌음을 말할 때는 が決まる, 주체가 결정할 때는 を決める를 씁니다.',
  },
  {
    id: 'tr:kawaru-kaeru',
    level: 'A2',
    pattern: 'aru-eru',
    intransitive: { form: '変わる', reading: 'かわる', meaningEn: 'to change (by itself)', meaningKo: '변하다 · 바뀌다', exampleJa: '季節が変わりました。', exampleBlankJa: '季節が（　　）ました。', exampleEn: 'The season changed.', exampleKo: '계절이 바뀌었습니다.' },
    transitive: { form: '変える', reading: 'かえる', meaningEn: 'to change (something)', meaningKo: '바꾸다', exampleJa: '予定を少し変えました。', exampleBlankJa: '予定を少し（　　）ました。', exampleEn: 'I changed the plan slightly.', exampleKo: '예정을 조금 바꿨습니다.' },
    noteEn: 'Natural shifts use が変わる; deliberate edits use を変える.',
    noteKo: '자연적 변화는 が変わる, 의도적 변경은 を変える입니다.',
  },
  {
    id: 'tr:atsumaru-atsumeru',
    level: 'A2',
    pattern: 'aru-eru',
    intransitive: { form: '集まる', reading: 'あつまる', meaningEn: 'to gather (intrans.)', meaningKo: '모이다', exampleJa: '広場にたくさんの人が集まりました。', exampleBlankJa: '広場にたくさんの人が（　　）ました。', exampleEn: 'Many people gathered in the square.', exampleKo: '광장에 많은 사람이 모였습니다.' },
    transitive: { form: '集める', reading: 'あつめる', meaningEn: 'to collect / gather', meaningKo: '모으다', exampleJa: '古い切手を集めています。', exampleBlankJa: '古い切手を（　　）ています。', exampleEn: 'I collect old stamps.', exampleKo: '오래된 우표를 모으고 있습니다.' },
    noteEn: 'People gathering = が集まる; collecting objects/data = を集める.',
    noteKo: '사람이 모이는 것은 が集まる, 물건·자료를 모으는 것은 を集める입니다.',
  },
  {
    id: 'tr:mitsukaru-mitsukeru',
    level: 'A2',
    pattern: 'aru-eru',
    intransitive: { form: '見つかる', reading: 'みつかる', meaningEn: 'to be found', meaningKo: '발견되다 · 찾아지다', exampleJa: 'なくした鍵が見つかりました。', exampleBlankJa: 'なくした鍵が（　　）ました。', exampleEn: 'The lost key was found.', exampleKo: '잃어버린 열쇠가 발견되었습니다.' },
    transitive: { form: '見つける', reading: 'みつける', meaningEn: 'to find (something)', meaningKo: '찾다 · 발견하다', exampleJa: '静かなカフェを見つけました。', exampleBlankJa: '静かなカフェを（　　）ました。', exampleEn: 'I found a quiet cafe.', exampleKo: '조용한 카페를 발견했습니다.' },
    noteEn: 'Japanese often prefers が見つかる (it turned up!) when expressing relief.',
    noteKo: '잃어버린 물건을 찾았을 때 일본어는 が見つかる를 매우 자연스럽게 씁니다.',
  },
  {
    id: 'tr:kakarukakeru',
    level: 'A2',
    pattern: 'aru-eru',
    intransitive: { form: '掛かる', reading: 'かかる', meaningEn: 'to hang / take (time)', meaningKo: '걸리다', exampleJa: '壁に絵が掛かっています。', exampleBlankJa: '壁に絵が（　　）ています。', exampleEn: 'A painting is hanging on the wall.', exampleKo: '벽에 그림이 걸려 있습니다.' },
    transitive: { form: '掛ける', reading: 'かける', meaningEn: 'to hang / put on', meaningKo: '걸다', exampleJa: '壁にコートを掛けました。', exampleBlankJa: '壁にコートを（　　）ました。', exampleEn: 'I hung the coat on the wall.', exampleKo: '벽에 코트를 걸었습니다.' },
    noteEn: 'Also used for locks: 鍵が掛かっている (is locked) vs. 鍵を掛ける (lock it).',
    noteKo: '자물쇠에도 鍵が掛かる(잠기다) / 鍵を掛ける(잠그다)로 자주 쓰입니다.',
  },
  {
    id: 'tr:agaru-ageru',
    level: 'A2',
    pattern: 'aru-eru',
    intransitive: { form: '上がる', reading: 'あがる', meaningEn: 'to rise / go up', meaningKo: '오르다', exampleJa: '物価が急に上がりました。', exampleBlankJa: '物価が急に（　　）ました。', exampleEn: 'Prices rose suddenly.', exampleKo: '물가가 갑자기 올랐습니다.' },
    transitive: { form: '上げる', reading: 'あげる', meaningEn: 'to raise / lift', meaningKo: '올리다', exampleJa: '質問がある人は手を上げてください。', exampleBlankJa: '質問がある人は手を（　　）てください。', exampleEn: 'If you have a question, please raise your hand.', exampleKo: '질문이 있는 분은 손을 들어 주세요.' },
    noteEn: 'Prices/temperatures が上がる; hands/volume/standards を上げる.',
    noteKo: '물가·온도는 が上がる, 손·볼륨은 を上げる입니다.',
  },
  {
    id: 'tr:sagaru-sageru',
    level: 'A2',
    pattern: 'aru-eru',
    intransitive: { form: '下がる', reading: 'さがる', meaningEn: 'to drop / go down', meaningKo: '내려가다', exampleJa: 'ようやく熱が下がりました。', exampleBlankJa: 'ようやく熱が（　　）ました。', exampleEn: 'My fever finally went down.', exampleKo: '드디어 열이 내렸습니다.' },
    transitive: { form: '下げる', reading: 'さげる', meaningEn: 'to lower (something)', meaningKo: '내리다 · 낮추다', exampleJa: '少し音量を下げてください。', exampleBlankJa: '少し音量を（　　）てください。', exampleEn: 'Please lower the volume a little.', exampleKo: '음량을 조금 낮춰 주세요.' },
    noteEn: 'Direct opposite pair of 上がる / 上げる.',
    noteKo: '上がる / 上げる의 정확한 반대 짝입니다.',
  },
  {
    id: 'tr:fueru-fuyasu',
    level: 'A2',
    pattern: 'eru-asu',
    intransitive: { form: '増える', reading: 'ふえる', meaningEn: 'to increase (intrans.)', meaningKo: '늘어나다', exampleJa: '観光客が増えています。', exampleBlankJa: '観光客が（　　）ています。', exampleEn: 'Tourists are increasing.', exampleKo: '관광객이 늘어나고 있습니다.' },
    transitive: { form: '増やす', reading: 'ふやす', meaningEn: 'to increase (something)', meaningKo: '늘리다', exampleJa: '語彙を少しずつ増やします。', exampleBlankJa: '語彙を少しずつ（　　）ます。', exampleEn: 'I increase my vocabulary little by little.', exampleKo: '어휘를 조금씩 늘립니다.' },
    noteEn: '-eru (増える) vs. -asu (増やす): -su marks the transitive action.',
    noteKo: '-eru(増える) vs -asu(増やす): -す로 끝나면 타동사입니다.',
  },
  {
    id: 'tr:heru-herasu',
    level: 'A2',
    pattern: 'eru-asu',
    intransitive: { form: '減る', reading: 'へる', meaningEn: 'to decrease', meaningKo: '줄어들다', exampleJa: 'プラスチックごみが減りました。', exampleBlankJa: 'プラスチックごみが（　　）ました。', exampleEn: 'Plastic waste decreased.', exampleKo: '플라스틱 쓰레기가 줄었습니다.' },
    transitive: { form: '減らす', reading: 'へらす', meaningEn: 'to reduce (something)', meaningKo: '줄이다', exampleJa: '砂糖の量を減らしました。', exampleBlankJa: '砂糖の量を（　　）ました。', exampleEn: 'I reduced the amount of sugar.', exampleKo: '설탕 양을 줄였습니다.' },
    noteEn: '減る is a godan verb (減ります), while 減らす is its -asu transitive partner.',
    noteKo: '減る는 5단 자동사(減ります), 減らす는 -asu 타동사입니다.',
  },
  {
    id: 'tr:ochiru-otosu',
    level: 'A2',
    pattern: 'eru-asu',
    intransitive: { form: '落ちる', reading: 'おちる', meaningEn: 'to fall / drop', meaningKo: '떨어지다', exampleJa: '机からペンが落ちました。', exampleBlankJa: '机からペンが（　　）ました。', exampleEn: 'A pen fell from the desk.', exampleKo: '책상에서 펜이 떨어졌습니다.' },
    transitive: { form: '落とす', reading: 'おとす', meaningEn: 'to drop / lose', meaningKo: '떨어뜨리다', exampleJa: '道で財布を落としました。', exampleBlankJa: '道で財布を（　　）ました。', exampleEn: 'I dropped my wallet on the road.', exampleKo: '길에서 지갑을 떨어뜨렸습니다.' },
    noteEn: '-iru (落ちる) vs. -osu (落とす): -su reliably signals transitive.',
    noteKo: '-iru(落ちる) vs -osu(落とす) 역시 -す가 타동사 표지입니다.',
  },
  {
    id: 'tr:okiru-okosu',
    level: 'A2',
    pattern: 'eru-asu',
    intransitive: { form: '起きる', reading: 'おきる', meaningEn: 'to wake up / happen', meaningKo: '일어나다', exampleJa: '毎朝六時に起きます。', exampleBlankJa: '毎朝六時に（　　）ます。', exampleEn: 'I wake up at six every morning.', exampleKo: '매일 아침 6시에 일어납니다.' },
    transitive: { form: '起こす', reading: 'おこす', meaningEn: 'to wake (someone) / cause', meaningKo: '깨우다 · 일으키다', exampleJa: '七時に弟を起こしました。', exampleBlankJa: '七時に弟を（　　）ました。', exampleEn: 'I woke my younger brother at seven.', exampleKo: '7시에 남동생을 깨웠습니다.' },
    noteEn: 'Also used for incidents: 事故が起きる (occurs) vs. 事故を起こす (causes).',
    noteKo: '사건에도 事故が起きる(발생하다) / 事故を起こす(일으키다)로 쓰입니다.',
  },
  {
    id: 'tr:kowareru-kowasu',
    level: 'A2',
    pattern: 'reru-su',
    intransitive: { form: '壊れる', reading: 'こわれる', meaningEn: 'to break (intrans.)', meaningKo: '부서지다 · 고장 나다', exampleJa: '古いパソコンが壊れました。', exampleBlankJa: '古いパソコンが（　　）ました。', exampleEn: 'The old computer broke.', exampleKo: '오래된 컴퓨터가 고장 났습니다.' },
    transitive: { form: '壊す', reading: 'こわす', meaningEn: 'to break / destroy', meaningKo: '부수다 · 망가뜨리다', exampleJa: 'うっかり皿を壊しました。', exampleBlankJa: 'うっかり皿を（　　）ました。', exampleEn: 'I accidentally broke the plate.', exampleKo: '실수로 접시를 망가뜨렸습니다.' },
    noteEn: '-reru (壊れる) reports the broken state; -su (壊す) names the breaker.',
    noteKo: '기계가 고장 났을 때는 が壊れる, 누군가 망가뜨렸을 때는 を壊す입니다.',
  },
  {
    id: 'tr:wareru-waru',
    level: 'A2',
    pattern: 'reru-su',
    intransitive: { form: '割れる', reading: 'われる', meaningEn: 'to crack / shatter', meaningKo: '깨지다', exampleJa: 'コップが床で割れました。', exampleBlankJa: 'コップが床で（　　）ました。', exampleEn: 'The glass shattered on the floor.', exampleKo: '컵이 바닥에서 깨졌습니다.' },
    transitive: { form: '割る', reading: 'わる', meaningEn: 'to break / divide', meaningKo: '깨뜨리다 · 나누다', exampleJa: 'ボウルに卵を割りました。', exampleBlankJa: 'ボウルに卵を（　　）ました。', exampleEn: 'I cracked an egg into the bowl.', exampleKo: '그릇에 달걀을 깼습니다.' },
    noteEn: 'For brittle/hard items (glass, eggs, plates): 割れる (shatter) vs. 割る (crack).',
    noteKo: '유리·달걀 등 깨지기 쉬운 물건에 割れる(깨지다) / 割る(깨다)를 씁니다.',
  },
  {
    id: 'tr:taoreru-taosu',
    level: 'B1',
    pattern: 'reru-su',
    intransitive: { form: '倒れる', reading: 'たおれる', meaningEn: 'to fall over / collapse', meaningKo: '쓰러지다', exampleJa: '強い風で木が倒れました。', exampleBlankJa: '強い風で木が（　　）ました。', exampleEn: 'A tree fell over in the strong wind.', exampleKo: '강한 바람에 나무가 쓰러졌습니다.' },
    transitive: { form: '倒す', reading: 'たおす', meaningEn: 'to knock down / defeat', meaningKo: '쓰러뜨리다', exampleJa: '椅子を後ろに倒しました。', exampleBlankJa: '椅子を後ろに（　　）ました。', exampleEn: 'I reclined the chair backward.', exampleKo: '의자를 뒤로 젖혔습니다.' },
    noteEn: '-reru (倒れる) vs. -su (倒す).',
    noteKo: '-れる(자동사)와 -す(타동사)의 전형적인 짝입니다.',
  },
  {
    id: 'tr:yogoreru-yogosu',
    level: 'B1',
    pattern: 'reru-su',
    intransitive: { form: '汚れる', reading: 'よごれる', meaningEn: 'to get dirty', meaningKo: '더러워지다', exampleJa: '雨で靴が汚れました。', exampleBlankJa: '雨で靴が（　　）ました。', exampleEn: 'My shoes got dirty from the rain.', exampleKo: '비 때문에 신발이 더러워졌습니다.' },
    transitive: { form: '汚す', reading: 'よごす', meaningEn: 'to make dirty / stain', meaningKo: '더럽히다', exampleJa: 'シャツにカレーを付けて汚しました。', exampleBlankJa: 'シャツを（　　）ました。', exampleEn: 'I stained my shirt.', exampleKo: '셔츠를 더럽혔습니다.' },
    noteEn: 'Often used in state form: 汚れている (is dirty).',
    noteKo: '상태 표현 汚れている(더러워져 있다)로 매우 자주 쓰입니다.',
  },
  {
    id: 'tr:narabu-naraberu',
    level: 'A2',
    pattern: 'u-eru',
    intransitive: { form: '並ぶ', reading: 'ならぶ', meaningEn: 'to line up', meaningKo: '줄 서다 · 늘어서다', exampleJa: '店の前に人が並んでいます。', exampleBlankJa: '店の前に人が（　　）でいます。', exampleEn: 'People are lined up in front of the shop.', exampleKo: '가게 앞에 사람들이 줄 서 있습니다.' },
    transitive: { form: '並べる', reading: 'ならべる', meaningEn: 'to arrange / line up (items)', meaningKo: '늘어놓다 · 진열하다', exampleJa: 'テーブルに料理を並べました。', exampleBlankJa: 'テーブルに料理を（　　）ました。', exampleEn: 'I arranged the dishes on the table.', exampleKo: '식탁에 요리를 차려 놓았습니다.' },
    noteEn: 'People queuing = 並ぶ; arranging dishes/books = 並べる.',
    noteKo: '사람이 줄 설 때는 並ぶ, 접시·책을 진열할 때는 並べる입니다.',
  },
  {
    id: 'tr:tatsu-tateru',
    level: 'A2',
    pattern: 'u-eru',
    intransitive: { form: '立つ', reading: 'たつ', meaningEn: 'to stand up', meaningKo: '서다', exampleJa: '入り口の前に係員が立っています。', exampleBlankJa: '入り口の前に係員が（　　）ています。', exampleEn: 'An attendant is standing in front of the entrance.', exampleKo: '입구 앞에 안내원이 서 있습니다.' },
    transitive: { form: '立てる', reading: 'たてる', meaningEn: 'to stand (something) up / make a plan', meaningKo: '세우다', exampleJa: '来月の計画を立てました。', exampleBlankJa: '来月の計画を（　　）ました。', exampleEn: 'I made a plan for next month.', exampleKo: '다음 달 계획을 세웠습니다.' },
    noteEn: '計画を立てる (make a plan) is an essential collocation.',
    noteKo: '計画を立てる(계획을 세우다)는 필수 연어입니다.',
  },
  {
    id: 'tr:tsuzuku-tsuzukeru',
    level: 'A2',
    pattern: 'u-eru',
    intransitive: { form: '続く', reading: 'つづく', meaningEn: 'to continue (on its own)', meaningKo: '계속되다 · 이어지다', exampleJa: '暑い日が続いています。', exampleBlankJa: '暑い日が（　　）ています。', exampleEn: 'Hot days are continuing.', exampleKo: '더운 날씨가 계속되고 있습니다.' },
    transitive: { form: '続ける', reading: 'つづける', meaningEn: 'to continue (doing)', meaningKo: '계속하다', exampleJa: '毎日日本語の勉強を続けています。', exampleBlankJa: '毎日日本語の勉強を（　　）ています。', exampleEn: 'I continue studying Japanese every day.', exampleKo: '매일 일본어 공부를 계속하고 있습니다.' },
    noteEn: 'Weather/roads が続く; learner habits を続ける.',
    noteKo: '날씨·길이 이어질 때는 が続く, 습관·공부를 지속할 때는 を続ける입니다.',
  },
  {
    id: 'tr:todoku-todokeru',
    level: 'A2',
    pattern: 'u-eru',
    intransitive: { form: '届く', reading: 'とどく', meaningEn: 'to arrive / reach', meaningKo: '도착하다 · 닿다', exampleJa: '実家から荷物が届きました。', exampleBlankJa: '実家から荷物が（　　）ました。', exampleEn: 'A package arrived from my parents’ home.', exampleKo: '본가에서 택배가 도착했습니다.' },
    transitive: { form: '届ける', reading: 'とどける', meaningEn: 'to deliver / report', meaningKo: '배달하다 · 전하다', exampleJa: '忘れ物を交番に届けました。', exampleBlankJa: '忘れ物を交番に（　　）ました。', exampleEn: 'I turned in the lost item at the police box.', exampleKo: '분실물을 파출소에 신고해 맡겼습니다.' },
    noteEn: 'Packages が届く; couriers/people を届ける.',
    noteKo: '택배가 올 때는 が届く, 사람이 전할 때는 を届ける입니다.',
  },
  {
    id: 'tr:naoru-naosu',
    level: 'A2',
    pattern: 'other',
    intransitive: { form: '治る', reading: 'なおる', meaningEn: 'to heal / recover', meaningKo: '낫다 · 고쳐지다', exampleJa: '一週間で風邪が治りました。', exampleBlankJa: '一週間で風邪が（　　）ました。', exampleEn: 'My cold cleared up in a week.', exampleKo: '일주일 만에 감기가 나았습니다.' },
    transitive: { form: '治す', reading: 'なおす', meaningEn: 'to cure / fix', meaningKo: '치료하다 · 고치다', exampleJa: '薬を飲んで風邪を治しました。', exampleBlankJa: '薬を飲んで風邪を（　　）ました。', exampleEn: 'I took medicine and cured my cold.', exampleKo: '약을 먹고 감기를 나았습니다(치료했습니다).' },
    noteEn: 'Same sound pair for objects: 直る (be fixed) / 直す (fix).',
    noteKo: '물건 수리에는 같은 발음의 直る(고쳐지다) / 直す(고치다)를 씁니다.',
  },
  {
    id: 'tr:nokoru-nokosu',
    level: 'B1',
    pattern: 'other',
    intransitive: { form: '残る', reading: 'のこる', meaningEn: 'to remain / be left over', meaningKo: '남다', exampleJa: '冷蔵庫にケーキが少し残っています。', exampleBlankJa: '冷蔵庫にケーキが少し（　　）ています。', exampleEn: 'A little cake is left in the fridge.', exampleKo: '냉장고에 케이크가 조금 남아 있습니다.' },
    transitive: { form: '残す', reading: 'のこす', meaningEn: 'to leave behind', meaningKo: '남기다', exampleJa: 'メモを机の上に残しました。', exampleBlankJa: 'メモを机の上に（　　）ました。', exampleEn: 'I left a memo on the desk.', exampleKo: '메모를 책상 위에 남겼습니다.' },
    noteEn: '-ru (残る) vs. -su (残す).',
    noteKo: '남아 있는 상태는 が残る, 의도적으로 남길 때는 を残す입니다.',
  },
  {
    id: 'tr:yakeru-yaku',
    level: 'B1',
    pattern: 'reru-su',
    intransitive: { form: '焼ける', reading: 'やける', meaningEn: 'to be baked / roasted', meaningKo: '구워지다 · 타다', exampleJa: 'おいしそうにパンが焼けました。', exampleBlankJa: 'おいしそうにパンが（　　）ました。', exampleEn: 'The bread baked deliciously.', exampleKo: '빵이 맛있게 구워졌습니다.' },
    transitive: { form: '焼く', reading: 'やく', meaningEn: 'to bake / grill', meaningKo: '굽다', exampleJa: '朝ごはんに魚を焼きました。', exampleBlankJa: '朝ごはんに魚を（　　）ました。', exampleEn: 'I grilled fish for breakfast.', exampleKo: '아침으로 생선을 구웠습니다.' },
    noteEn: 'Notice the direction here: 焼く (godan) is transitive; 焼ける (ichidan) is intransitive!',
    noteKo: '주의: 焼く(5단)가 타동사이고, 焼ける(1단)가 자동사(구워지다)입니다.',
  },
  {
    id: 'tr:kireru-kiru',
    level: 'B1',
    pattern: 'reru-su',
    intransitive: { form: '切れる', reading: 'きれる', meaningEn: 'to snap / run out', meaningKo: '끊어지다 · 떨어지다', exampleJa: '電池が切れてしまいました。', exampleBlankJa: '電池が（　　）てしまいました。', exampleEn: 'The battery ran out.', exampleKo: '배터리가 다 떨어져 버렸습니다.' },
    transitive: { form: '切る', reading: 'きる', meaningEn: 'to cut / hang up', meaningKo: '자르다 · 끊다', exampleJa: '包丁で野菜を切ります。', exampleBlankJa: '包丁で野菜を（　　）ます。', exampleEn: 'I cut vegetables with a kitchen knife.', exampleKo: '식칼로 채소를 자릅니다.' },
    noteEn: '切れる is very useful for batteries, expiration dates, and strings snapping.',
    noteKo: '電池が切れる(배터리가 다 되다)·期限が切れる(기한이 만료되다)에 필수입니다.',
  },
  {
    id: 'tr:oreru-oru',
    level: 'B1',
    pattern: 'reru-su',
    intransitive: { form: '折れる', reading: 'おれる', meaningEn: 'to snap / break (stick)', meaningKo: '부러지다', exampleJa: '台風で枝が折れました。', exampleBlankJa: '台風で枝が（　　）ました。', exampleEn: 'A branch snapped in the typhoon.', exampleKo: '태풍으로 나뭇가지가 부러졌습니다.' },
    transitive: { form: '折る', reading: 'おる', meaningEn: 'to fold / break', meaningKo: '접다 · 꺾다', exampleJa: '色紙で鶴を折りました。', exampleBlankJa: '色紙で鶴を（　　）ました。', exampleEn: 'I folded a paper crane with origami paper.', exampleKo: '색종이로 종이학을 접었습니다.' },
    noteEn: '折る (godan) = fold/snap deliberately; 折れる (ichidan) = snap on its own.',
    noteKo: '折る(접다·꺾다)가 타동사, 折れる(부러지다)가 자동사입니다.',
  },
  {
    id: 'tr:tsutawaru-tsutaeru',
    level: 'B1',
    pattern: 'aru-eru',
    intransitive: { form: '伝わる', reading: 'つたわる', meaningEn: 'to be conveyed / spread', meaningKo: '전해지다', exampleJa: 'その話が全国に伝わりました。', exampleBlankJa: 'その話が全国に（　　）ました。', exampleEn: 'That story spread nationwide.', exampleKo: '그 이야기가 전국에 전해졌습니다.' },
    transitive: { form: '伝える', reading: 'つたえる', meaningEn: 'to convey / tell', meaningKo: '전하다', exampleJa: '感謝の気持ちを伝えました。', exampleBlankJa: '感謝の気持ちを（　　）ました。', exampleEn: 'I conveyed my gratitude.', exampleKo: '감사의 마음을 전했습니다.' },
    noteEn: 'Classic -aru (伝わる) vs. -eru (伝える).',
    noteKo: '전형적인 -aru(전해지다) / -eru(전하다) 짝입니다.',
  },
  {
    id: 'tr:tasukaru-tasukeru',
    level: 'B1',
    pattern: 'aru-eru',
    intransitive: { form: '助かる', reading: 'たすかる', meaningEn: 'to be saved / helped', meaningKo: '살아나다 · 도움이 되다', exampleJa: '手伝ってくれて本当に助かりました。', exampleBlankJa: '手伝ってくれて本当に（　　）ました。', exampleEn: 'Your help really saved me.', exampleKo: '도와주셔서 정말 큰 도움이 되었습니다.' },
    transitive: { form: '助ける', reading: 'たすける', meaningEn: 'to rescue / help', meaningKo: '돕다 · 구하다', exampleJa: '困っている人を助けました。', exampleBlankJa: '困っている人を（　　）ました。', exampleEn: 'I helped a person in trouble.', exampleKo: '곤란한 사람을 도왔습니다.' },
    noteEn: '助かります is one of the most natural everyday Japanese expressions of gratitude!',
    noteKo: '助かります(정말 도움이 됩니다)는 일상에서 가장 자연스러운 감사 표현 중 하나입니다.',
  },
  {
    id: 'tr:hirogari-hirogeru',
    level: 'B1',
    pattern: 'aru-eru',
    intransitive: { form: '広がる', reading: 'ひろがる', meaningEn: 'to spread out', meaningKo: '넓어지다 · 퍼지다', exampleJa: '窓の外に青い海が広がっています。', exampleBlankJa: '窓の外に青い海が（　　）ています。', exampleEn: 'A blue sea stretches outside the window.', exampleKo: '창밖으로 푸른 바다가 펼쳐져 있습니다.' },
    transitive: { form: '広げる', reading: 'ひろげる', meaningEn: 'to spread / open wide', meaningKo: '펼치다 · 넓히다', exampleJa: '机の上に地図を広げました。', exampleBlankJa: '机の上に地図を（　　）ました。', exampleEn: 'I spread the map out on the desk.', exampleKo: '책상 위에 지도를 펼쳤습니다.' },
    noteEn: 'Views & rumors が広がる; maps & umbrellas を広げる.',
    noteKo: '풍경·소문은 が広がる, 지도·우산은 を広げる입니다.',
  },
  {
    id: 'tr:fukamaru-fukameru',
    level: 'B2',
    pattern: 'aru-eru',
    intransitive: { form: '深まる', reading: 'ふかまる', meaningEn: 'to deepen', meaningKo: '깊어지다', exampleJa: '話し合いで理解が深まりました。', exampleBlankJa: '話し合いで理解が（　　）ました。', exampleEn: 'Understanding deepened through discussion.', exampleKo: '대화를 통해 이해가 깊어졌습니다.' },
    transitive: { form: '深める', reading: 'ふかめる', meaningEn: 'to deepen (something)', meaningKo: '깊게 하다 · 심화하다', exampleJa: '交流を通して絆を深めました。', exampleBlankJa: '交流を通して絆を（　　）ました。', exampleEn: 'We deepened our bond through exchange.', exampleKo: '교류를 통해 유대를 깊게 했습니다.' },
    noteEn: 'Same -maru/-meru pattern applies to 高まる/高める, 強まる/強める, 広まる/広める.',
    noteKo: '高まる/高める, 強まる/強める 등 형용사 파생 -まる/-める 규칙이 동일하게 적용됩니다.',
  },
  {
    id: 'tr:takamaru-takameru',
    level: 'B2',
    pattern: 'aru-eru',
    intransitive: { form: '高まる', reading: 'たかまる', meaningEn: 'to heighten / grow', meaningKo: '높아지다', exampleJa: '環境問題への関心が高まっています。', exampleBlankJa: '環境問題への関心が（　　）ています。', exampleEn: 'Interest in environmental issues is rising.', exampleKo: '환경 문제에 대한 관심이 높아지고 있습니다.' },
    transitive: { form: '高める', reading: 'たかめる', meaningEn: 'to raise / enhance', meaningKo: '높이다', exampleJa: '効率を高める工夫をしました。', exampleBlankJa: '効率を（　　）工夫をしました。', exampleEn: 'We devised ways to boost efficiency.', exampleKo: '효율을 높이는 궁리를 했습니다.' },
    noteEn: 'Very frequent in news, workplace, and JLPT N2/N1 readings.',
    noteKo: '뉴스·비즈니스·JLPT N2/N1 독해에 매우 자주 나오는 짝입니다.',
  },
  {
    id: 'tr:tomonau-matomaru',
    level: 'B1',
    pattern: 'aru-eru',
    intransitive: { form: 'まとまる', reading: 'まとまる', meaningEn: 'to come together / be settled', meaningKo: '정리되다 · 모아지다', exampleJa: 'ようやく意見がまとまりました。', exampleBlankJa: 'ようやく意見が（　　）ました。', exampleEn: 'Opinions finally came together.', exampleKo: '드디어 의견이 하나로 모아졌습니다.' },
    transitive: { form: 'まとめる', reading: 'まとめる', meaningEn: 'to summarize / pull together', meaningKo: '정리하다 · 요약하다', exampleJa: '資料を三ページにまとめました。', exampleBlankJa: '資料を三ページに（　　）ました。', exampleEn: 'I summarized the materials into three pages.', exampleKo: '자료를 세 페이지로 정리했습니다.' },
    noteEn: 'Essential workplace pair: 意見がまとまる vs. 資料をまとめる.',
    noteKo: '직장·대학 필수 짝: 意見がまとまる(의견이 모아지다) vs 資料をまとめる(자료를 정리하다).',
  },
  {
    id: 'tr:sameru-samasu',
    level: 'B1',
    pattern: 'eru-asu',
    intransitive: { form: '冷める', reading: 'さめる', meaningEn: 'to cool down', meaningKo: '식다', exampleJa: 'スープが冷めてしまいました。', exampleBlankJa: 'スープが（　　）てしまいました。', exampleEn: 'The soup cooled down.', exampleKo: '수프가 식어 버렸습니다.' },
    transitive: { form: '冷ます', reading: 'さます', meaningEn: 'to let cool / cool down', meaningKo: '식히다', exampleJa: '熱いお茶を少し冷まします。', exampleBlankJa: '熱いお茶を少し（　　）ます。', exampleEn: 'I cool the hot tea down a bit.', exampleKo: '뜨거운 차를 조금 식힙니다.' },
    noteEn: '-eru (冷める) vs. -asu (冷ます). Also used for 目が覚める / 目を覚ます (wake up).',
    noteKo: '-eru(식다) vs -asu(식히다). 같은 발음의 覚める/覚ます(깨다/깨우다)와도 구조가 같습니다.',
  },
  {
    id: 'tr:nureru-nurasu',
    level: 'B1',
    pattern: 'eru-asu',
    intransitive: { form: '濡れる', reading: 'ぬれる', meaningEn: 'to get wet', meaningKo: '젖다', exampleJa: '傘がなくて服が濡れました。', exampleBlankJa: '傘がなくて服が（　　）ました。', exampleEn: 'My clothes got wet without an umbrella.', exampleKo: '우산이 없어서 옷이 젖었습니다.' },
    transitive: { form: '濡らす', reading: 'ぬらす', meaningEn: 'to wet / soak', meaningKo: '적시다', exampleJa: 'タオルを水で濡らしました。', exampleBlankJa: 'タオルを水で（　　）ました。', exampleEn: 'I wet the towel with water.', exampleKo: '수건을 물에 적셨습니다.' },
    noteEn: '-eru (濡れる) vs. -asu (濡らす).',
    noteKo: '-eru(젖다) vs -asu(적시다) 짝입니다.',
  },
  {
    id: 'tr:yureru-yurasu',
    level: 'B1',
    pattern: 'eru-asu',
    intransitive: { form: '揺れる', reading: 'ゆれる', meaningEn: 'to shake / sway', meaningKo: '흔들리다', exampleJa: '電車が大きく揺れました。', exampleBlankJa: '電車が大きく（　　）ました。', exampleEn: 'The train swayed heavily.', exampleKo: '전철이 크게 흔들렸습니다.' },
    transitive: { form: '揺らす', reading: 'ゆらす', meaningEn: 'to shake / rock', meaningKo: '흔들다', exampleJa: '風が木の枝を揺らしています。', exampleBlankJa: '風が木の枝を（　　）ています。', exampleEn: 'The wind is shaking the tree branches.', exampleKo: '바람이 나뭇가지를 흔들고 있습니다.' },
    noteEn: '-eru (揺れる) vs. -asu (揺らす).',
    noteKo: '-eru(흔들리다) vs -asu(흔들다) 짝입니다.',
  },
  {
    id: 'tr:tsunagaru-tsunagu',
    level: 'B2',
    pattern: 'other',
    intransitive: { form: 'つながる', reading: 'つながる', meaningEn: 'to be connected / lead to', meaningKo: '연결되다 · 이어지다', exampleJa: '毎日の復習が実力につながります。', exampleBlankJa: '毎日の復習が実力に（　　）ます。', exampleEn: 'Daily review leads to real ability.', exampleKo: '매일의 복습이 실력으로 이어집니다.' },
    transitive: { form: 'つなぐ', reading: 'つなぐ', meaningEn: 'to connect / hold (hands)', meaningKo: '연결하다 · 잡다', exampleJa: '子どもと手をつないで歩きます。', exampleBlankJa: '子どもと手を（　　）で歩きます。', exampleEn: 'I walk holding hands with my child.', exampleKo: '아이와 손을 잡고 걷습니다.' },
    noteEn: 'つながる is huge in everyday & business Japanese (lead to results / phone connects).',
    noteKo: 'つながる(이어지다·연결되다)와 つなぐ(손을 잡다·연결하다)는 회화·비즈니스 필수 짝입니다.',
  },
];

/**
 * Finds the matching TransitivityPairSpec for any Japanese verb form or reading.
 */
export function findTransitivityPairForWord(
  primaryForm: string,
  primaryReading: string
): { pair: TransitivityPairSpec; side: 'intransitive' | 'transitive' } | null {
  for (const p of TRANSITIVITY_PAIRS) {
    if (p.intransitive.form === primaryForm || p.intransitive.reading === primaryReading) {
      return { pair: p, side: 'intransitive' };
    }
    if (p.transitive.form === primaryForm || p.transitive.reading === primaryReading) {
      return { pair: p, side: 'transitive' };
    }
  }
  return null;
}

/**
 * Generates deterministic transitivity contrast cloze drill items filtered by pattern or CEFR level.
 */
export function buildTransitivityDrills(params: {
  pattern?: TransitivityPatternId | 'all';
  level?: CEFRLevel | 'all';
  seed?: number;
  limit?: number;
}): TransitivityDrillItem[] {
  const { pattern = 'all', level = 'all', seed = 101, limit = 12 } = params;
  const rng = createSeededRng(seed);
  const filtered = TRANSITIVITY_PAIRS.filter(
    (p) => (pattern === 'all' || p.pattern === pattern) && (level === 'all' || p.level === level)
  );
  const shuffled = shuffleSeeded(filtered, rng);

  const items: TransitivityDrillItem[] = [];
  for (const pair of shuffled) {
    if (items.length >= limit) break;
    const targetSide: 'intransitive' | 'transitive' = rng() < 0.5 ? 'intransitive' : 'transitive';
    const active = targetSide === 'intransitive' ? pair.intransitive : pair.transitive;
    const other = targetSide === 'intransitive' ? pair.transitive : pair.intransitive;
    const otherSide: 'intransitive' | 'transitive' =
      targetSide === 'intransitive' ? 'transitive' : 'intransitive';
    const rawOptions: { form: string; reading: string; side: 'intransitive' | 'transitive' }[] = [
      { form: active.form, reading: active.reading, side: targetSide },
      { form: other.form, reading: other.reading, side: otherSide },
    ];
    const options = shuffleSeeded(rawOptions, rng);
    items.push({
      pair,
      targetSide,
      particleCue: targetSide === 'intransitive' ? 'が' : 'を',
      sentenceBlankJa: active.exampleBlankJa,
      sentenceFullJa: active.exampleJa,
      meaningEn: active.exampleEn,
      meaningKo: active.exampleKo,
      correctForm: active.form,
      correctReading: active.reading,
      distractorForm: other.form,
      distractorReading: other.reading,
      options,
    });
  }
  return items;
}
