/**
 * Bunshō 3.1.1 — German Localization Overlay for Held-Out Unit Quick Checks (A1.1–B1.2)
 *
 * Covers 227 strictly held-out unit assessment items across 68 units (A1.1–B1.2):
 * - 136 baseline unit checks (`uc-a11-u01-01` .. `uc-b12-u12-02`)
 * - 39 Bunshō 2.7 A1–A2 target completion checks
 * - 52 Bunshō 2.7 B1.1–B1.2 target completion checks
 */
import type { AssessmentItemGermanOverlay } from '../utils/localePacks';

export const ASSESSMENTS_GERMAN_UNIT_A1_B1: Record<string, AssessmentItemGermanOverlay> = {
  // ==================== BASELINE A1.1 (20) ====================
  'uc-a11-u01-01': {
    promptDe: 'Wähle die höfliche verneinte Kopula: 佐藤さんは医者（　）。',
    explanationDe: '「ではありません」 ist die höfliche verneinte Kopula für Nomen.',
  },
  'uc-a11-u01-02': {
    promptDe: 'Markiere „auch“: キムさんは学生です。パクさん（　）学生です。',
    explanationDe: '「も」 ersetzt 「は」, um „auch / ebenfalls“ auszudrücken.',
  },
  'uc-a11-u02-01': {
    promptDe: 'Zeige auf eine Tasche direkt neben dem Zuhörer: （　）はあなたのカバンですか。',
    explanationDe: '「それ」 verweist auf einen Gegenstand in der Nähe des Gesprächspartners.',
  },
  'uc-a11-u02-02': {
    promptDe: 'Setze das Demonstrativ direkt vor ein Nomen: （　）雑誌は図書館の本です。',
    explanationDe: '「この」 modifiziert ein unmittelbar folgendes Nomen.',
  },
  'uc-a11-u03-01': {
    promptDe: 'Frage, wo der Aufzug ist: エレベーターは（　）ですか。',
    explanationDe: '「どこ」 fragt nach einem Ort oder Standort.',
  },
  'uc-a11-u03-02': {
    promptDe: 'Verweise auf eine Klinik weit entfernt von beiden Sprechern: （　）が新しいクリニックです。',
    explanationDe: '「あそこ」 bezeichnet einen Ort, der sowohl vom Sprecher als auch vom Hörer weit entfernt ist.',
  },
  'uc-a11-u04-01': {
    promptDe: 'Gib Öffnungszeiten „von 9 bis 5“ an: 九時（　）五時まで開いています。',
    explanationDe: '「から」 markiert den zeitlichen oder räumlichen Ausgangspunkt.',
  },
  'uc-a11-u04-02': {
    promptDe: 'Frage nach dem Wochentag: きょうは（　）ですか。',
    explanationDe: '「何曜日」 fragt nach dem Wochentag.',
  },
  'uc-a11-u05-01': {
    promptDe: 'Sage, dass eine Katze unter dem Stuhl ist: いすの下にねこが（　）。',
    explanationDe: '「います」 wird für Lebewesen (Menschen und Tiere) verwendet.',
  },
  'uc-a11-u05-02': {
    promptDe: 'Sage, dass vor der Post ein Briefkasten steht: 郵便局の前にポストが（　）。',
    explanationDe: '「あります」 drückt die Existenz unbelebter Gegenstände aus.',
  },
  'uc-a11-u06-01': {
    promptDe: 'Markiere das direkte Objekt: 毎朝、新聞（　）読みます。',
    explanationDe: '「を」 markiert das direkte Objekt transitiver Verben wie 「読みます」.',
  },
  'uc-a11-u06-02': {
    promptDe: 'Höfliche Verneinung (Gegenwart/Zukunft) von 飲みます: 夜はお茶を（　）。',
    explanationDe: 'Die höfliche Verneinung wechselt 「〜ます」 zu 「〜ません」.',
  },
  'uc-a11-u07-01': {
    promptDe: 'Markiere das Verkehrsmittel: 自転車（　）駅まで行きます。',
    explanationDe: '「で」 markiert das Fahrzeug oder Fortbewegungsmittel.',
  },
  'uc-a11-u07-02': {
    promptDe: 'Markiere die Begleitperson („mit einem Freund“): 友だち（　）京都へ来ます。',
    explanationDe: '「と」 markiert die Person, mit der gemeinsam etwas unternommen wird.',
  },
  'uc-a11-u08-01': {
    promptDe: 'Wähle das Häufigkeitsadverb, das ein verneintes Verb verlangt: コーヒーは（　）飲みません。',
    explanationDe: '「あまり」 („nicht besonders / kaum“) verbindet sich stets mit einem verneinten Prädikat.',
  },
  'uc-a11-u08-02': {
    promptDe: 'Markiere eine genaue Uhrzeit: 毎朝、六時半（　）起きます。',
    explanationDe: '「に」 markiert konkrete Zeitpunkte wie Uhrzeiten.',
  },
  'uc-a11-u09-01': {
    promptDe: 'Höfliche Verneinung von 高い (teuer): この時計はあまり（　）。',
    explanationDe: 'い-Adjektive ersetzen in der höflichen Gegenwart-Verneinung das letzte 「い」 durch 「くないです」.',
  },
  'uc-a11-u09-02': {
    promptDe: 'Unregelmäßige Verneinung von いい (gut): きょうは天気があまり（　）。',
    explanationDe: '「いい」 wird über den Stamm 「よ-」 konjugiert → 「よくないです」.',
  },
  'uc-a11-u10-01': {
    promptDe: 'Modifiziere ein Nomen mit dem な-Adjektiv きれい: （　）公園ですね。',
    explanationDe: 'な-Adjektive erhalten 「な」, wenn sie direkt vor einem Nomen stehen.',
  },
  'uc-a11-u10-02': {
    promptDe: 'Markiere das Ziel von 好きです: 私は日本の音楽（　）好きです。',
    explanationDe: '「好きです / 嫌いです」 markieren ihren Bezugsgegenstand mit 「が」.',
  },

  // ==================== BASELINE A1.2 (20) ====================
  'uc-a12-u01-01': {
    promptDe: 'Höfliche verneinte Vergangenheit von 買います: きのうは何も（　）。',
    explanationDe: 'Die höfliche verneinte Vergangenheit endet auf 「〜ませんでした」.',
  },
  'uc-a12-u01-02': {
    promptDe: 'Wähle das Zeitwort für „letzte Woche“: （　）、友だちと映画を見ました。',
    explanationDe: '「先週」 bedeutet „letzte Woche“ und passt zur Vergangenheit.',
  },
  'uc-a12-u02-01': {
    promptDe: 'Bejahte Vergangenheit von 楽しい (schön/lustig): 旅行はとても（　）。',
    explanationDe: 'い-Adjektive streichen 「い」 und hängen 「かったです」 an.',
  },
  'uc-a12-u02-02': {
    promptDe: 'Verneinte Vergangenheit von 静か (ruhig): そのカフェはあまり（　）。',
    explanationDe: 'な-Adjektive nehmen in der höflichen verneinten Vergangenheit 「ではありませんでした」.',
  },
  'uc-a12-u03-01': {
    promptDe: 'Verbinde zwei aufeinanderfolgende Handlungen: 朝シャワーを（　）、会社へ行きます。',
    explanationDe: 'Die て-Form (「浴びて」) reiht Handlungen zeitlich aneinander.',
  },
  'uc-a12-u03-02': {
    promptDe: 'Drücke „nachdem man X getan hat“ aus: 宿題をして（　）、ゲームをします。',
    explanationDe: '「Verb て-Form + から」 hebt klar hervor: „nach Abschluss von V1 folgt V2“.',
  },
  'uc-a12-u04-01': {
    promptDe: 'Formuliere eine höfliche Bitte („bitte schreiben Sie“): ここに住所を（　）。',
    explanationDe: '「Verb て-Form + ください」 bildet eine höfliche Bitte (「書く → 書いて」).',
  },
  'uc-a12-u04-02': {
    promptDe: 'Bitte jemanden, langsamer zu sprechen: すみません、もう少し（　）話してください。',
    explanationDe: '「ゆっくり」 bedeutet „langsam / ruhig“.',
  },
  'uc-a12-u05-01': {
    promptDe: 'Höfliche Einladung („Wollen wir zusammen essen?“): 一緒に昼ごはんを食べ（　）。',
    explanationDe: '「〜ませんか」 spricht eine höfliche Einladung aus („Möchten Sie nicht …?“).',
  },
  'uc-a12-u05-02': {
    promptDe: 'Stimme herzlich zu („Ja, gern, lass uns gehen!“): ええ、ぜひ行き（　）。',
    explanationDe: '「〜ましょう」 drückt zustimmendes „Lass uns …!“ aus.',
  },
  'uc-a12-u06-01': {
    promptDe: 'Zählwort für flache Blätter Papier: コピー用紙を三（　）ください。',
    explanationDe: '「枚」 zählt dünne, flache Gegenstände wie Papier, Tickets und Hemden.',
  },
  'uc-a12-u06-02': {
    promptDe: 'Zählwort für Tassen Kaffee: ホットコーヒーを二（　）お願いします。',
    explanationDe: '「杯」 zählt Tassen, Gläser und Schalen mit Getränken oder Speisen.',
  },
  'uc-a12-u07-01': {
    promptDe: 'Beschreibe gerade fallenden Regen: 外は今、雨が（　）。',
    explanationDe: '「Verb て-Form + います」 drückt eine gerade ablaufende Handlung aus.',
  },
  'uc-a12-u07-02': {
    promptDe: 'Nenne den aktuellen Wohnort: 姉は札幌に（　）。',
    explanationDe: '「住んでいます」 drückt den dauerhaften Zustand des Wohnens an einem Ort aus.',
  },
  'uc-a12-u08-01': {
    promptDe: 'Drücke den Wunsch aus, Kyoto zu besuchen: いつか京都へ（　）。',
    explanationDe: 'ます-Stamm + 「たいです」 drückt den eigenen Handlungswunsch aus.',
  },
  'uc-a12-u08-02': {
    promptDe: 'Drücke den Wunsch nach einer neuen Kamera aus: 新しいカメラ（　）欲しいです。',
    explanationDe: '「欲しいです」 markiert das gewünschte Objekt mit 「が」.',
  },
  'uc-a12-u09-01': {
    promptDe: 'Nenne einen einfachen Grund („weil es kalt ist“): 今日は寒い（　）、コートを着ます。',
    explanationDe: '「から」 verbindet einen Begründungssatz mit seiner Folge.',
  },
  'uc-a12-u09-02': {
    promptDe: 'Drücke einen leichten Gegensatz aus („klein, aber praktisch“): この部屋は狭い（　）、とても便利です。',
    explanationDe: '「が」 verknüpft zwei gegensätzliche Teilsätze höflich.',
  },
  'uc-a12-u10-01': {
    promptDe: 'Frage, welche von zwei Optionen jemand bevorzugt: 紅茶と緑茶と（　）が好きですか。',
    explanationDe: '「どちら」 fragt nach „welches von beiden“.',
  },
  'uc-a12-u10-02': {
    promptDe: 'Nenne den Spitzenfavoriten (Superlativ): 果物の中でりんごが（　）好きです。',
    explanationDe: '「一番」 markiert die Nummer eins innerhalb einer Gruppe.',
  },

  // ==================== BASELINE A2.1 (24) ====================
  'uc-a21-u01-01': {
    promptDe: 'Grundform (Wörterbuchform) von höflichem 食べます: 辞書形はどれですか。',
    explanationDe: 'Das Ichidan-Verb 「食べます」 hat die Wörterbuchform 「食べる」.',
  },
  'uc-a21-u01-02': {
    promptDe: 'Neutrale Verneinung von 学生だ: 彼は学生（　）。',
    explanationDe: 'Nomen nehmen in der neutralen Verneinung 「じゃない」 (oder 「ではない」).',
  },
  'uc-a21-u02-01': {
    promptDe: 'Neutrale Verneinung (ない-Form) des Godan-Verbs 待つ: そんなに長く（　）。',
    explanationDe: 'Godan-Verben auf -つ wechseln zu -た + ない → 「待たない」.',
  },
  'uc-a21-u02-02': {
    promptDe: 'Neutrale Vergangenheit (た-Form) von 急ぐ: 駅まで（　）。',
    explanationDe: 'Godan-Verben auf -ぐ bilden stimmhaftes -いだ → 「急いだ」.',
  },
  'uc-a21-u03-01': {
    promptDe: 'Nenne beispielhafte Wochenendaktivitäten: 休日は掃除を（　）散歩したりします。',
    explanationDe: '「〜たり〜たりする」 zählt typische Handlungen beispielhaft auf.',
  },
  'uc-a21-u03-02': {
    promptDe: 'Reihe zwei Gründe natürlich aneinander: この店は近い（　）、値段も手頃だ。',
    explanationDe: '「〜し」 verknüpft mehrere stützende Eigenschaften oder Gründe.',
  },
  'uc-a21-u04-01': {
    promptDe: 'Höfliche verneinte Bitte („Bitte vergiss nicht“): 傘を（　）。',
    explanationDe: '「Verb ない-Form + でください」 bildet eine höfliche verneinte Bitte.',
  },
  'uc-a21-u04-02': {
    promptDe: 'Biete höflich Hilfe an („Soll ich das tragen?“): 重そうですね。お荷物を持ち（　）。',
    explanationDe: '「〜ましょうか」 bietet dem Gegenüber an, eine Handlung zu übernehmen.',
  },
  'uc-a21-u05-01': {
    promptDe: 'Formuliere ein Verbot („Zutritt verboten“): 関係者以外はここに（　）。',
    explanationDe: '「Verb て-Form + はいけません」 drückt eine Regel oder ein Verbot aus.',
  },
  'uc-a21-u05-02': {
    promptDe: 'Drücke fehlende Notwendigkeit aus („Du brauchst dich nicht zu beeilen“): 時間は十分あるので、（　）。',
    explanationDe: '「Verb なく + てもいいです」 bedeutet „nicht müssen“.',
  },
  'uc-a21-u06-01': {
    promptDe: 'Beschreibe eine selbst auferlegte Gewohnheit: 毎晩、寝る前にストレッチを（　）。',
    explanationDe: '「〜ことにしている」 drückt eine bewusst gepflegte persönliche Regel aus.',
  },
  'uc-a21-u06-02': {
    promptDe: 'Beschreibe den sichtbaren Ergebniszustand eines Fensters: あ、窓が（　）よ。閉めよう。',
    explanationDe: 'Intransitives 「開く + ている」 beschreibt den Zustand des Geöffnetseins.',
  },
  'uc-a21-u07-01': {
    promptDe: 'Berichte über vergangene Lebenserfahrung: 北海道でスキーを（　）があります。',
    explanationDe: '「Verb た-Form + ことがある」 drückt aus, etwas schon einmal erlebt zu haben.',
  },
  'uc-a21-u07-02': {
    promptDe: 'Verneine, etwas jemals probiert zu haben: まだ一度も納豆を食べたことが（　）。',
    explanationDe: 'Die Verneinung einer Erfahrung lautet 「たことがない(です) / たことがありません」.',
  },
  'uc-a21-u08-01': {
    promptDe: 'Beschreibe den sichtbaren Wunsch einer dritten Person: 弟は新しい自転車を（　）。',
    explanationDe: 'Beobachtbare Wünsche Dritter werden mit 「〜たがっている / 欲しがっている」 ausgedrückt.',
  },
  'uc-a21-u08-02': {
    promptDe: 'Drücke den Wunsch aus, dass jemand anderes mitmacht: 君にもこの企画に参加して（　）。',
    explanationDe: '「Verb て-Form + ほしい」 drückt aus, dass man sich wünscht, jemand anderes tue etwas.',
  },
  'uc-a21-u09-01': {
    promptDe: 'Potentialform des Godan-Verbs 泳ぐ: 彼は一キロ（　）。',
    explanationDe: 'Godan-Verben wechseln von der u- auf die e-Reihe + 「る」 → 「泳げる」.',
  },
  'uc-a21-u09-02': {
    promptDe: 'Drücke Fähigkeit mit 〜ことができる aus: ここでインターネットを使う（　）。',
    explanationDe: 'Wörterbuchform + 「ことができる」 drückt Fähigkeit oder Möglichkeit aus.',
  },
  'uc-a21-u10-01': {
    promptDe: 'Formuliere eine persönliche Absicht: 来年の夏は福岡へ引っ越す（　）です。',
    explanationDe: 'Wörterbuchform + 「つもりだ」 drückt eine feste persönliche Absicht aus.',
  },
  'uc-a21-u10-02': {
    promptDe: 'Drücke einen vorläufigen Plan mit Volitional aus: 週末は部屋を片付け（　）と思っています。',
    explanationDe: 'Ichidan-Volitional (「片付けよう」) + 「と思っている」 drückt eine gehegte Absicht aus.',
  },
  'uc-a21-u11-01': {
    promptDe: 'Vergleiche zwei Optionen („Der Zug ist schneller als der Bus“): バス（　）電車のほうが早いです。',
    explanationDe: '「AよりBのほうが」 bedeutet „B ist …-er als A“.',
  },
  'uc-a21-u11-02': {
    promptDe: 'Verneinter Vergleich („Nicht so kalt wie gestern“): 今日は昨日（　）寒くないです。',
    explanationDe: '「Aほど〜ない」 bedeutet „nicht so … wie A“.',
  },
  'uc-a21-u12-01': {
    promptDe: 'Informeller Volitional von 行く („Lass uns gehen“): そろそろ駅へ（　）か。',
    explanationDe: 'Godan-Verben auf -く wechseln zu -こう → 「行こう」.',
  },
  'uc-a21-u12-02': {
    promptDe: 'Lehne eine Einladung sanft ab: その日は（　）用事があって…。',
    explanationDe: '「ちょっと」 mildert eine Ablehnung im Japanischen höflich ab.',
  },

  // ==================== BASELINE A2.2 (24) ====================
  'uc-a22-u01-01': {
    promptDe: 'Schließe ので an ein Nomen (雨) an: 雨（　）、試合は中止になった。',
    explanationDe: 'Nomen und な-Adjektive nehmen vor 「ので」 ein 「な」 → 「雨なので」.',
  },
  'uc-a22-u01-02': {
    promptDe: 'Gib höflich eine Hintergrund-Erklärung: すみません、道に迷ってしまった（　）。',
    explanationDe: '「〜んです / 〜のです」 rahmt eine Erklärung im Zusammenhang mit der Situation ein.',
  },
  'uc-a22-u02-01': {
    promptDe: 'Beschreibe zwei gleichzeitige Handlungen derselben Person: コーヒーを飲み（　）、新聞を読む。',
    explanationDe: 'ます-Stamm + 「ながら」 zeigt zwei gleichzeitig ausgeführte Handlungen an.',
  },
  'uc-a22-u02-02': {
    promptDe: 'Ereignis während einer Zeitspanne: 留守の（　）、宅配便が来たようだ。',
    explanationDe: '「間に」 markiert ein Ereignis, das zu einem Zeitpunkt innerhalb einer Zeitspanne geschieht.',
  },
  'uc-a22-u03-01': {
    promptDe: 'Sage „bevor du das Zimmer betrittst“: 部屋に入る（　）、ノックしてください。',
    explanationDe: 'Vor 「前に」 steht immer die Wörterbuchform (Nicht-Vergangenheit).',
  },
  'uc-a22-u03-02': {
    promptDe: 'Unterscheide das Tempus vor とき („vor Ankunft am Bahnhof“ vs. „nach Ankunft“): 駅に（　）とき、切符を買った。（駅に着く前）',
    explanationDe: 'Wörterbuchform + 「とき」 steht für „vor Abschluss der Handlung“; た-Form + 「とき」 für „danach“.',
  },
  'uc-a22-u04-01': {
    promptDe: 'Ich erhielt ein Notizbuch von einem älteren Kollegen: 先輩（　）ノートをもらいました。',
    explanationDe: 'Bei 「もらう」 wird der Geber mit 「に」 (oder 「から」) markiert.',
  },
  'uc-a22-u04-02': {
    promptDe: 'Ein Freund schenkte meiner jüngeren Schwester Blumen (Richtung Eigengruppe): 友だちが妹に花を（　）。',
    explanationDe: '「くれる」 ist erforderlich, wenn der Empfänger der Sprecher oder dessen Eigengruppe ist.',
  },
  'uc-a22-u05-01': {
    promptDe: 'Drücke Verpflichtung aus („muss einreichen“): 明日までに書類を出さ（　）。',
    explanationDe: 'ない-Stamm + 「なければならない」 drückt Notwendigkeit/Pflicht aus.',
  },
  'uc-a22-u05-02': {
    promptDe: 'Gib einen verneinten Rat („Besser nicht überanstrengen“): 無理を（　）ほうがいいですよ。',
    explanationDe: 'Verneinte Ratschläge verwenden die ない-Form + 「ほうがいい」.',
  },
  'uc-a22-u06-01': {
    promptDe: 'Verbinde zwei い-Adjektive: このかばんは（　）丈夫です。',
    explanationDe: 'い-Adjektive verbinden sich über 「〜くて」 → 「軽くて」.',
  },
  'uc-a22-u06-02': {
    promptDe: 'Beschreibe ein körperliches Merkmal mit は〜が: あの人は背（　）高いです。',
    explanationDe: 'In der Struktur „Thema は Merkmal が Prädikat“ steht beim Merkmal 「が」.',
  },
  'uc-a22-u07-01': {
    promptDe: 'Subjektpartikel innerhalb eines Relativsatzes: 昨日、兄（　）焼いたパンはとてもおいしかった。',
    explanationDe: 'Innerhalb eines Relativsatzes steht beim Subjekt 「が」 (oder 「の」), nicht 「は」.',
  },
  'uc-a22-u07-02': {
    promptDe: 'Führe einen unbekannten Namen ein („eine Stadt namens Mashiko“): 益子（　）町に行ったことがあります。',
    explanationDe: '「N1 + という + N2」 benennt oder identifiziert N2.',
  },
  'uc-a22-u08-01': {
    promptDe: 'Bette eine Ja/Nein-Frage ein („ob es regnet“): 明日雨が降る（　）分かりません。',
    explanationDe: 'Grundform-Teilsatz + 「かどうか」 bettet eine Entscheidungsfrage ein.',
  },
  'uc-a22-u08-02': {
    promptDe: 'Zitiere ein Nominal-/な-Adjektiv-Prädikat vor と思う: 彼はとても親切（　）と思う。',
    explanationDe: 'Nomen und な-Adjektive in der Grundform brauchen vor 「と」 die Kopula 「だ」 → 「親切だと思う」.',
  },
  'uc-a22-u09-01': {
    promptDe: 'Beschreibe eine allmähliche Veränderung bei einem い-Adjektiv: 秋になって、夜が（　）なりました。',
    explanationDe: 'い-Adjektive wechseln vor 「なる」 von 「い」 zu 「く」 → 「涼しくなる」.',
  },
  'uc-a22-u09-02': {
    promptDe: 'Drücke eine neu erworbene Fähigkeit aus: 毎日練習して、漢字が（　）ようになりました。',
    explanationDe: 'Potentialverb + 「ようになる」 beschreibt den Erwerb einer neuen Fähigkeit.',
  },
  'uc-a22-u10-01': {
    promptDe: 'Beschreibe eine automatische Folge: このボタンを押す（　）、お釣りが出ます。',
    explanationDe: 'Wörterbuchform + 「と」 drückt gesetzmäßige oder mechanische Ursache-Wirkung aus.',
  },
  'uc-a22-u10-02': {
    promptDe: 'Konzessives „selbst wenn es regnet“: 明日雨が（　）、予定どおり出発します。',
    explanationDe: '「Verb て-Form + も」 bedeutet „selbst wenn / auch wenn“.',
  },
  'uc-a22-u11-01': {
    promptDe: 'Drücke Vorbereitung im Voraus aus: 客が来る前に、部屋を掃除して（　）。',
    explanationDe: '「Verb て-Form + おく」 drückt vorsorgliche Vorbereitung aus.',
  },
  'uc-a22-u11-02': {
    promptDe: 'Drücke Ausprobieren aus: 新しいレシピでカレーを作って（　）。',
    explanationDe: '「Verb て-Form + みる」 drückt einen Versuch aus, um das Ergebnis zu sehen.',
  },
  'uc-a22-u12-01': {
    promptDe: 'Drücke „leicht zu lesen“ aus: この辞書は字が大きくて（　）。',
    explanationDe: 'ます-Stamm + 「やすい」 drückt Leichtigkeit der Handlung aus.',
  },
  'uc-a22-u12-02': {
    promptDe: 'Drücke unsichere Möglichkeit aus („kommt vielleicht zu spät“): 渋滞なので、少し遅れる（　）。',
    explanationDe: 'Grundform + 「かもしれない」 drückt eine ungewisse Möglichkeit („vielleicht“) aus.',
  },

  // ==================== BASELINE B1.1 (24) ====================
  'uc-b11-u01-01': {
    promptDe: 'Drücke subjektiv empfundene Kürze aus („gerade erst angekommen“): さっき駅に着いた（　）です。',
    explanationDe: '「Verb た-Form + ばかりだ」 zeigt an, dass etwas gerade erst abgeschlossen wurde.',
  },
  'uc-b11-u01-02': {
    promptDe: 'Drücke eine bis in die Gegenwart reichende Entwicklung aus: 最近、日本語のニュースが少し分かるように（　）。',
    explanationDe: '「〜てくる」 zeichnet eine allmähliche Entwicklung bis zur Gegenwart nach.',
  },
  'uc-b11-u02-01': {
    promptDe: 'Handle, bevor sich ein Zustand ändert („solange es heiß ist“): スープが冷めない（　）、どうぞ召し上がってください。',
    explanationDe: '「〜うちに」 bedeutet „solange der Zustand noch anhält“.',
  },
  'uc-b11-u02-02': {
    promptDe: 'Erledige bei Gelegenheit noch eine Nebensache: 銀行へ行く（　）、はがきを出してきた。',
    explanationDe: '「〜ついでに」 bedeutet, eine Gelegenheit gleich für eine Nebenerledigung zu nutzen.',
  },
  'uc-b11-u03-01': {
    promptDe: 'Konditional als Antwort auf das Thema des Gesprächspartners („Wenn es nach Kyoto geht …“): 京都へ行く（　）、秋の紅葉がおすすめですよ。',
    explanationDe: '「〜なら」 greift ein Thema oder eine Prämisse des Gegenübers für einen Rat auf.',
  },
  'uc-b11-u03-02': {
    promptDe: 'Bilde den ば-Konditional von 安い: もう少し（　）、買いたいのだが。',
    explanationDe: 'い-Adjektive ersetzen 「い」 durch 「ければ」 → 「安ければ」.',
  },
  'uc-b11-u04-01': {
    promptDe: 'Indirektes (Betroffenheits-)Passiv: 満員電車で隣の人に足を（　）。',
    explanationDe: '「踏まれた」 drückt aus, negativ betroffen zu sein, wenn einem jemand auf den Fuß tritt.',
  },
  'uc-b11-u04-02': {
    promptDe: 'Markiere Urheber/Entdecker im unbelebten Passiv: この法則は百年前に博士（　）発見された。',
    explanationDe: '「〜によって」 markiert Urheber, Erfinder oder Entdecker in Sachpassiv-Sätzen.',
  },
  'uc-b11-u05-01': {
    promptDe: 'Kausativ des Ichidan-Verbs 調べる: 先生は学生に資料を（　）。',
    explanationDe: 'Ichidan-Verben streichen 「る」 und hängen 「させる」 an → 「調べさせた」.',
  },
  'uc-b11-u05-02': {
    promptDe: 'Höfliche Bitte um Erlaubnis („Lassen Sie mich bitte erklären“): まず私から説明（　）。',
    explanationDe: 'Kausativ て-Form + 「ください」 bittet höflich um Erlaubnis zum Handeln.',
  },
  'uc-b11-u06-01': {
    promptDe: 'Kausativ-Passiv („musste warten“): 病院で二時間も（　）。',
    explanationDe: 'Godan-Verben (außer auf -す) nutzen häufig das verkürzte Kausativ-Passiv 「〜される」 → 「待たされた」.',
  },
  'uc-b11-u06-02': {
    promptDe: 'Kausativ-Passiv von する („musste präsentieren“): 急に英語で発表（　）。',
    explanationDe: '「する」 bildet stets das unverkürzte Kausativ-Passiv 「させられる」.',
  },
  'uc-b11-u07-01': {
    promptDe: 'Dankbarkeit, wenn jemand etwas für dich getan hat: 同僚が資料を修正して（　）。',
    explanationDe: 'Ist der Helfer das Subjekt (「同僚が」), verlangt dies 「〜てくれた」.',
  },
  'uc-b11-u07-02': {
    promptDe: 'Bescheidenes Geben/Nehmen bei einem Gefallen eines Vorgesetzten: 部長に紹介状を書いて（　）。',
    explanationDe: 'Empfängt der Sprecher als Subjekt Hilfe von einem Höhergestellten, steht 「〜ていただいた」.',
  },
  'uc-b11-u08-01': {
    promptDe: 'Nicht-willentlicher Zweck („damit ich es nicht vergesse“): 大事な予定を忘れない（　）、メモを取った。',
    explanationDe: 'Verneinte oder nicht-intentionale Zielsätze verlangen 「〜ように」 (nicht 「ために」).',
  },
  'uc-b11-u08-02': {
    promptDe: 'Bewerte die Eignung eines Werkzeugs: このはさみは厚紙を切る（　）便利だ。',
    explanationDe: 'Wörterbuchform + 「のに」 markiert den praktischen Nutzen vor Bewertungsadjektiven wie 「便利だ」.',
  },
  'uc-b11-u09-01': {
    promptDe: 'Weise eine unmögliche Behauptung zurück („kann unmöglich sein“): 鍵を閉めたから、誰かが入れる（　）。',
    explanationDe: '「〜はずがない」 verneint eine Möglichkeit gestützt auf klare Logik.',
  },
  'uc-b11-u09-02': {
    promptDe: 'Starke logische Gewissheit („muss bestimmt lecker sein“): こんなに並んでいるのだから、おいしい（　）。',
    explanationDe: '「〜に違いない」 drückt starke Überzeugung des Sprechers aus.',
  },
  'uc-b11-u10-01': {
    promptDe: 'Quellenangabe beim Hörensagen („laut Umfrage“): 最新の調査（　）、利用者の八割が満足しているそうだ。',
    explanationDe: '「〜によると」 nennt die Quelle einer wiedergegebenen Information.',
  },
  'uc-b11-u10-02': {
    promptDe: 'Hörensagen-そうだ bei einem な-Adjektiv: あの温泉はとても静か（　）。',
    explanationDe: 'Hörensagen-「そうだ」 verlangt nach Nomen und な-Adjektiven 「だ」 → 「静かだそうだ」.',
  },
  'uc-b11-u11-01': {
    promptDe: 'Anschein-そうだ bei いい („sieht gut aus“): この靴は軽くて歩き（　）。',
    explanationDe: '「いい」 bildet unregelmäßig 「よさそうだ」 (und 「ない → なさそうだ」).',
  },
  'uc-b11-u11-02': {
    promptDe: 'Typisches Nらしい („typisch herbstlich“): やっと十月（　）涼しさになってきた。',
    explanationDe: '「N + らしい」 beschreibt typische Eigenschaften, die man von N erwartet.',
  },
  'uc-b11-u12-01': {
    promptDe: 'Externe Entscheidung („Es wurde beschlossen, dass ich versetzt werde“): 来月から名古屋支社へ転勤する（　）。',
    explanationDe: '「〜ことになった」 berichtet über ein von außen beschlossenes Ergebnis.',
  },
  'uc-b11-u12-02': {
    promptDe: 'Persönlicher Entschluss („Ich habe beschlossen aufzuhören“): 健康のために夜更かしをやめる（　）。',
    explanationDe: '「〜ことにした」 drückt den eigenen bewussten Entschluss des Sprechers aus.',
  },

  // ==================== BASELINE B1.2 (24) ====================
  'uc-b12-u01-01': {
    promptDe: 'Intransitives vs. transitives Paar: 風で窓が（　）。',
    explanationDe: '「窓が」 verlangt das intransitive Verb 「閉まる」 → 「閉まった」.',
  },
  'uc-b12-u01-02': {
    promptDe: 'Transitive Handlung mit を: 係員が照明を（　）。',
    explanationDe: '「照明を」 verlangt das transitive Verb 「消す」 → 「消した」.',
  },
  'uc-b12-u02-01': {
    promptDe: 'Absichtlicher Vorbereitungszustand: 机の上に会議の資料が（　）。',
    explanationDe: 'Transitives 「並べる + てある」 zeigt eine absichtliche vorherige Bereitstellung an.',
  },
  'uc-b12-u02-02': {
    promptDe: 'Unveränderter Zustand („bei brennendem Licht eingeschlafen“): 電気をつけた（　）、寝てしまった。',
    explanationDe: '「Verb た-Form + まま」 beschreibt einen unverändert fortbestehenden Zustand.',
  },
  'uc-b12-u03-01': {
    promptDe: 'Bis ganz zum Ende vollenden (G185): 長い小説を一晩で読み（　）。',
    explanationDe: 'ます-Stamm + 「切る」 (G185) bedeutet, eine Handlung restlos bis zum Schluss durchzuführen.',
  },
  'uc-b12-u03-02': {
    promptDe: 'Kontrafaktisches Bedauern („Hätte ich doch früher geprüft“): もっと早く確認（　）。',
    explanationDe: '「〜ばよかった」 drückt Bedauern über etwas Unterlassenes aus.',
  },
  'uc-b12-u04-01': {
    promptDe: 'Dankbarkeit für eine positive Ursache: 丁寧な地図の（　）、迷わずに着いた。',
    explanationDe: '「〜おかげで」 führt ein günstiges Ergebnis dankbar auf eine Ursache zurück.',
  },
  'uc-b12-u04-02': {
    promptDe: 'Logisches „kein Wunder“: 十年もイタリアに住んでいたのだから、料理が上手な（　）。',
    explanationDe: '「〜わけだ」 drückt eine naheliegende logische Einsicht („kein Wunder“) aus.',
  },
  'uc-b12-u05-01': {
    promptDe: 'Formelle Weiterleitung einer Mitteilung: 事務局からの連絡によると、開始は十時だ（　）。',
    explanationDe: '「〜とのことだ」 gibt eine übermittelte Nachricht formell weiter.',
  },
  'uc-b12-u05-02': {
    promptDe: 'Allgemeine Ansicht („Es heißt allgemein, dass …“): 十分な睡眠は健康に不可欠だ（　）。',
    explanationDe: '「〜と言われている」 gibt eine weit verbreitete Auffassung neutral wieder.',
  },
  'uc-b12-u06-01': {
    promptDe: 'Formelle Konzession („trotz starken Regens“): 大雨（　）、多くの市民が参加した。',
    explanationDe: '「〜にもかかわらず」 drückt eine starke Konzession („trotz“) aus.',
  },
  'uc-b12-u06-02': {
    promptDe: 'Ausgewogener zweiseitiger Kontrast: 便利な（　）、維持費が高いという欠点もある。',
    explanationDe: '「〜一方で」 stellt zwei gegensätzliche Seiten sachlich nebeneinander.',
  },
  'uc-b12-u07-01': {
    promptDe: 'Erforderlicher Nominalisierer vor dem Wahrnehmungsverb 見る: 子どもたちが公園で遊ぶ（　）を見ていた。',
    explanationDe: 'Verben direkter Wahrnehmung (「見る・聞く」) verlangen 「の」 statt 「こと」.',
  },
  'uc-b12-u07-02': {
    promptDe: 'Konzessives Echo („Schwimmen kann ich zwar, aber …“): 泳ぐ（　）が、長い距離は無理だ。',
    explanationDe: '「VことはVが」 räumt eine Tatsache oder Fähigkeit ein, bevor eine Einschränkung folgt.',
  },
  'uc-b12-u08-01': {
    promptDe: 'Unerwünschte wiederkehrende Neigung: 忙しいと野菜が不足し（　）。',
    explanationDe: 'ます-Stamm / Nomen + 「がちだ」 bezeichnet eine unerwünschte Neigung.',
  },
  'uc-b12-u08-02': {
    promptDe: 'Allmählicher fortlaufender Wandel: 伝統技術が若い世代に受け継がれ（　）。',
    explanationDe: 'ます-Stamm + 「つつある」 zeigt einen fortlaufenden, allmählichen Wandel an.',
  },
  'uc-b12-u09-01': {
    promptDe: 'Knappheitsmarker mit zwingender Verneinung: 締め切りまであと二日（　）ない。',
    explanationDe: '「しか」 steht immer mit einem verneinten Prädikat, um Knappheit zu betonen.',
  },
  'uc-b12-u09-02': {
    promptDe: 'Proportionale Steigerung („je mehr man liest …“): 本は（　）ほど面白い。',
    explanationDe: '「Vば + Vる + ほど」 drückt einen proportionalen Zusammenhang („je …, desto …“) aus.',
  },
  'uc-b12-u10-01': {
    promptDe: 'Festgelegte institutionelle Regel: ここでは靴を脱いで入る（　）。',
    explanationDe: '「〜ことになっている」 benennt eine bestehende Regel oder Gepflogenheit.',
  },
  'uc-b12-u10-02': {
    promptDe: 'Wiedergegebene Anweisung: 医師から毎日歩く（　）言われた。',
    explanationDe: '「Vる / Vない + ように言われる」 gibt eine erteilte Anweisung wieder.',
  },
  'uc-b12-u11-01': {
    promptDe: 'Abgemilderte überzeugende Frage: この手順を簡略化したほうがよい（　）。',
    explanationDe: '「〜のではないか」 wirbt höflich um Zustimmung, ohne schroff zu wirken.',
  },
  'uc-b12-u11-02': {
    promptDe: 'Unerwartetes Verhältnis („für die Lage günstig“): 駅前の（　）、家賃が手頃だ。',
    explanationDe: '「〜わりに」 drückt etwas gemessen am Maßstab Überraschendes aus.',
  },
  'uc-b12-u12-01': {
    promptDe: 'Perspektivmarker („für Lernende“): 学習者（　）、自然な例文は不可欠だ。',
    explanationDe: '「〜にとって」 ordnet eine Bewertung aus einer bestimmten Perspektive ein.',
  },
  'uc-b12-u12-02': {
    promptDe: 'Abhängigkeit von einem Faktor („variiert je nach Region“): 地域（　）、方言や食文化は大きく異なる。',
    explanationDe: '「〜によって」 drückt Unterschiede in Abhängigkeit von einem Faktor aus.',
  },

  // ==================== B27 A1.1 (6) ====================
  'uc-a11-u01-03': {
    promptDe: 'Vervollständige die höfliche Vorstellung: 「佐々木さん（　）植物園のガイドです。」 (Frau Sasaki ist Führerin im Botanischen Garten.)',
    explanationDe: 'Die Themapartikel 「は」 markiert im Satzmuster 「XはYです」 die vorgestellte Person als Thema.',
  },
  'uc-a11-u02-03': {
    promptDe: 'Vervollständige: 「それは小林さん（　）望遠鏡です。」 (Das ist Herrn Kobayashis Teleskop.)',
    explanationDe: 'Die Partikel 「の」 verbindet zwei Nomen zur Angabe von Besitz oder Zugehörigkeit (AのB = As B).',
  },
  'uc-a11-u04-03': {
    promptDe: 'Wähle die korrekte japanische Uhrzeit für „4:10 Uhr“: 「天文台のツアーは（　）に始まります。」',
    explanationDe: '4 Uhr wird immer 「よじ」 gelesen (nie よんじ/しじ), und 10 Minuten werden mit Gemination 「じゅっぷん」 ausgesprochen.',
  },
  'uc-a11-u05-03': {
    promptDe: 'Vervollständige den statischen Ortssatz: 「港の市場（　）古い時計台があります。」',
    explanationDe: 'Existenzverben (「あります／います」) verlangen 「に」 (nicht 「で」) für den statischen Standort.',
  },
  'uc-a11-u06-03': {
    promptDe: 'Frage höflich, was jemand auf dem Keramikmarkt kauft: 「陶器市で（　）買いますか。」',
    explanationDe: '「何を〜ますか」 fragt nach dem direkten Objekt eines transitiven Handlungsverbs wie 「買います」.',
  },
  'uc-a11-u07-03': {
    promptDe: 'Vervollständige den Bewegungssatz: 「来週の土曜日に松本さん（　）美術館（　）行きます。」 (Wähle das Paar für Begleitperson + Ziel.)',
    explanationDe: '「と」 markiert die Begleitperson und 「へ」 (oder 「に」) das Ziel von Bewegungsverben wie 「行きます」.',
  },

  // ==================== B27 A1.2 (6) ====================
  'uc-a12-u01-03': {
    promptDe: 'Berichte über eine abgeschlossene Handlung gestern Abend: 「きのうの夜、写真館で家族の写真を（　）。」',
    explanationDe: 'Ersetze 「〜ます」 durch 「〜ました」, um eine abgeschlossene Vergangenheitshandlung höflich auszudrücken.',
  },
  'uc-a12-u02-03': {
    promptDe: 'Sage höflich, dass der Küstenpark gestern NICHT ruhig war: 「きのうの海辺の公園は静か（　）。」',
    explanationDe: 'な-Adjektive (wie 「静か」) nutzen 「ではありませんでした」 (oder 「じゃありませんでした」) für die höfliche verneinte Vergangenheit.',
  },
  'uc-a12-u03-03': {
    promptDe: 'Wähle den natürlichen Satz für eine allabendliche Gewohnheit (kein zusätzliches に nach 毎晩):',
    explanationDe: 'Relative/wiederkehrende Zeitnomen wie 「毎朝」「毎晩」 stehen ohne die Partikel 「に」.',
  },
  'uc-a12-u06-03': {
    promptDe: 'Bestelle in der Bäckerei höflich zwei Walnussbrötchen: 「くるみパンを二つ（　）。」',
    explanationDe: '「Nomen + をください」 ist die höfliche Standardformel zum Bestellen oder Erbitten von Gegenständen.',
  },
  'uc-a12-u06-04': {
    promptDe: 'Frage nach dem Preis eines handgefertigten Holzlöffels: 「この木のスプーンは（　）ですか。」',
    explanationDe: '「いくら」 fragt nach dem Preis, während 「いくつ」 nach der Stückzahl (oder dem Alter) fragt.',
  },
  'uc-a12-u07-03': {
    promptDe: 'Beschreibe, was Kenta gerade im Gewächshaus tut: 「健太さんは今、温室でスケッチを（　）。」',
    explanationDe: '「Verb て-Form + います」 bezeichnet eine Handlung, die genau jetzt im Gange ist.',
  },

  // ==================== B27 A2.1 (11) ====================
  'uc-a21-u01-03': {
    promptDe: 'Welches Verb ist trotz der Endung -iru/-eru ein GODAN-Verb (う-Verb) und bildet die Verneinung auf 「〜らない」?',
    explanationDe: '「滑る (すべる)」 ist ein klassisches Godan-Verb (「滑らない / 滑ります」), während 「調べる・数える・借りる」 Ichidan-Verben sind.',
  },
  'uc-a21-u02-03': {
    promptDe: 'Wähle die korrekte neutrale verneinte Vergangenheit von 「便利だ (praktisch)」: 「昔の切符売り場はそんなに（　）。」',
    explanationDe: 'な-Adjektive folgen der Kopula-Konjugation: 「便利じゃなかった / 便利ではなかった」 (nie 「〜くなかった」).',
  },
  'uc-a21-u03-03': {
    promptDe: 'Vervollständige: 「登山靴のひもをしっかり結ん（　）、出発しましょう。」 (Nachdem wir die Wanderschuhe fest geschnürt haben, brechen wir auf.)',
    explanationDe: '「結ぶ」 bildet die stimmhafte て-Form 「結んで」, daher lautet das sequenzielle 「〜てから」 hier 「結んでから」.',
  },
  'uc-a21-u04-03': {
    promptDe: 'Bitte einen Kollegen höflich, den Broschürenentwurf zu prüfen: 「この案内パンフレットの下書きを確認し（　）。」',
    explanationDe: '「〜てくれませんか」 bittet das Gegenüber höflich um einen Gefallen für den Sprecher („Würden Sie … für mich tun?“).',
  },
  'uc-a21-u05-03': {
    promptDe: 'Bitte um Erlaubnis, im Ausstellungsraum mit Bleistift Notizen zu machen: 「この展示室で鉛筆でメモを取っ（　）。」',
    explanationDe: '「Verb て-Form + もいいですか」 bittet höflich um Erlaubnis („Darf ich …?“).',
  },
  'uc-a21-u06-03': {
    promptDe: 'Drücke eine regelmäßige wöchentliche Gewohnheit aus: 「吉田さんは毎週水曜日に市民プールで（　）。」',
    explanationDe: '「〜ている／〜ています」 mit regelmäßigem Zeitadverb drückt eine feste Routine oder Gewohnheit aus.',
  },
  'uc-a21-u07-03': {
    promptDe: 'Vervollständige: 「あの港町の朝市には（　）行ったことがあります。」 (Ich war schon viele Male auf dem Morgenmarkt dieser Hafenstadt.)',
    explanationDe: '「何度も」 bedeutet im bejahten Satz „viele Male“; 「一度も」 verlangt dagegen ein verneintes Prädikat.',
  },
  'uc-a21-u08-03': {
    promptDe: 'Vervollständige: 「私は古い地図を（　）が好きです。」 (Ich sammle gern alte Karten.)',
    explanationDe: 'Um auszudrücken, dass man eine Tätigkeit gern ausübt, nominalisiert man die Wörterbuchform mit 「の」 vor 「が好きです」.',
  },
  'uc-a21-u09-03': {
    promptDe: 'Vervollständige: 「この予約サイトでは席を事前に選ぶ（　）ができます。」',
    explanationDe: 'Wörterbuchform + 「ことができる」 drückt Fähigkeit oder Möglichkeit aus; 「の」 steht nicht direkt vor 「ができる」.',
  },
  'uc-a21-u10-03': {
    promptDe: 'Vervollständige die offizielle Terminankündigung: 「新しい科学館は来月十日に開館する（　）です。」',
    explanationDe: 'Grundform (oder Nomen + の) + 「予定だ／予定です」 gibt einen festgelegten Plan oder Termin an.',
  },
  'uc-a21-u11-03': {
    promptDe: 'Vervollständige die Superlativfrage: 「日本の温泉地の（　）どこが一番静かですか。」',
    explanationDe: '「Kategorie + の中で + 一番」 drückt „am …-sten innerhalb einer Gruppe“ aus.',
  },

  // ==================== B27 A2.2 (16) ====================
  'uc-a22-u01-03': {
    promptDe: 'Wähle die grammatikalisch korrekte Begründung mit 「ので」 nach einem な-Adjektiv: 「道が（　）ので、少し遠回りしましょう。」',
    explanationDe: 'Anders als 「から」 (mit 「だ」) verlangt 「ので」 nach Nomen und な-Adjektivstämmen ein 「な」 (「複雑なので」).',
  },
  'uc-a22-u02-03': {
    promptDe: 'Vervollständige: 「庭の門を開け（　）、買い物に出てしまった。」 (Ich ging einkaufen und ließ das Gartentor offen stehen.)',
    explanationDe: '「Verb た-Form + まま」 drückt aus, dass eine Handlung stattfindet, während ein früherer Zustand unverändert bleibt.',
  },
  'uc-a22-u03-03': {
    promptDe: 'Vervollständige: 「楽器のケースを片付け（　）、みんなで感想を話し合った。」',
    explanationDe: '「あとで」 folgt stets auf die た-Form (oder Nomen + の), im Gegensatz zu 「まえに」 mit der Wörterbuchform.',
  },
  'uc-a22-u04-03': {
    promptDe: 'Wähle das passende Verb, wenn der Sprecher einem Freund ein Souvenir gibt: 「私は旅行先で買ったしおりを中村さんに（　）。」',
    explanationDe: 'Gibt der Sprecher (oder seine Eigengruppe) etwas nach außen, steht zwingend 「あげる」 (nie 「くれる」).',
  },
  'uc-a22-u05-03': {
    promptDe: 'Gib den Rat, Sitzplätze frühzeitig zu reservieren: 「連休の指定席は早めに予約し（　）ですよ。」',
    explanationDe: 'Bejahte Ratschläge nutzen 「Verb た-Form + ほうがいい」 (verneinte dagegen 「ない-Form + ほうがいい」).',
  },
  'uc-a22-u06-03': {
    promptDe: 'Wähle das korrekte Verb für das Tragen von Gummistiefeln: 「青い長靴を（　）子どもが走っている。」',
    explanationDe: 'Schuhe und Kleidungsstücke für die untere Körperhälfte verlangen 「履く (履いている)」; 「着る」 steht für Ober- bzw. Ganzkörperkleidung.',
  },
  'uc-a22-u07-03': {
    promptDe: 'Vervollständige den Relativsatz vor 「小説」: 「きのう古書店で（　）小説は、装丁がとても美しかった。」',
    explanationDe: 'Ein japanischer Relativsatz vor einem Nomen steht stets in der Grundform (「見つけた小説」), nie im höflichen 「〜ました」.',
  },
  'uc-a22-u08-03': {
    promptDe: 'Gib indirekt wieder, dass der Kurator sagte, heute sei freier Eintritt: 「学芸員は、きょうは入場無料（　）言っていました。」',
    explanationDe: 'Vor zitierendem 「と言う」 verlangen Nomen und な-Adjektive die neutrale Kopula 「だ」: 「無料だと言っていました」.',
  },
  'uc-a22-u09-03': {
    promptDe: 'Drücke ein bewusstes tägliches Bemühen aus, mehr Wasser zu trinken: 「最近、仕事中でもこまめに水を（　）にしています。」',
    explanationDe: 'Willentliche Wörterbuchform + 「ようにしている」 drückt eine bewusste Gewohnheit/Anstrengung aus (im Gegensatz zum Fähigkeitswandel 「ようになる」).',
  },
  'uc-a22-u09-04': {
    promptDe: 'Vervollständige die natürliche Zustandsveränderung: 「夕立のあと、空気が見違えるほど（　）なった。」 (Nach dem Schauer wurde die Luft erfrischend kühl.)',
    explanationDe: 'い-Adjektive ändern 「い」 vor 「なる」 zu 「く」 (「涼しくなった」), während Nomen und な-Adjektive 「に」 nehmen.',
  },
  'uc-a22-u10-03': {
    promptDe: 'Vervollständige den Bedingungssatz mit einer Bitte im Hauptsatz (hier passt nur 〜たら): 「駅に着い（　）、メッセージをください。」',
    explanationDe: '「〜たら」 erlaubt Bitten, Einladungen und Aufforderungen im Hauptsatz, während 「〜と」 sie verbietet.',
  },
  'uc-a22-u10-04': {
    promptDe: 'Beschreibe ein automatisches mechanisches Ergebnis: 「この赤いレバーを手前に（　）、扉が自動で開きます。」',
    explanationDe: '「〜と」 tritt an die Grundform (「引くと」), um eine automatische oder unveränderliche Folge anzugeben.',
  },
  'uc-a22-u11-03': {
    promptDe: 'Drücke aus, ein dickes Dokument noch vor der Frist vollständig zu Ende gelesen zu haben: 「締切の前に分厚い資料を全部（　）。」',
    explanationDe: '「読む」 bildet 「読んで」; 「読んでしまった」 drückt den restlosen Abschluss einer Handlung aus.',
  },
  'uc-a22-u11-04': {
    promptDe: 'Drücke Bedauern darüber aus, einen Schirm auf der Fähre vergessen zu haben: 「フェリーの待合室に折り畳み傘を（　）。」',
    explanationDe: '「〜てしまう」 vermittelt unbeabsichtigtes Missgeschick oder Bedauern, im Gegensatz zur gezielten Vorbereitung 「〜ておく」.',
  },
  'uc-a22-u12-03': {
    promptDe: 'Vervollständige mit dem richtigen Stamm von 「甘い (süß)」: 「この黒蜜ソースは私には少し（　）すぎる。」',
    explanationDe: 'Streiche das auslautende 「い」 eines い-Adjektivs vor 「〜すぎる」 (「甘すぎる」; Ausnahme: 「よい → よすぎる」).',
  },
  'uc-a22-u12-04': {
    promptDe: 'Welcher Satz drückt eine vorsichtige 50/50-Möglichkeit („könnte verschoben werden“) aus statt einer sicheren Prognose?',
    explanationDe: '「〜かもしれない」 markiert ungewisse Möglichkeit („vielleicht“), während 「に違いない」 und 「必ず」 hohe Gewissheit ausdrücken.',
  },

  // ==================== B27 B1.1 (26) ====================
  'uc-b11-u01-03': {
    promptDe: 'Drücke aus, dass du GERADE IM BEGRIFF bist, in den Fernbus einzusteigen: 「すみません、今から高速バスに（　）ところなので、あとで折り返します。」',
    explanationDe: 'Wörterbuchform + 「ところだ」 bedeutet „gerade dabei sein zu beginnen“; 「〜ているところ」 „mitten dabei“; 「〜たところ」 „gerade eben beendet“.',
  },
  'uc-b11-u01-04': {
    promptDe: 'Sage, dass der Techniker die Projektorprüfung GERADE EBEN beendet hat: 「さっき技師が映写機の点検を（　）ところです。」',
    explanationDe: '「Verb た-Form + ところだ」 markiert den unmittelbaren Moment nach Abschluss einer Handlung.',
  },
  'uc-b11-u02-03': {
    promptDe: 'Vervollständige: 「この古いオルゴールを（　）たびに、祖父の工房を思い出す。」',
    explanationDe: '「〜たびに」 folgt auf die Wörterbuchform (oder Nomen + の) im Sinne von „jedes Mal, wenn X geschieht“.',
  },
  'uc-b11-u02-04': {
    promptDe: 'Vervollständige: 「オーケストラがリハーサルをしている（　）、停電が起きた。」',
    explanationDe: '「〜ている最中に」 hebt eine unerwartete Unterbrechung genau auf dem Höhepunkt eines Vorgangs hervor.',
  },
  'uc-b11-u03-03': {
    promptDe: 'Antworte einem Freund, der gerade sagte, er suche japanische Keramik: 「和食器を探す（　）、駅南の専門店街がいいよ。」',
    explanationDe: '「〜なら」 greift eine im Gespräch genannte Absicht oder Prämisse auf („wenn du japanisches Geschirr suchst …“).',
  },
  'uc-b11-u03-04': {
    promptDe: 'Wähle den korrekten 〜ば-Konditional von 「間に合う」: 「次の快速に（　）、開演前に着けるはずだ。」',
    explanationDe: 'Godan-Verben wechseln das letzte Zeichen von der u- zur e-Reihe + 「ば」: 「間に合う → 間に合えば」.',
  },
  'uc-b11-u04-03': {
    promptDe: 'Vervollständige den direkten Passivsatz: 「あの建築家の設計図は国内外の専門家に高く（　）。」',
    explanationDe: 'する-Verben bilden das Passiv mit 「される」; der Handelnde wird mit 「に」 markiert.',
  },
  'uc-b11-u04-04': {
    promptDe: 'Wähle das korrekte direkte Passiv von 「呼ぶ (Godan)」 in: 「司会者に名前を（　）、舞台へ上がった。」',
    explanationDe: 'Das Godan-Verb 「呼ぶ」 bildet den a-Stamm + 「れる」 → 「呼ばれる (呼ばれて)」.',
  },
  'uc-b11-u05-03': {
    promptDe: 'Welcher Satz drückt eindeutig ERLAUBNIS („jemanden tun lassen, was er wollte“) statt Zwang aus?',
    explanationDe: 'Die Kombination aus Kausativ + 「〜てあげる」 und ausdrücklichem Wunsch (「やりたがっていた」) kennzeichnet eindeutig erlaubendes „lassen“.',
  },
  'uc-b11-u05-04': {
    promptDe: 'Vervollständige den Kausativ bei einem transitiven Verb (die veranlasste Person steht mit に): 「監督は新人俳優（　）台詞を何度も練習させた。」',
    explanationDe: 'Hat das Basisverb bereits ein direktes Objekt mit 「を」 (「台詞を」), erhält die veranlasste Person 「に」, um doppeltes 「を」 zu vermeiden.',
  },
  'uc-b11-u06-03': {
    promptDe: 'Drücke aus, bei jemandem Sorge auszulösen: 「連絡が遅れて、両親をひどく（　）しまった。」',
    explanationDe: 'Bei Emotionsverben (「心配する・安心する・驚かせる」) markiert der Kausativ die empfindende Person mit 「を」.',
  },
  'uc-b11-u06-04': {
    promptDe: 'Wähle das grammatikalische Kausativ-Passiv von 「待つ (warten)」: 「窓口で一時間近く（　）、すっかり疲れた。」',
    explanationDe: 'Godan-Verben (außer auf -す) bilden 「待たせられる」 oder verkürzt 「待たされる (待たされて)」.',
  },
  'uc-b11-u07-03': {
    promptDe: 'Vervollständige, wenn der Sprecher dem Nachbarskind die Fahrradkette repariert: 「私は近所の小学生の自転車のチェーンを（　）。」',
    explanationDe: '「〜てあげる」 steht, wenn der Sprecher jemand anderem einen Gefallen tut (gegenüber Vorgesetzten direkt zu vermeiden).',
  },
  'uc-b11-u07-04': {
    promptDe: 'Welcher Satz verwendet 「〜てあげる」 korrekt ohne umgekehrte Sprecherperspektive?',
    explanationDe: '「〜てあげる」 darf nicht verwendet werden, wenn der Sprecher selbst Empfänger ist (dafür steht 「〜てくれる」).',
  },
  'uc-b11-u08-03': {
    promptDe: 'Vervollständige den willentlichen Finalsatz mit gleichem Subjekt: 「独立して自分のパン屋を開く（　）、毎朝四時に起きて修行している。」',
    explanationDe: 'Willentliche Handlung bei gleichem Subjekt verlangt Wörterbuchform + 「ために」 („um zu eröffnen“).',
  },
  'uc-b11-u08-04': {
    promptDe: 'Vervollständige mit einem nominalen Ziel: 「地域防災（　）、町内会で避難経路図を作り直した。」',
    explanationDe: 'Nach einem Nomen steht für Zweck oder Nutznießer 「Nomen + のために」 („für den örtlichen Katastrophenschutz“).',
  },
  'uc-b11-u09-03': {
    promptDe: 'Vervollständige die begründete Erwartung: 「先ほど宅配便の配達通知が届いたから、荷物はもう玄関先に届いている（　）。」',
    explanationDe: '「〜はずだ」 zieht eine begründete Schlussfolgerung aus konkreten Anhaltspunkten (der Zustellbenachrichtigung).',
  },
  'uc-b11-u09-04': {
    promptDe: 'Drücke eine ursprüngliche Erwartung aus, die sich nicht erfüllte: 「フェリーは正午に出港する（　）が、濃霧で一時間遅れた。」',
    explanationDe: '「〜はずだった」 bezeichnet eine frühere Erwartung, die in der Realität anders ausging.',
  },
  'uc-b11-u10-03': {
    promptDe: 'Gib wieder, was dir das Bahnhofspersonal vorhin sagte: 「駅員さんは、次の特急は三番線から発車する（　）。」',
    explanationDe: '「Grundform-Satz + と言っていた」 gibt die frühere Aussage einer bestimmten Person wieder.',
  },
  'uc-b11-u10-04': {
    promptDe: 'Vervollständige den Hörensagen-Bericht aus der Lokalzeitung: 「地元紙によると、今年の花火大会は会場が変更になる（　）。」',
    explanationDe: 'Hörensagen-「そうだ」 folgt auf die vollständige Grundform (「変更になるそうだ」) und passt zu 「〜によると」.',
  },
  'uc-b11-u11-03': {
    promptDe: 'Vervollständige die direkte Sinnesvermutung: 「台所から香ばしい匂いがする。母がごま油で何か炒めている（　）。」',
    explanationDe: '「〜ようだ」 (umgangssprachlich 「〜みたいだ」) drückt eine Vermutung auf Basis direkter Sinneswahrnehmung aus.',
  },
  'uc-b11-u11-04': {
    promptDe: 'Wähle den korrekten Anschluss von 「らしい」 an ein Nomen: 「新しく赴任した館長は、元海洋学者（　）。」',
    explanationDe: '「らしい」 tritt ohne 「だ」 oder 「な」 direkt an Nomen und な-Adjektivstämme (「元海洋学者らしい」).',
  },
  'uc-b11-u11-05': {
    promptDe: 'Vervollständige den bildhaften Vergleich: 「霧に包まれた湖面は、まるで鏡（　）静かだった。」',
    explanationDe: 'Vor einem Adjektiv oder Verb steht 「Nomen + のように」 adverbial als Vergleich („still wie ein Spiegel“).',
  },
  'uc-b11-u12-03': {
    promptDe: 'Drücke eine staatsbürgerliche Pflicht aus: 「公共の登山道では、自分のゴミは必ず持ち帰る（　）。」',
    explanationDe: '「Wörterbuchform + べきだ」 drückt moralische, gesellschaftliche oder vernünftige Pflicht („sollte / gehört sich“) aus.',
  },
  'uc-b11-u12-04': {
    promptDe: 'Drücke eine eigene persönliche Entscheidung aus: 「よく考えた末、来春から地方の支社で働く（　）。」',
    explanationDe: '「〜ことにした / 〜ことに決めた」 bezeichnet den eigenen Entschluss, während 「〜ことになった」 externe Beschlüsse nennt.',
  },
  'uc-b11-u12-05': {
    promptDe: 'Berichte über einen offiziellen Ausschussbeschluss: 「審査委員会の協議の結果、今年の展示は二週間延長される（　）。」',
    explanationDe: '「〜ことになった」 berichtet über eine Entscheidung von Organisationen, Gruppen oder äußeren Umständen.',
  },

  // ==================== B27 B1.2 (26) ====================
  'uc-b12-u01-03': {
    promptDe: 'Vervollständige mit dem intransitiven Verb passend zur Subjektpartikel 「が」: 「強い海風で、テラスの鉢植えが（　）。」',
    explanationDe: 'Bei der Subjektpartikel 「が」 für ein spontanes Ereignis steht intransitives 「倒れた」 (nicht transitives 「倒した」).',
  },
  'uc-b12-u01-04': {
    promptDe: 'Wähle das korrekte transitive Verb für eine bewusste Handlung mit 「を」: 「実験が終わったら、すぐにバーナーの火を（　）ください。」',
    explanationDe: '「消す (消して)」 ist das transitive Gegenstück zu intransitivem 「消える」 und verlangt die Objektpartikel 「を」.',
  },
  'uc-b12-u02-03': {
    promptDe: 'Beschreibe Broschüren, die vom Personal gezielt auf dem Empfangstisch bereitgelegt wurden: 「受付のテーブルには、多言語の案内図がきれいに（　）。」',
    explanationDe: 'Transitives 「並べる」 + 「てある」 betont, dass jemand die Karten absichtlich im Voraus zweckgerichtet ausgelegt hat.',
  },
  'uc-b12-u02-04': {
    promptDe: 'Vervollständige: 「停電に備えて、非常用の懐中電灯が電池を入れて（　）。」',
    explanationDe: '「置いてある」 drückt einen für den Bedarfsfall gezielt vorbereiteten Zustand aus.',
  },
  'uc-b12-u03-03': {
    promptDe: 'Beschreibe einen halb fertigen Brief, der noch auf dem Schreibtisch liegt: 「机の上に、途中で（　）手紙が残っていた。」',
    explanationDe: '「ます-Stamm + かける」 bezeichnet eine begonnene, aber abgebrochene Handlung oder etwas, das beinahe geschehen wäre.',
  },
  'uc-b12-u03-04': {
    promptDe: 'Vervollständige: 「急な坂道で足が滑り、危うく転び（　）。」 (Ich rutschte am steilen Hang aus und wäre beinahe gestürzt.)',
    explanationDe: '「転びかけた」 bedeutet „war kurz davor hinzufallen / wäre fast gestürzt“.',
  },
  'uc-b12-u04-03': {
    promptDe: 'Vervollständige den Satz mit negativer Ursache: 「深夜の急なシステム更新の（　）、朝の予約画面が一時開けなかった。」',
    explanationDe: 'Verwende 「せいで」 für unerwünschte Ursachen und 「おかげで」 ausschließlich für positive/dankbare Folgen.',
  },
  'uc-b12-u04-04': {
    promptDe: 'Vervollständige die logische Folgerung: 「彼は五年間も京都の老舗で修行していたのか。道理で出汁の引き方が丁寧な（　）。」',
    explanationDe: '「〜わけだ」 drückt „kein Wunder / das erklärt es“ als logische Einsicht aus bekannten Fakten aus.',
  },
  'uc-b12-u05-03': {
    promptDe: 'Gib eine Nachricht weiter, die du von Nachbarn gehört hast: 「旧校舎の講堂は来年、地域図書館として改装される（　）。」',
    explanationDe: '「Grundform-Satz + という話だ」 gibt Informationen oder Pläne, von denen man gehört hat, neutral weiter.',
  },
  'uc-b12-u05-04': {
    promptDe: 'Gib eine allgemein anerkannte historische Auffassung wieder: 「この石橋は江戸時代後期に架けられた（　）。」',
    explanationDe: '「〜と言われている」 gibt allgemeine Überlieferung oder herrschende Meinung („soll … worden sein“) wieder.',
  },
  'uc-b12-u06-03': {
    promptDe: 'Vervollständige mit dem richtigen Anschluss nach einem な-Adjektiv: 「せっかく駅近で（　）のに、その商店街は人通りが少なかった。」',
    explanationDe: '「のに」 verlangt nach Nomen und な-Adjektivstämmen 「な」 (「便利なのに」) und drückt Verwunderung oder Enttäuschung aus.',
  },
  'uc-b12-u06-04': {
    promptDe: 'Welcher Satz verwendet 「のに」 grammatikalisch korrekt (ohne Bitte oder Befehl im Hauptsatz)?',
    explanationDe: '「〜のに」 drückt einen faktisch-wertenden Gegensatz aus und verträgt keine Befehle, Einladungen oder Bitten im Hauptsatz.',
  },
  'uc-b12-u07-03': {
    promptDe: 'Fasse die praktische Bedeutung eines Aushangs zusammen: 「『当日券なし』という掲示は、事前予約が必須だ（　）。」',
    explanationDe: '「〜ということだ」 fasst zusammen oder deutet, was eine frühere Aussage bzw. Tatsache bedeutet.',
  },
  'uc-b12-u07-04': {
    promptDe: 'Wähle den korrekten Nominalisierer vor Entscheidungs-/Fähigkeitsprädikaten: 「毎週末に地元の農園を手伝う（　）にした。」',
    explanationDe: 'Feste Wendungen für Entscheidung, Fähigkeit und Erfahrung (「〜ことにする」「〜ことができる」「〜ことがある」) verlangen zwingend 「こと」.',
  },
  'uc-b12-u08-03': {
    promptDe: 'Beschreibe das achtlose Anlassen der Studiobeleuchtung über Nacht: 「誰かがアトリエの照明を朝まで（　）にして帰ったらしい。」',
    explanationDe: '「ます-Stamm + っぱなし」 kritisiert, dass ein Zustand achtlos nicht zurückgesetzt wurde.',
  },
  'uc-b12-u08-04': {
    promptDe: 'Vervollständige den Satz über die trockene Winterluft: 「暖房を強くすると、室内の空気は乾燥（　）。」',
    explanationDe: '「Nomen / ます-Stamm + がちだ」 bezeichnet eine häufige oder unerwünschte Neigung („neigt leicht zu“).',
  },
  'uc-b12-u09-03': {
    promptDe: 'Vervollständige: 「試験直前なのに、弟は動画を（　）いて、まったく復習しない。」',
    explanationDe: '「Verb て-Form + ばかりいる」 kritisiert einseitige Wiederholung (im Gegensatz zu 「見たばかり」 = „gerade erst gesehen“).',
  },
  'uc-b12-u09-04': {
    promptDe: 'Drücke eine stetig fortschreitende Entwicklung in eine Richtung aus: 「空き家が増え続け、山の集落は静かになる（　）。」',
    explanationDe: '「Wörterbuchform + ばかりだ」 (besonders mit Veränderungsverben) bedeutet „schreitet unaufhaltsam weiter voran“.',
  },
  'uc-b12-u10-03': {
    promptDe: 'Vervollständige: 「橋の老朽化が深刻なため、来月から通行止めに（　）得ない。」 (Wähle die unregelmäßige する-Form.)',
    explanationDe: '「〜ざるを得ない」 folgt auf den ない-Stamm, mit der zwingenden unregelmäßigen Form 「する → せざるを得ない」.',
  },
  'uc-b12-u10-04': {
    promptDe: 'Nenne eine bestehende Archivregel: 「この資料室では、原本の撮影は事前に許可を取る（　）。」',
    explanationDe: '「〜ことになっている」 benennt eine institutionelle Vorschrift, Gepflogenheit oder feste Regelung.',
  },
  'uc-b12-u11-03': {
    promptDe: 'Schränke eine bescheidene Aussage ein: 「自宅で焙煎する（　）、小さな手網で少量焼く程度ですよ。」',
    explanationDe: '「〜といっても」 erkennt eine Bezeichnung an, schränkt aber sofort übertriebene Erwartungen ein.',
  },
  'uc-b12-u11-04': {
    promptDe: 'Milde ein Argument in einer Diskussion ab: 「初心者向けの説明会を別枠で設けたほうが分かりやすい（　）。」',
    explanationDe: '「〜のではないか」 trägt eine Ansicht diplomatisch vor („wäre es nicht womöglich besser, …?“).',
  },
  'uc-b12-u11-05': {
    promptDe: 'Welcher Satz verwendet 「〜といっても」 korrekt für eine REALE (bereits eingetretene) Tatsache statt für eine bloße Annahme?',
    explanationDe: '「〜といっても」 schränkt eine reale Tatsache ein (Renovierung abgeschlossen, aber nur teilweise geöffnet); Hypothesen verlangen 「〜としても」.',
  },
  'uc-b12-u12-03': {
    promptDe: 'Vervollständige den Satz über Stellungnahmen zu einem Plan: 「新しい駐輪場計画（　）、近隣住民から多くの意見が寄せられた。」',
    explanationDe: '「〜に対して」 markiert das Ziel, auf das sich Meinungen, Haltungen oder Handlungen richten (oder stellt zwei Seiten gegenüber).',
  },
  'uc-b12-u12-04': {
    promptDe: 'Drücke Wertschätzung aus einer bestimmten Perspektive aus: 「長年この港で働いてきた漁師たち（　）、灯台はかけがえのない存在だ。」',
    explanationDe: '「〜にとって」 führt den Standpunkt ein, aus dem eine Bewertung („unersetzlich / wichtig / schwierig“) gilt.',
  },
  'uc-b12-u12-05': {
    promptDe: 'Welcher Satz verwendet 「〜にとって」 korrekt zusammen mit einem wertenden Prädikat?',
    explanationDe: '「〜にとって」 verlangt ein wertendes Urteil (「欠かせない・大切だ・負担だ」), niemals ein einfaches Handlungsverb.',
  },
};
