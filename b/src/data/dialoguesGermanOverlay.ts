import type { UnitDialogueGermanOverlay } from '../utils/localePacks';

/**
 * Complete German localization overlay for all 20 preserved A1 unit mini-dialogues (a11-u01..a12-u10).
 */
export const UNIT_DIALOGUES_GERMAN_OVERLAY: Record<string, UnitDialogueGermanOverlay> = {
  'a11-u01': {
    titleDe: 'Begrüßung eines neuen Nachbarn',
    settingDe: 'Am Morgen im Eingangsbereich eines Wohnhauses in Tokio.',
    speakersDe: ['佐藤 (Sato)', 'ミラー (Miller)', '佐藤 (Sato)', 'ミラー (Miller)'],
    lineTranslationsDe: [
      'Guten Morgen. Ich bin Sato.',
      'Guten Morgen. Sehr erfreut. Ich bin Miller.',
      'Sind Sie Student, Herr Miller?',
      'Nein, ich bin kein Student. Ich bin Büroangestellter. Freut mich sehr, Sie kennenzulernen.',
    ],
    questionDe: 'Welchen Beruf hat Herr Miller?',
    optionsDe: [
      'Er ist Universitätsstudent',
      'Er ist Büroangestellter (会社員)',
      'Er ist Lehrer',
    ],
    explanationDe:
      'Miller sagt 「学生ではありません。会社員です。」 („Ich bin kein Student. Ich bin Büroangestellter.“).',
  },
  'a11-u02': {
    titleDe: 'Am Lerntisch',
    settingDe: 'Zwei Kursteilnehmende prüfen Gegenstände auf einem Klassenzimmertisch.',
    speakersDe: ['田中 (Tanaka)', 'アンナ (Anna)', '田中 (Tanaka)', 'アンナ (Anna)'],
    lineTranslationsDe: [
      'Entschuldigung, ist das Ihr Wörterbuch?',
      'Nein, das ist nicht mein Wörterbuch. Es gehört der Lehrkraft.',
      'Ach so. Gehört dieses Japanisch-Notizbuch auch der Lehrkraft?',
      'Nein, das Notizbuch dort gehört mir. Vielen Dank.',
    ],
    questionDe: 'Wem gehört das Japanisch-Notizbuch auf dem Tisch?',
    optionsDe: [
      'Es gehört der Lehrkraft',
      'Es gehört Anna',
      'Es gehört Tanaka',
    ],
    explanationDe:
      'Anna antwortet 「そのノートは私のです。」 („Das Notizbuch dort gehört mir.“).',
  },
  'a11-u03': {
    titleDe: 'Orientierung im Kaufhaus',
    settingDe: 'Ein Kunde fragt eine Verkäuferin nach dem Weg im Kaufhaus.',
    speakersDe: ['客 (Kunde)', '店員 (Verkäuferin)', '客 (Kunde)', '店員 (Verkäuferin)'],
    lineTranslationsDe: [
      'Entschuldigung, wo sind die Toiletten?',
      'Die Toiletten sind dort drüben, neben dem Aufzug.',
      'Ist die Buchhandlung auch auf dieser Etage?',
      'Nein, hier ist das Erdgeschoss (1. Stock). Die Buchhandlung ist im 3. Stock.',
    ],
    questionDe: 'Wo befindet sich die Buchhandlung?',
    optionsDe: [
      'Neben dem Aufzug im 1. Stock',
      'Im 3. Stock (三階)',
      'Gegenüber vom Bahnhof',
    ],
    explanationDe:
      'Die Verkäuferin sagt 「本屋は三階です。」 („Die Buchhandlung ist im 3. Stock.“).',
  },
  'a11-u04': {
    titleDe: 'Öffnungszeiten der Bibliothek',
    settingDe: 'Zwei Studierende prüfen die Öffnungszeiten der Stadtbibliothek.',
    speakersDe: ['健太 (Kenta)', '美咲 (Misaki)', '健太 (Kenta)', '美咲 (Misaki)'],
    lineTranslationsDe: [
      'Wie spät ist es jetzt?',
      'Es ist halb neun morgens.',
      'Von wann bis wann hat die Bibliothek geöffnet?',
      'Von 9:00 bis 19:00 Uhr. Montags ist geschlossen.',
    ],
    questionDe: 'Wann öffnet die Bibliothek?',
    optionsDe: [
      'Um 8:30 Uhr',
      'Um 9:00 Uhr (九時から)',
      'Um 19:00 Uhr',
    ],
    explanationDe:
      'Misaki erklärt 「九時から午後七時までです。」 („Von 9:00 bis 19:00 Uhr.“).',
  },
  'a11-u05': {
    titleDe: 'Ein ruhiger Park nahe dem Bahnhof',
    settingDe: 'Ein Gespräch darüber, was sich in einem Park in der Nachbarschaft befindet.',
    speakersDe: ['高橋 (Takahashi)', 'リー (Lee)', '高橋 (Takahashi)', 'リー (Lee)'],
    lineTranslationsDe: [
      'Vor dem Bahnhof gibt es einen großen Park, nicht wahr?',
      'Ja. Im Park gibt es auch einen hübschen Teich.',
      'Ist dort drüben ein weißer Hund?',
      'Nein, dort ist kein Hund. Unter dem Baum sind zwei Katzen.',
    ],
    questionDe: 'Welche Tiere befinden sich unter dem Baum im Park?',
    optionsDe: [
      'Ein weißer Hund',
      'Zwei Katzen (猫が二匹)',
      'Niemand ist im Park',
    ],
    explanationDe:
      'Lee sagt 「木の下に猫が二匹います。」 („Unter dem Baum sind zwei Katzen.“).',
  },
  'a11-u06': {
    titleDe: 'Frühstücksroutine am Morgen',
    settingDe: 'Kollegen unterhalten sich beim Morgenkaffee über ihr Frühstück.',
    speakersDe: ['山本 (Yamamoto)', 'エマ (Emma)', '山本 (Yamamoto)', 'エマ (Emma)'],
    lineTranslationsDe: [
      'Was essen Sie jeden Morgen?',
      'Ich esse Brot und Eier. Und ich trinke Kaffee.',
      'Lesen Sie morgens die Zeitung?',
      'Nein, ich lese keine Zeitung. Ich höre Musik.',
    ],
    questionDe: 'Was macht Emma morgens, statt die Zeitung zu lesen?',
    optionsDe: [
      'Sie sieht fern',
      'Sie hört Musik (音楽を聞きます)',
      'Sie schreibt Briefe',
    ],
    explanationDe:
      'Emma sagt 「新聞は読みません。音楽を聞きます。」 („Ich lese keine Zeitung. Ich höre Musik.“).',
  },
  'a11-u07': {
    titleDe: 'Wochenendausflug nach Kyoto',
    settingDe: 'Gespräch über Reisepläne für einen Ausflug nach Kyoto am Sonntag.',
    speakersDe: ['鈴木 (Suzuki)', 'ダニエル (Daniel)', '鈴木 (Suzuki)', 'ダニエル (Daniel)'],
    lineTranslationsDe: [
      'Wohin fahren Sie am Sonntag?',
      'Ich fahre mit einem Freund nach Kyoto.',
      'Fahren Sie mit dem Bus?',
      'Nein, ich fahre mit dem Zug. Um 21 Uhr komme ich wieder nach Hause.',
    ],
    questionDe: 'Wie reist Daniel nach Kyoto?',
    optionsDe: [
      'Allein mit dem Bus',
      'Mit dem Zug zusammen mit einem Freund (友達と電車で)',
      'Mit dem Fahrrad',
    ],
    explanationDe:
      'Daniel sagt, er fahre mit einem Freund (友達と) und mit dem Zug (電車で行きます).',
  },
  'a11-u08': {
    titleDe: 'Japanisch lernen nach der Arbeit',
    settingDe: 'Zwei Bekannte sprechen über Mittagspause und Lerngewohnheiten.',
    speakersDe: ['中村 (Nakamura)', 'ソフィア (Sofia)', '中村 (Nakamura)', 'ソフィア (Sofia)'],
    lineTranslationsDe: [
      'Wo essen Sie normalerweise zu Mittag?',
      'Ich esse in der Firmenkantine. Manchmal esse ich auch in einem Café.',
      'Lernen Sie jeden Tag zu Hause Japanisch?',
      'Ja, ich lerne jeden Abend eine Stunde lang.',
    ],
    questionDe: 'Wo isst Sofia normalerweise zu Mittag?',
    optionsDe: [
      'Jeden Tag zu Hause',
      'In der Firmenkantine (会社の食堂で)',
      'In der Bibliothek',
    ],
    explanationDe:
      'Sofia antwortet 「会社の食堂で食べます。」 („Ich esse in der Firmenkantine.“).',
  },
  'a11-u09': {
    titleDe: 'Einen neuen Ramen-Laden ausprobieren',
    settingDe: 'Zwei Freunde unterhalten sich an einem kalten Tag vor einem neuen Ramen-Laden.',
    speakersDe: ['伊藤 (Ito)', 'レオ (Leo)', '伊藤 (Ito)', 'レオ (Leo)'],
    lineTranslationsDe: [
      'Heute ist es sehr kalt, nicht wahr?',
      'Ja. Schmecken die Ramen in jenem neuen Laden dort?',
      'Ja, sie sind sehr lecker. Und sie sind nicht teuer.',
      'Das klingt gut. Heiße Ramen sind wunderbar.',
    ],
    questionDe: 'Wie beschreibt Ito die Ramen im neuen Laden?',
    optionsDe: [
      'Teuer und klein',
      'Sehr lecker und nicht teuer (おいしくて高くない)',
      'Kalt und süß',
    ],
    explanationDe:
      'Ito sagt 「とてもおいしいですよ。そして高くないです。」 („Sehr lecker, und sie sind nicht teuer.“).',
  },
  'a11-u10': {
    titleDe: 'Lieblingsmusik und Sport am Wochenende',
    settingDe: 'Zwei Kursteilnehmende lernen die Hobbys des jeweils anderen kennen.',
    speakersDe: ['小林 (Kobayashi)', 'マリア (Maria)', '小林 (Kobayashi)', 'マリア (Maria)'],
    lineTranslationsDe: [
      'Welche Art von Musik mögen Sie, Maria?',
      'Ich mag ruhige Musik. Ich mag auch Klavier.',
      'Mögen Sie auch Sport?',
      'Ich mag Tennis, aber ich bin nicht besonders gut darin.',
    ],
    questionDe: 'Was sagt Maria über Tennis?',
    optionsDe: [
      'Sie mag kein Tennis',
      'Sie mag Tennis, ist aber noch nicht sehr gut darin',
      'Sie ist professionelle Tennislehrerin',
    ],
    explanationDe:
      'Maria erklärt 「テニスが好きですが、あまり上手ではありません。」 („Ich mag Tennis, bin aber nicht besonders gut darin.“).',
  },
  'a12-u01': {
    titleDe: 'Gespräch über das letzte Wochenende',
    settingDe: 'Montagmorgen-Gespräch im Büro.',
    speakersDe: ['加藤 (Kato)', 'ベン (Ben)', '加藤 (Kato)', 'ベン (Ben)'],
    lineTranslationsDe: [
      'Sind Sie gestern irgendwohin gegangen?',
      'Ja, ich war mit einem Freund im Kunstmuseum. Und wir haben uns Fotografien angesehen.',
      'Haben Sie abends auswärts zu Abend gegessen?',
      'Nein, ich habe nicht auswärts gegessen. Ich habe zu Hause Curry gekocht.',
    ],
    questionDe: 'Was hat Ben gestern zum Abendessen gemacht?',
    optionsDe: [
      'Er aß in einem Restaurant nahe dem Museum',
      'Er kochte zu Hause Curry (家でカレーを作りました)',
      'Er hat nicht zu Abend gegessen',
    ],
    explanationDe:
      'Ben sagt 「外では食べませんでした。家でカレーを作りました。」 („Ich habe nicht auswärts gegessen. Ich habe zu Hause Curry gekocht.“).',
  },
  'a12-u02': {
    titleDe: 'Eindrücke von einem Sommerfest',
    settingDe: 'Ein Freund fragt, wie das örtliche Sommerfest war.',
    speakersDe: ['吉田 (Yoshida)', 'ハンナ (Hanna)', '吉田 (Yoshida)', 'ハンナ (Hanna)'],
    lineTranslationsDe: [
      'Wie war das Fest letzte Woche?',
      'Es war sehr lebhaft. Und es hat viel Spaß gemacht.',
      'War das Wetter auch gut?',
      'Tagsüber war es etwas heiß, aber abends war es angenehm kühl.',
    ],
    questionDe: 'Wie war das Wetter während des Fests am Abend?',
    optionsDe: [
      'Regnerisch und kalt',
      'Angenehm kühl (夜は涼しかったです)',
      'Die ganze Nacht sehr heiß',
    ],
    explanationDe:
      'Hanna sagt 「昼は少し暑かったですが、夜は涼しかったです。」 („Tagsüber war es etwas heiß, aber abends kühl.“).',
  },
  'a12-u03': {
    titleDe: 'Ein voller Morgenplan',
    settingDe: 'Austausch über die tägliche Morgenroutine vor dem Arbeitsweg.',
    speakersDe: ['松本 (Matsumoto)', 'オリビア (Olivia)', '松本 (Matsumoto)', 'オリビア (Olivia)'],
    lineTranslationsDe: [
      'Um wie viel Uhr stehen Sie jeden Morgen auf?',
      'Ich stehe um 6 Uhr auf und gehe im Park spazieren.',
      'Und was machen Sie danach?',
      'Ich dusche, frühstücke und verlasse um 8 Uhr das Haus.',
    ],
    questionDe: 'Was tut Olivia direkt nach dem Aufstehen um 6 Uhr?',
    optionsDe: [
      'Sie fährt sofort zur Arbeit',
      'Sie geht im Park spazieren (公園を散歩します)',
      'Sie sieht fern',
    ],
    explanationDe:
      'Olivia sagt 「六時に起きて、公園を散歩します。」 („Ich stehe um 6 Uhr auf und gehe im Park spazieren.“).',
  },
  'a12-u04': {
    titleDe: 'Im Unterricht um Hilfe bitten',
    settingDe: 'Ein Student bittet die Japanischlehrkraft um Hilfe bei einem Kanji.',
    speakersDe: ['学生 (Student)', '先生 (Lehrkraft)', '学生 (Student)', '先生 (Lehrkraft)'],
    lineTranslationsDe: [
      'Entschuldigen Sie, haben Sie kurz einen Moment Zeit?',
      'Ja, gerne. Haben Sie eine Frage zu dieser Seite?',
      'Ja. Bitte erklären Sie mir, wie man dieses Kanji liest.',
      'Gern. Schreiben Sie hier die Furigana hin. Ich lese es noch einmal langsam vor.',
    ],
    questionDe: 'Worum bittet der Student die Lehrkraft?',
    optionsDe: [
      'Das Fenster zu schließen',
      'Die Lesung eines Kanji zu erklären (漢字の読み方を教えてください)',
      'Ein Wörterbuch auszuleihen',
    ],
    explanationDe:
      'Der Student bittet 「この漢字の読み方を教えてください。」 („Bitte erklären Sie mir die Lesung dieses Kanji.“).',
  },
  'a12-u05': {
    titleDe: 'Pläne für Samstag schmieden',
    settingDe: 'Zwei Freunde verabreden sich für einen gemeinsamen Kinobesuch.',
    speakersDe: ['井上 (Inoue)', 'ルーカス (Lucas)', '井上 (Inoue)', 'ルーカス (Lucas)'],
    lineTranslationsDe: [
      'Wollen wir diesen Samstag zusammen einen Film ansehen?',
      'Gute Idee! Gehen wir auf jeden Fall.',
      'Wann und wo sollen wir uns treffen?',
      'Treffen wir uns um 14 Uhr am Nordausgang des Bahnhofs.',
    ],
    questionDe: 'Wo und wann verabreden sich Inoue und Lucas?',
    optionsDe: [
      'Um 14 Uhr am Nordausgang des Bahnhofs (二時に駅の北口で)',
      'Um 18 Uhr im Kino',
      'Am Sonntagmorgen im Café',
    ],
    explanationDe:
      'Lucas schlägt vor 「二時に駅の北口で会いましょう。」 („Treffen wir uns um 14 Uhr am Nordausgang des Bahnhofs.“).',
  },
  'a12-u06': {
    titleDe: 'Mittagessen im Café bestellen',
    settingDe: 'Bestellung von Sandwiches und Getränken in einem Café in der Nachbarschaft.',
    speakersDe: ['店員 (Bedienung)', '客 (Gast)', '店員 (Bedienung)', '客 (Gast)'],
    lineTranslationsDe: [
      'Herzlich willkommen. Haben Sie schon gewählt?',
      'Ja. Bitte ein Sandwich und zwei Tassen heißen Kaffee.',
      'Sehr gern. Das macht insgesamt 1.200 Yen.',
      'Mit Karte, bitte.',
    ],
    questionDe: 'Was hat der Gast bestellt?',
    optionsDe: [
      'Zwei Sandwiches und einen Tee',
      'Ein Sandwich und zwei Tassen heißen Kaffee',
      'Drei Kuchen und Wasser',
    ],
    explanationDe:
      'Der Gast bestellt 「サンドイッチを一つとホットコーヒーを二杯ください。」 („Ein Sandwich und zwei Tassen heißen Kaffee, bitte.“).',
  },
  'a12-u07': {
    titleDe: 'Ein Telefonat an einem regnerischen Nachmittag',
    settingDe: 'Zwei Freunde telefonieren, während einer auf den Bus wartet.',
    speakersDe: ['木村 (Kimura)', 'サラ (Sara)', '木村 (Kimura)', 'サラ (Sara)'],
    lineTranslationsDe: [
      'Hallo, wo bist du gerade?',
      'Ich warte gerade vor dem Bahnhof auf den Bus.',
      'Regnet es draußen schon?',
      'Ja, es regnet. Aber ich habe einen Regenschirm dabei, also ist alles in Ordnung.',
    ],
    questionDe: 'Was macht Sara gerade?',
    optionsDe: [
      'Sie spaziert ohne Schirm im Park',
      'Sie wartet vor dem Bahnhof auf den Bus (バスを待っています)',
      'Sie kocht zu Hause',
    ],
    explanationDe:
      'Sara sagt 「今、駅の前でバスを待っています。」 („Ich warte gerade vor dem Bahnhof auf den Bus.“).',
  },
  'a12-u08': {
    titleDe: 'Wünsche für die Sommerferien',
    settingDe: 'Freunde sprechen darüber, was sie in den nächsten Ferien unternehmen möchten.',
    speakersDe: ['林 (Hayashi)', 'ノア (Noah)', '林 (Hayashi)', 'ノア (Noah)'],
    lineTranslationsDe: [
      'Wohin möchten Sie in den nächsten Ferien reisen?',
      'Ich möchte nach Hokkaido fahren. Ich möchte leckeres Sushi essen.',
      'Das klingt toll. Ich hätte gern eine neue Kamera.',
      'Dann gehen wir am Samstag zusammen in ein Kamerageschäft schauen.',
    ],
    questionDe: 'Welchen Gegenstand wünscht sich Hayashi?',
    optionsDe: [
      'Ein neues Fahrrad',
      'Eine neue Kamera (新しいカメラが欲しい)',
      'Eine Zugfahrkarte',
    ],
    explanationDe:
      'Hayashi sagt 「私は新しいカメラが欲しいです。」 („Ich hätte gern eine neue Kamera.“).',
  },
  'a12-u09': {
    titleDe: 'Heute früher nach Hause gehen',
    settingDe: 'Am späten Nachmittag erklärt jemand eine Planänderung.',
    speakersDe: ['斎藤 (Saito)', 'クララ (Clara)', '斎藤 (Saito)', 'クララ (Clara)'],
    lineTranslationsDe: [
      'Gehen Sie heute schon nach Hause?',
      'Ja, da es morgen früh losgeht, gehe ich heute früher heim.',
      'Was steht morgen an?',
      'Da ich einen Japanischtest habe, wiederhole ich heute Abend zu Hause.',
    ],
    questionDe: 'Warum geht Clara früher nach Hause und lernt heute Abend?',
    optionsDe: [
      'Weil sie morgen einen Japanischtest hat (日本語のテストがありますから)',
      'Weil der Zug früher endet',
      'Weil ein Freund zu Besuch kommt',
    ],
    explanationDe:
      'Clara erklärt 「日本語のテストがありますから、今晩家で復習します。」 („Weil ich einen Japanischtest habe, wiederhole ich heute Abend zu Hause.“).',
  },
  'a12-u10': {
    titleDe: 'Lieblingsjahreszeit und japanisches Essen',
    settingDe: 'Vergleich von Jahreszeiten und Lieblingsgerichten in Japan.',
    speakersDe: ['山口 (Yamaguchi)', 'アレックス (Alex)', '山口 (Yamaguchi)', 'アレックス (Alex)'],
    lineTranslationsDe: [
      'Was mögen Sie lieber, Frühling oder Herbst?',
      'Ich mag den Herbst lieber, weil das Herbstlaub wunderschön ist.',
      'Welches japanische Gericht mögen Sie am liebsten?',
      'Tempura mag ich am allerliebsten.',
    ],
    questionDe: 'Welche Jahreszeit bevorzugt Alex und welches ist sein Lieblingsgericht?',
    optionsDe: [
      'Frühling und Ramen',
      'Herbst und Tempura (秋のほうが好き・てんぷらが一番好き)',
      'Winter und Curry',
    ],
    explanationDe:
      'Alex sagt 「秋のほうが好きです」 („Ich mag den Herbst lieber“) und 「てんぷらが一番好きです」 („Tempura mag ich am liebsten“).',
  },
};
