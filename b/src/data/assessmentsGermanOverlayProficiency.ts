/**
 * Bunshō 3.1.1 — German Localization Overlay for Cumulative Proficiency Band Assessments (A1–C1)
 *
 * Covers all 5 proficiency bands (`prof-a1` .. `prof-c1`):
 * - 5 band briefings (`prof-{band}`)
 * - 5 assessment-local passages (`prof-{band}:passage`)
 * - 30 primary objective items (`prof-{band}-obj-01..06`, with `optionsDe` for all 10 English-option reading items)
 * - 10 constrained Japanese production items (`prof-{band}-cp-01..02`, with diagnostic reasons)
 * - 5 open production tasks (`prof-{band}-open-01`) + 5 notes records (`prof-{band}-open-01:notes`)
 * - 10 retake objective items (`prof-{band}-retake-01..02`)
 */
import type { AssessmentItemGermanOverlay } from '../utils/localePacks';

export const ASSESSMENTS_GERMAN_PROFICIENCY: Record<string, AssessmentItemGermanOverlay> = {
  // ==================== A1 (A1.1 + A1.2) ====================
  'prof-a1': {
    promptDe: 'A1 Kumulativer Transfertest (A1.1–A1.2)',
    rubricCriteriaDe: [
      'Höfliche Grundpartikeln & Verbzeiten (です／ます・ました・ています)',
      'Leseverständnis unbekannter Kurzmitteilungen & Zeitpläne',
      'Höfliche Bitten, Vergleiche und Adjektiv-Vergangenheit',
    ],
    constraintsDe: 'Ohne Hilfsmittel — während des Versuchs keine Furigana, kein Wörterbuch und keine Übersetzung.',
    explanationDe: 'Objektive und gebundene Aufgaben werden deterministisch ausgewertet; die freie Aufgabe nutzt die Rubrik-Selbstbewertung. Nur interner Bunshō-Maßstab — kein offizielles CEFR-/JLPT-Zertifikat.',
  },
  'prof-a1:passage': {
    constraintsDe: 'Aushang im Bürgerzentrum',
    promptDe: 'Botanischer Workshop am Samstag',
  },
  'prof-a1-obj-01': {
    promptDe: 'Was müssen Teilnehmende laut dem obigen Aushang NICHT selbst mitbringen?',
    optionsDe: [
      '500 Yen Teilnahmegebühr für Erwachsene',
      'Schere und Notizbuch',
      'Ein Anmeldeformular am Samstagnachmittag',
      'Gepresste Blumen von zu Hause',
    ],
    explanationDe: '「はさみとノートは公民館にありますから、持ってこなくてもいいです」 besagt, dass Schere und Notizbuch im Bürgerzentrum vorhanden sind.',
  },
  'prof-a1-obj-02': {
    promptDe: 'Wie viele Plätze gab es ursprünglich insgesamt für den Workshop?',
    optionsDe: ['12 Plätze', '15 Plätze', '3 Plätze', '5 Plätze'],
    explanationDe: '12 Personen haben sich bereits angemeldet (「十二人が申し込みました」) und 3 Plätze sind noch frei (「まだ三つ席があります」) → insgesamt 15 Plätze.',
  },
  'prof-a1-obj-03': {
    promptDe: 'Vervollständige: 「公民館の前のベンチに白い猫が二匹（　）。」',
    explanationDe: 'Lebewesen (Katzen) verlangen das Existenzverb 「います」.',
  },
  'prof-a1-obj-04': {
    promptDe: 'Verbinde zwei aufeinanderfolgende höfliche Handlungen: 「図書館で本を（　）、近くの喫茶店で読みました。」',
    explanationDe: '「借りる」 ist ein Ichidan-Verb, daher lautet seine て-Form schlicht 「借りて」.',
  },
  'prof-a1-obj-05': {
    promptDe: 'Drücke einen höflichen Wunsch aus: 「次の休みに、友達と港の展望台へ（　）。」',
    explanationDe: 'Hänge 「〜たいです」 direkt an den ます-Stamm: 「行き + たいです」.',
  },
  'prof-a1-obj-06': {
    promptDe: 'Welcher Ausdruck bestellt im Souvenirladen höflich zwei Postkarten?',
    explanationDe: '「Nomen + を + Zählwort + ください」 ist die natürliche höfliche Bestellformel.',
  },
  'prof-a1-cp-01': {
    promptDe: 'Schreibe auf höfliches Japanisch: „Gestern habe ich mit meiner jüngeren Schwester auf dem Markt Soba gegessen.“ (Verwende きのう / 妹と / 市場で / そばを食べる)',
    constraintsDe: 'Nutze die höfliche Vergangenheit 「食べました」 mit Begleiter-「と」 und Orts-「で」.',
    explanationDe: 'Sowohl 「妹と市場で」 als auch 「市場で妹と」 sind natürliche, akzeptierte Wortstellungen.',
    constraintMismatchReasonsDe: ['Grundform 「食べた」 statt der geforderten höflichen Vergangenheit 「食べました」 verwendet.'],
    knownErrorReasonsDe: [
      'Der Ort des Essens verlangt 「で」, nicht 「に」.',
      'Die Vergangenheitsangabe 「きのう」 verlangt die Vergangenheit 「食べました」.',
    ],
  },
  'prof-a1-cp-02': {
    promptDe: 'Schreibe auf höfliches Japanisch: „Weil es jetzt regnet, gehe ich nicht hinaus.“ (Verwende 今 / 雨が降っている / から / 出かけません)',
    constraintsDe: 'Verwende die Verlaufsform 「降っていますから」 (oder 「降っているから」) + höflich verneintes 「出かけません」.',
    explanationDe: 'Sowohl 「降っていますから」 als auch 「降っているから」 vor 「出かけません」 sind grammatikalisch korrektes höfliches Japanisch.',
    constraintMismatchReasonsDe: ['Grundform-Verneinung 「出かけない」 statt höflichem 「出かけません」 verwendet.'],
    knownErrorReasonsDe: ['Aktuell anhaltender Regen verlangt 「降っています」 (nicht Vergangenheit 「降りました」).'],
  },
  'prof-a1-open-01': {
    promptDe: 'Schreibe eine kurze höfliche Nachricht (3–4 Sätze) an eine Gastfamilie: Was hast du letzten Sonntag gemacht, was hat dir gefallen und welchen Ort möchtest du nächstes Wochenende besuchen?',
    constraintsDe: 'Bleibe im höflichen です／ます-Stil; verwende mindestens ein Verb in der Vergangenheit (〜ました), einen Adjektiveindruck und einen Wunsch mit 〜たいです.',
    rubricCriteriaDe: [
      'Verwendet in allen Sätzen durchgehend höfliche です／ます-Endungen',
      'Setzt die Vergangenheit (〜ました／〜かったです) für letzten Sonntag korrekt ein',
      'Unterscheidet Ortspartikeln (に vs. で) und Objektpartikel を präzise',
      'Enthält einen korrekt gebildeten 〜たいです-Wunsch für nächstes Wochenende',
    ],
    modelAnswerDe: 'Letzten Sonntag ging ich mit einem Freund in den Park am Fluss. Das Wetter war warm und sehr angenehm. In einem Laden nahe dem Park habe ich Matcha-Eis gegessen. Nächstes Wochenende möchte ich das Kunstmuseum am alten Hafen besuchen.',
  },
  'prof-a1-open-01:notes': {
    explanationDe: 'Beliebige realistische Wochenendaktivitäten (Museen, Parks, Cafés, Radfahren) sowie 〜からです oder einfach verbundene Sätze sind gleichermaßen gültig.',
    constraintsDe: 'Verwechslung von に und で (Handlung vs. Existenz); な-Adjektiv-Vergangenheit als 〜くなかったです; fehlender ます-Stamm vor たいです.',
  },
  'prof-a1-retake-01': {
    promptDe: 'Vervollständige den höflichen verneinten Vergangenheitssatz: 「去年の冬祭りはあまり（　）。」 (war nicht besonders lebhaft)',
    explanationDe: '「にぎやか」 ist ein な-Adjektiv; seine höfliche verneinte Vergangenheit lautet 「にぎやかではありませんでした」.',
  },
  'prof-a1-retake-02': {
    promptDe: 'Lade eine Mitschülerin höflich ein, in der Mittagspause zusammen zur Bäckerei zu gehen: 「昼休みに一緒にパン屋へ（　）。」',
    explanationDe: '「〜ませんか」 lädt höflich ein und lässt dem Gegenüber bequem Raum zum Zusagen oder Ablehnen.',
  },

  // ==================== A2 (A2.1 + A2.2) ====================
  'prof-a2': {
    promptDe: 'A2 Kumulativer Transfertest (A2.1–A2.2)',
    rubricCriteriaDe: [
      'Wechsel zwischen Grund- und Höflichkeitsform, Relativsätze und indirekte Rede',
      'Geben/Nehmen (あげる・くれる・もらう), Konditionale (たら・と) und 〜ておく／〜てしまう',
      'Leseverständnis unbekannter Alltagstexte & gebundener Satztransfer',
    ],
    constraintsDe: 'Ohne Hilfsmittel — nur der japanische Quelltext.',
    explanationDe: 'Objektive und gebundene Aufgaben werden deterministisch ausgewertet; die freie Aufgabe nutzt die transparente Rubrik-Selbstbewertung. Nur interner Bunshō-Maßstab — kein offizielles CEFR-/JLPT-Zertifikat.',
  },
  'prof-a2:passage': {
    constraintsDe: 'Persönlicher Tagebucheintrag',
    promptDe: 'Vorbereitungen für die Radtour',
  },
  'prof-a2-obj-01': {
    promptDe: 'Was hat der Verfasser bereits letzte Woche im Voraus erledigt?',
    optionsDe: [
      'Gemeinsam mit dem älteren Vereinsmitglied einen Regenmantel gekauft',
      'Die Reifen aufgepumpt und ein neues Fahrradlicht montiert',
      'Die Radtour an den Feiertagen wegen Regen abgesagt',
      'Mit Kommilitonen den Fährfahrplan geprüft',
    ],
    explanationDe: '「タイヤの空気を入れて、新しいライトも取り付けておいた」 verwendet das vorbereitende 「〜ておいた」.',
  },
  'prof-a2-obj-02': {
    promptDe: 'Welchen Rat gab das ältere Vereinsmitglied?',
    optionsDe: [
      'Es ist besser, vorab einen Regenmantel in die Tasche zu packen',
      'Man sollte an Feiertagen lieber nicht Rad fahren',
      'Das Fahrradlicht zu Hause lassen',
      'Ohne Blick auf den Wetterbericht losfahren',
    ],
    explanationDe: '「雨合羽をカバンに入れておいたほうがいいよ」 verbindet vorbereitendes 「ておく」 mit dem Ratschlag 「たほうがいい」.',
  },
  'prof-a2-obj-03': {
    promptDe: 'Vervollständige den Relativsatz: 「叔母が庭で（　）ハーブを使ってお茶を淹れた。」',
    explanationDe: 'Die neutrale Vergangenheit 「育てた」 modifiziert 「ハーブ」 direkt ohne 「の」 oder höfliches 「ました」.',
  },
  'prof-a2-obj-04': {
    promptDe: 'Drücke eine im Laufe der Zeit neu erworbene Fähigkeit aus: 「毎日少しずつ音読したら、長い記事もすらすら（　）なった。」',
    explanationDe: 'Potentialverb + 「ようになる」 drückt aus, dass man etwas früher Schwieriges nun beherrscht.',
  },
  'prof-a2-obj-05': {
    promptDe: 'Vervollständige: 「ラジオを（　）、窓辺で古い写真を整理した。」 (gleichzeitige Handlung desselben Subjekts)',
    explanationDe: '「ます-Stamm + ながら」 drückt eine begleitende Nebenhandlung gleichzeitig zur Haupthandlung aus.',
  },
  'prof-a2-obj-06': {
    promptDe: 'Welche Formulierung bittet ein Teammitglied höflich, vor der Abfahrt noch einmal die Karte zu prüfen?',
    explanationDe: '「〜てくれませんか」 ist höflich und wahrt die korrekte Empfängerperspektive.',
  },
  'prof-a2-cp-01': {
    promptDe: 'Schreibe auf höfliches Japanisch: „Ich weiß nicht, ob die Sternwarte morgen geöffnet ist.“ (Verwende 明日天文台が開いている / かどうか / 分かりません)',
    constraintsDe: 'Verwende Grundform-Teilsatz + 「かどうか」 + 「分かりません」.',
    explanationDe: '「〜かどうか」 verlangt einen Teilsatz in der Grundform (「開いているかどうか」) innerhalb eines höflichen Hauptsatzes.',
    constraintMismatchReasonsDe: ['Grundform 「分からない」 statt höflichem 「分かりません」 verwendet.'],
    knownErrorReasonsDe: ['Der eingebettete Satz vor 「かどうか」 muss in der Grundform stehen (「開いている」), nicht höflich 「開いています」.'],
  },
  'prof-a2-cp-02': {
    promptDe: 'Schreibe auf höfliches Japanisch: „Wenn ich nach Kanazawa fahre, möchte ich einmal probieren, Blattgold-Kunsthandwerk herzustellen.“ (Verwende 金沢に行ったら / 金箔工芸を作ってみたいです)',
    constraintsDe: 'Verwende den Konditional 「〜たら」 und 「〜てみたいです」.',
    explanationDe: '「〜たら」 erlaubt im Hauptsatz problemlos Wünsche des Sprechers (「〜てみたいです」).',
    constraintMismatchReasonsDe: ['Das höfliche 「です」 fehlt.'],
    knownErrorReasonsDe: ['「〜と」 lässt sich im Hauptsatz nicht mit Sprecherwünschen oder Absichten kombinieren; nutze 「〜たら」.'],
  },
  'prof-a2-open-01': {
    promptDe: 'Berichte in 4–5 höflichen Sätzen von einem kleinen Missgeschick bei einem Ausflug oder einer Reise, wie dir jemand geholfen hat, und welche Vorbereitungsgewohnheit du seither pflegst.',
    constraintsDe: 'Baue mindestens ein 「〜てしまいました」 (Missgeschick), ein Geben/Nehmen (「〜てくれました／〜てもらいました」) sowie 「〜ようにしています」 oder 「〜ておきます」 ein.',
    rubricCriteriaDe: [
      'Verwendet 「〜てしまいました」 natürlich für ein unbeabsichtigtes Missgeschick',
      'Markiert die Hilfsrichtung korrekt mit 「〜てくれました」 oder 「〜てもらいました」',
      'Beschreibt die neue Gewohnheit/Vorbereitung mit 「〜ようにしています」 oder 「〜ておきます」',
      'Hält Relativsätze sowie Grund- und Höflichkeitsform durchgehend konsistent',
    ],
    modelAnswerDe: 'Als ich letzten Monat einen Tagesausflug machte, habe ich leider meine Powerbank am Bahnhof vergessen. Als ich ratlos war, lieh mir der mitreisende Freund ein Ersatzladegerät. Dank dieser Erfahrung achte ich heute darauf, am Vorabend der Abreise meine Packliste im Voraus durchzugehen.',
  },
  'prof-a2-open-01:notes': {
    explanationDe: 'Jedes alltagsnahe Missgeschick (Ladegerät vergessen, Bus verpasst, Fahrkarte verlegt) ist uneingeschränkt zulässig.',
    constraintsDe: '「〜てあげました」 verwenden, obwohl man selbst Hilfe erhalten hat; Verwechslung von 「〜ようになる」 (Fähigkeitswandel) und 「〜ようにする」 (bewusstes Bemühen).',
  },
  'prof-a2-retake-01': {
    promptDe: 'Vervollständige: 「荷物をロッカーに預け（　）、展望デッキへ上がろう。」',
    explanationDe: '「あとで」 folgt stets auf die た-Form des Verbs (「預けたあとで」).',
  },
  'prof-a2-retake-02': {
    promptDe: 'Vervollständige: 「この陶器は見た目が少し（　）すぎるかもしれない。」 (etwas zu auffällig)',
    explanationDe: '「〜すぎる」 tritt ohne 「な」 oder 「だ」 direkt an den Stamm eines な-Adjektivs (「派手すぎる」).',
  },

  // ==================== B1 (B1.1 + B1.2) ====================
  'prof-b1': {
    promptDe: 'B1 Kumulativer Transfertest (B1.1–B1.2)',
    rubricCriteriaDe: [
      'Diathesensystem (Passiv, Kausativ, Kausativ-Passiv) und Transitiv-/Aspektpaare',
      'Evidentialität (そうだ・ようだ・らしい・はずだ・わけだ) und Diskursnuancen',
      'Leseverständnis eines unbekannten Kommentars, gebundene Produktion und begründete Stellungnahme',
    ],
    constraintsDe: 'Ohne Hilfsmittel — nur der japanische Quelltext.',
    explanationDe: 'Objektive und gebundene Aufgaben werden deterministisch ausgewertet; die freie Stellungnahme nutzt die Rubrik-Selbstbewertung. Nur interner Bunshō-Maßstab — kein offizielles CEFR-/JLPT-Zertifikat.',
  },
  'prof-b1:passage': {
    constraintsDe: 'Kolumne einer Regionalzeitung',
    promptDe: 'Die Rückkehr der Abendbuchhandlung',
  },
  'prof-b1-obj-01': {
    promptDe: 'Warum hat der Buchhändler bewusst abendliche Öffnungszeiten (18–23 Uhr) gewählt?',
    optionsDe: [
      'Damit Berufstätige auf dem Heimweg von der Arbeit vorbeischauen können',
      'Weil die Vermietung in der Einkaufspassage tagsüber verboten war',
      'Um keine handgeschriebenen Empfehlungskarten auslegen zu müssen',
      'Weil Online-Buchlieferungen nachts nicht möglich sind',
    ],
    explanationDe: '「会社帰りに立ち寄れるようにという店主の工夫」 nennt ausdrücklich diesen Zweck.',
  },
  'prof-b1-obj-02': {
    promptDe: 'Welche Nuance vermittelt 「並べてあり」 über die handgeschriebenen Empfehlungskarten in den Regalen?',
    optionsDe: [
      'Sie wurden vom Inhaber bewusst im Voraus für die Besucher vorbereitet und ausgelegt',
      'Sie sind versehentlich zu Boden gefallen',
      'Sie wurden mitten im Satz unvollendet liegen gelassen',
      'Die Kunden wurden gezwungen, sie selbst zu schreiben',
    ],
    explanationDe: 'Transitives 「並べる + てある」 signalisiert eine gezielte vorherige Anordnung mit sichtbarem Ergebniszustand.',
  },
  'prof-b1-obj-03': {
    promptDe: 'Wähle das korrekte Kausativ-Passiv von 「歌う」: 「忘年会で上司の前に出て急に一曲（　）。」',
    explanationDe: 'Das Godan-Verb 「歌う」 bildet das Kausativ-Passiv 「歌わせられた / 歌わされた」 (mit わ, nicht あ).',
  },
  'prof-b1-obj-04': {
    promptDe: 'Vervollständige den Hörensagen-Satz mit Quellenangabe: 「市役所の発表によると、新体育館の工事は予定より早く終わる（　）。」',
    explanationDe: 'Hörensagen-「そうだ」 tritt an die vollständige Grundform 「終わるそうだ」 und korrespondiert mit 「〜によると」.',
  },
  'prof-b1-obj-05': {
    promptDe: 'Vervollständige: 「せっかく窓をきれいに拭いた（　）、すぐ砂埃がついてしまった。」',
    explanationDe: '「せっかく〜のに」 drückt Enttäuschung aus, wenn eine sorgfältige Mühe durch ein unerwartetes Ergebnis zunichtegemacht wird.',
  },
  'prof-b1-obj-06': {
    promptDe: 'Welche Formulierung bringt in einer Bürgerversammlung eine Ansicht überzeugend vor, ohne bevormundend zu wirken?',
    explanationDe: 'Die Kombination aus Perspektivmarker 「〜にとって」 und abgemildertem 「〜のではないでしょうか」 zeigt reife B1-Überzeugungspragmatik.',
  },
  'prof-b1-cp-01': {
    promptDe: 'Formuliere in der Grundform: „Da das Archiv montags geschlossen ist, kann er unmöglich gestern dort gewesen sein.“ (Verwende 月曜は休館日だから / きのう行けた / はずがない)',
    constraintsDe: 'Verwende das neutrale Vergangenheits-Potential 「行けた」 + 「はずがない」.',
    explanationDe: '「〜はずがない」 verneint eine Annahme gestützt auf klare faktische Gründe.',
    constraintMismatchReasonsDe: ['Höfliches 「ありません」 statt neutralem 「はずがない」 verwendet.'],
    knownErrorReasonsDe: ['Umgekehrte Polarität: 「はずだ」 behauptet, es müsse so gewesen sein, statt es auszuschließen.'],
  },
  'prof-b1-cp-02': {
    promptDe: 'Formuliere in der Grundform: „In stressigen Phasen neigt man leicht zu Schlafmangel.“ (Verwende 忙しい時期は / 睡眠不足になりがちだ)',
    constraintsDe: 'Hänge 「がちだ」 an den ます-Stamm von 「なる」 (なりがちだ).',
    explanationDe: '「なりがちだ」 fügt 「がちだ」 an den ます-Stamm 「なり」 an.',
    constraintMismatchReasonsDe: ['Höfliches 「です」 verwendet; Grundform 「だ」 war gefordert.'],
    knownErrorReasonsDe: ['「がちだ」 tritt an den ます-Stamm (「なりがちだ」), niemals an die Wörterbuchform (「なるがちだ」).'],
  },
  'prof-b1-open-01': {
    promptDe: 'Verfasse einen 5–6 Sätze langen Meinungsabsatz in einheitlichem höflichem oder neutralem Stil zur Frage, ob öffentliche Bibliotheken abends länger öffnen sollten.',
    constraintsDe: 'Verwende mindestens eine Konzession (「〜といっても／〜のに」), einen Perspektivmarker (「〜にとって」) und eine abgemilderte Empfehlung (「〜べきだ／〜のではないか」).',
    rubricCriteriaDe: [
      'Hält im gesamten Absatz ein einziges Register (durchgängig Grundform ODER durchgängig Höflichkeitsform) ein',
      'Wägt Nutzen und Betriebsaufwand mit einem korrekten Konzessivsatz ab',
      'Kombiniert 「〜にとって」 korrekt mit einem wertenden Prädikat',
      'Schließt mit einer begründeten, nicht-dogmatischen Empfehlung (「〜のではないか／〜べきだ」)',
    ],
    modelAnswerDe: 'Die abendliche Verlängerung der Öffnungszeiten öffentlicher Bibliotheken bietet Berufstätigen und Studierenden, die tagsüber nicht kommen können, einen großen Vorteil. Auch wenn Betriebskosten und Personalbelastung steigen, wäre ein Probelauf an zwei Abenden pro Woche realistisch. Um einen ruhigen Lernraum zu sichern, ist auch die Kombination aus Reservierungssystem und automatischen Rückgabestationen sinnvoll. Als Ort, der das Lernen in der Gemeinde trägt, sollten wir dies unter Beobachtung der tatsächlichen Nutzung flexibel prüfen, meinen Sie nicht auch?',
  },
  'prof-b1-open-01:notes': {
    explanationDe: 'Sowohl Befürwortung, ein befristeter Testbetrieb als auch vorsichtige Ablehnung sind gültig, solange die Argumentation schlüssig ist.',
    constraintsDe: 'Mitten im Absatz zwischen だ und です wechseln; 「〜にとって」 mit einem reinen Handlungsverb statt eines wertenden Prädikats verbinden.',
  },
  'prof-b1-retake-01': {
    promptDe: 'Vervollständige: 「オンライン会議で重要な資料を説明している（　）、回線が突然切れてしまった。」',
    explanationDe: '「〜ている最中に」 hebt eine plötzliche Unterbrechung genau inmitten eines laufenden Vorgangs hervor.',
  },
  'prof-b1-retake-02': {
    promptDe: 'Berichte über einen offiziellen Ausschussbeschluss: 「検討の結果、来年度から申請手続きが完全オンライン化される（　）。」',
    explanationDe: 'Externe institutionelle Beschlüsse verlangen 「〜ことになった」 statt des persönlichen 「〜ことにした」.',
  },

  // ==================== B2 (B2.1 + B2.2) ====================
  'prof-b2': {
    promptDe: 'B2 Kumulativer Transfertest (B2.1–B2.2)',
    rubricCriteriaDe: [
      'Strukturierte Argumentation, Teilverneinung und differenzierte Modalität',
      'Respekt- und Bescheidenheitssprache (Keigo) in professioneller Korrespondenz',
      'Leseverständnis unbekannter Grundsatzberichte und formelle Textproduktion',
    ],
    constraintsDe: 'Ohne Hilfsmittel — nur der japanische Quelltext.',
    explanationDe: 'Objektive und gebundene Aufgaben werden deterministisch ausgewertet; der formelle Entwurf nutzt die Rubrik-Selbstbewertung. Nur interner Bunshō-Maßstab — kein offizielles CEFR-/JLPT-Zertifikat.',
  },
  'prof-b2:passage': {
    constraintsDe: 'Kommunaler Grundsatzbericht',
    promptDe: 'Umstellung regionaler Buslinien auf Rufbus-Mobilität',
  },
  'prof-b2-obj-01': {
    promptDe: 'Vor welchem konkreten Risiko warnt der Bericht im Zusammenhang mit bedarfsgesteuerter Mobilität?',
    optionsDe: [
      'Ohne Unterstützung für ältere Menschen ohne Smartphone-Routine könnten ungewollt mobilitätsbenachteiligte Bürger entstehen',
      'Telefonische Buchungsstellen seien im Betrieb zu teuer',
      'Die Busfahrgastzahlen hätten sich in den letzten zwanzig Jahren verdoppelt',
      'Der Ausschuss empfiehlt die sofortige Einstellung aller unrentablen Buslinien',
    ],
    explanationDe: '「配慮を欠けば、かえって移動弱者を生み出しかねない」 benennt genau dieses negative Risiko.',
  },
  'prof-b2-obj-02': {
    promptDe: 'Wie lautet das abschließende Fazit des Prüfausschusses?',
    optionsDe: [
      'Über den Fortbestand des Verkehrsnetzes darf nicht allein anhand der Rentabilität entschieden werden',
      'Nur reine Smartphone-Buchungssysteme sollten ausgebaut werden',
      'Rufbusse sollten sämtliche Bahnverbindungen ersetzen',
      'Einwohner unter sechzig Jahren sollten von der Nutzung ausgeschlossen werden',
    ],
    explanationDe: '「採算性だけで交通網の存廃を論じるべきではない」 formuliert den abschließenden Standpunkt des Ausschusses.',
  },
  'prof-b2-obj-03': {
    promptDe: 'Vervollständige die Teilverneinung: 「自動化が進んだからといって、専門家の判断が不要になる（　）。」',
    explanationDe: '「〜からといって…わけではない」 schränkt eine überzogene Schlussfolgerung sauber ein.',
  },
  'prof-b2-obj-04': {
    promptDe: 'Wähle den Satz mit durchgehend korrekter Keigo-Richtung (Kunde/Chef erhöht, Sprecher abgesenkt):',
    explanationDe: '「おっしゃった」 würdigt die Aussage des Geschäftsführers respektvoll, während 「ご報告申し上げます」 den eigenen Bericht bescheiden absenkt.',
  },
  'prof-b2-obj-05': {
    promptDe: 'Vervollständige: 「新駅ビルの景観設計（　）、商工会と住民代表の間で意見が対立している。」',
    explanationDe: '「〜をめぐって」 markiert den umstrittenen Kernpunkt, um den entgegengesetzte Positionen ringen.',
  },
  'prof-b2-obj-06': {
    promptDe: 'Welche geschäftliche E-Mail-Antwort lehnt eine Rabattanfrage außerhalb der Richtlinien angemessen höflich ab?',
    explanationDe: 'Die Verbindung aus abfedernder Floskel 「誠に恐縮ではございますが」 und 「お受け致しかねます」 lehnt verbindlich und zugleich äußerst höflich ab.',
  },
  'prof-b2-cp-01': {
    promptDe: 'Formuliere im formellen Grundstil: „Obwohl der Entwurf die Kosten senken kann, besteht die Gefahr, dass die Qualität nachlässt.“ (Verwende 案は費用を抑えられる / ものの / 品質が低下するおそれがある)',
    constraintsDe: 'Verbinde beide Teilsätze mit 「〜ものの」 und schließe mit 「〜おそれがある」.',
    explanationDe: 'Sowohl 「おそれがある」 als auch die Kanji-Schreibung 「恐れがある」 sind korrekte formelle Risikowarnungen.',
    constraintMismatchReasonsDe: ['Höfliches 「あります」 bricht das Register; formeller Grundstil war gefordert.'],
    knownErrorReasonsDe: ['「おかげで」 kann weder ein negatives Risiko noch einen konzessiven Gegensatz einleiten.'],
  },
  'prof-b2-cp-02': {
    promptDe: 'Formuliere eine formelle geschäftliche Bitte: „Könnten Sie den überarbeiteten Zeitplan bitte bis Donnerstag prüfen?“ (Verwende 木曜日までに / 修正後の日程をご確認 / いただけますでしょうか)',
    constraintsDe: 'Nutze 「ご確認いただけますでしょうか」 (niemals 「ご確認させていただきますでしょうか」).',
    explanationDe: '「ご確認いただけますでしょうか」 bittet Kunden oder Vorgesetzte höflich und korrekt um Bestätigung.',
    constraintMismatchReasonsDe: ['Für formelle Kunden-/Vorgesetztenkorrespondenz zu direkt; verwende 「ご確認いただけますでしょうか」.'],
    knownErrorReasonsDe: ['「させていただく」 bezeichnet die eigene Handlung des Sprechers, nicht eine Bitte an das Gegenüber.'],
  },
  'prof-b2-open-01': {
    promptDe: 'Entwirf eine formelle Geschäfts-E-Mail (5–6 Sätze) als Antwort auf die Bitte einer Partnerorganisation, ein gemeinsames Seminar um eine Woche vorzuziehen: bestätige höflich den Eingang, erkläre diplomatisch einen Terminengpass und schlage ein konkretes Ersatzdatum vor.',
    constraintsDe: 'Halte durchgehend formelles Geschäfts-Keigo ein; verwende mindestens eine Höflichkeitsfloskel (「恐れ入りますが／誠に恐縮ですが」), 「〜につきまして」 und ein bescheidenes Verb (「拝見いたしました／確認いたしました／ご提案申し上げます」).',
    rubricCriteriaDe: [
      'Beginnt mit höflicher Empfangsbestätigung in korrektem Kenjōgo (「拝見いたしました / 承知いたしました」)',
      'Nutzt abfedernde Floskeln und höfliche Ablehnung/Verschiebung ohne Schuldzuweisung',
      'Trennt Respektsprache (Handlungen des Partners) und Bescheidenheitssprache (eigene Handlungen) fehlerfrei',
      'Schließt mit einem konkreten Alternativvorschlag und höflicher Bitte um Rückmeldung',
    ],
    modelAnswerDe: 'Vielen Dank für die stets vertrauensvolle Zusammenarbeit. Ich habe Ihren soeben übersandten Vorschlag zur Terminänderung des gemeinsamen Seminars aufmerksam eingesehen. Bezüglich der Vorverlegung um eine Woche haben wir intern Rücksprache gehalten; zu unserem großen Bedauern ist eine Durchführung am gewünschten Termin aus Raum- und Referentengründen jedoch leider nicht möglich. Daher möchten wir vorschlagen, das Seminar drei Tage vor dem ursprünglichen Termin am Donnerstagnachmittag, dem 12. Oktober, abzuhalten. Wir bitten vielmals um Entschuldigung für die Umstände in Ihrer geschäftigen Zeit und wären sehr dankbar, wenn Sie diesen Alternativvorschlag prüfen und uns bis kommenden Dienstag Rückmeldung geben könnten.',
  },
  'prof-b2-open-01:notes': {
    explanationDe: 'Jeder realistische Alternativtermin oder ein hybrides Format ist gültig, solange Keigo-Richtung und Geschäftsregister durchgängig gewahrt bleiben.',
    constraintsDe: '「ご覧になる」 für das eigene Lesen verwenden; 「させていただきます」 für die Handlung des Partners nutzen; zwischendurch in neutrales です ohne Keigo abrutschen.',
  },
  'prof-b2-retake-01': {
    promptDe: 'Vervollständige: 「関係者の慎重な見通し（　）、新路線は初月から目標乗客数を大きく上回った。」',
    explanationDe: '「〜に反して」 stellt ein tatsächliches Ergebnis direkt einer vorherigen Prognose entgegen.',
  },
  'prof-b2-retake-02': {
    promptDe: 'Vervollständige: 「この協定の意義は、単なる経費削減ではなく、災害時の相互扶助体制の確立（　）。」',
    explanationDe: '「〜にほかならない」 betont nachdrücklich, dass die eigentliche Bedeutung „nichts anderes als“ gegenseitige Katastrophenhilfe ist.',
  },

  // ==================== C1 (C1.1 + C1.2) ====================
  'prof-c1': {
    promptDe: 'C1 Kumulativer Transfertest (C1.1–C1.2)',
    rubricCriteriaDe: [
      'Akademisch-publizistische Synthese, feine Modalität und rhetorische Präzision',
      'Pragmatische Implikation, Registerwechsel und kritische Prämissenprüfung',
      'Leseverständnis eines unbekannten Leitartikels, gehobener gebundener Transfer und differenzierte Kritik',
    ],
    constraintsDe: 'Ohne Hilfsmittel — nur der japanische Original-Leitartikel.',
    explanationDe: 'Objektive und gebundene Aufgaben werden deterministisch ausgewertet; der C1-Synthese-Essay nutzt die Rubrik-Selbstbewertung. Nur interner Bunshō-Maßstab — kein offizielles CEFR-/JLPT-Zertifikat.',
  },
  'prof-c1:passage': {
    constraintsDe: 'Publizistischer Leitartikel',
    promptDe: 'Historische Archive jenseits der Digitalisierung bewahren',
  },
  'prof-c1-obj-01': {
    promptDe: 'Wie bewertet der Autor die Digitalisierung historischer Archive?',
    optionsDe: [
      'Verdienstvoll für den leichteren Zugang, aber allein unzureichend, um die Bewahrungspflicht vollständig zu erfüllen',
      'Durchweg schädlich und schlechter, als Handschriften wegzuschließen',
      'Garantiert in der Lage, Papierstruktur und Tintenverlauf für immer identisch wiederzugeben',
      'Ein kostenloser Ersatz für die Beschäftigung spezialisierter Archivare',
    ],
    explanationDe: '「功績は特筆に値するものの…完結するとは言い難い」 verbindet ausdrückliche Würdigung mit disziplinierter Kritik.',
  },
  'prof-c1-obj-02': {
    promptDe: 'Welche ZWEI Schwachstellen einer alleinigen Abhängigkeit von digitalen Dateien nennt der Text?',
    optionsDe: [
      'Verlust materieller Hinweise (Papier/Tinte) und Veralten von Speicherformaten ohne laufende Migrationsbudgets',
      'Mangel an Internetleitungen und Weigerung der Bürger, Online-Fotos anzusehen',
      'Hohe Museumseintrittspreise und Mangel an Touristen',
      'Gesetzliche Verbote des Fotografierens von Zeitungen und Druckermangel',
    ],
    explanationDe: 'Der Text benennt sowohl 「物質的手掛かり…完全には再現し得ない」 als auch 「記録媒体の規格は…陳腐化するきらいがあり…移行予算なくして…」.',
  },
  'prof-c1-obj-03': {
    promptDe: 'Vervollständige den gehobenen allumfassenden Satz: 「公的機関（　）民間団体（　）、一次資料の改ざんは決して許されない。」',
    explanationDe: '「AであれBであれ」 schließt formell beide Alternativen ohne Ausnahme ein.',
  },
  'prof-c1-obj-04': {
    promptDe: 'Wähle den Satz, der korrekt ausdrückt, dass ein Werk oder äußerer Reiz andere unausweichlich bewegt (nicht einen eigenen unkontrollierbaren Impuls):',
    explanationDe: '「〜ずにはおかない」 verlangt einen äußeren Auslöser, der auf andere wirkt; eigene unkontrollierbare Impulse (B–D) verlangen 「〜ずにはいられない」.',
  },
  'prof-c1-obj-05': {
    promptDe: 'Vervollständige: 「長年の地域交流の蓄積が、若手移住者の斬新な企画力（　）、商店街に新たな息吹をもたらした。」',
    explanationDe: '「AがBと相まって」 drückt das synergetische Zusammenwirken zweier sich verstärkender Faktoren aus.',
  },
  'prof-c1-obj-06': {
    promptDe: 'Welche Formulierung äußert in einem wissenschaftlichen Gutachtergremium höfliche Skepsis bei Wahrung strenger Sachlichkeit?',
    explanationDe: 'Die Kombination aus 「〜ものの」, 「〜に照らすと」 und 「慎重な検証を要するのではないだろうか」 verkörpert wissenschaftliche Kritik auf C1-Niveau.',
  },
  'prof-c1-cp-01': {
    promptDe: 'Formuliere im formellen Grundstil: „Selbst wenn man die Regel jetzt ändert, wäre das nicht mehr als eine Notlösung.“ (Verwende 今さら規則を変えた / ところで / 一時しのぎに過ぎない)',
    constraintsDe: 'Kombiniere 「〜たところで」 mit 「〜に過ぎない」 im gehobenen Grundstil.',
    explanationDe: '「変えたところで…に過ぎない」 stellt eine Maßnahme präzise als wirkungslos und bloß oberflächlich dar.',
    constraintMismatchReasonsDe: ['Höfliches 「過ぎません」 bricht das Register; formeller Grundstil war gefordert.'],
    knownErrorReasonsDe: ['Konzessives 「ところで」 verlangt die た-Form (「変えたところで」), nicht die Wörterbuchform (「変えるところで」).'],
  },
  'prof-c1-cp-02': {
    promptDe: 'Formuliere im formellen Berichtsstil: „Angesichts der jüngsten Katastrophen werden Bürgerzentren als wichtige Evakuierungsstützpunkte eingeordnet.“ (Verwende 近年の災害 / に鑑み / 公民館は重要な避難拠点と位置づけられる)',
    constraintsDe: 'Nutze 「〜に鑑み（て）」 und 「〜と位置づけられる」 in gehobener Sachprosa.',
    explanationDe: 'Sowohl 「に鑑み」 als auch 「に鑑みて」 leiten eine formelle grundsatzpolitische Abwägung sauber ein.',
    constraintMismatchReasonsDe: ['Höfliches 「位置づけられます」 statt des geforderten formellen Grundstils verwendet.'],
    knownErrorReasonsDe: ['「をよそに」 bedeutet „ungeachtet/trotz“ und kehrt die abwägende Bedeutung von 「に鑑み」 um.'],
  },
  'prof-c1-open-01': {
    promptDe: 'Schreibe einen präzisen formellen Kommentar (6–7 Sätze) im だ・である-Stil, der Nutzen und blinde Flecken automatischer Übersetzung in der öffentlichen Verwaltung abwägt und mit einer ausgewogenen Empfehlung schließt.',
    constraintsDe: 'Halte strikt den だ・である-Stil ein; verwende mindestens drei C1-Konstruktionen (z. B. 「〜にとどまらず」, 「〜きらいがある」, 「〜とは言い難い」, 「〜なくして〜ない」, 「〜と位置づけられる」).',
    rubricCriteriaDe: [
      'Wahrt durchgehend strenge schriftsprachliche だ・である-Kohäsion ohne umgangssprachliche oder höfliche Brüche',
      'Führt gegenläufige Nutzen- und Risikoaspekte differenziert zusammen statt einseitig zu urteilen',
      'Setzt mindestens drei C1-Strukturen mit korrektem Anschluss und richtiger Polarität ein',
      'Schließt mit einer belegbasierten, realistischen institutionellen Empfehlung',
    ],
    modelAnswerDe: 'Die Einführung automatischer Übersetzungstechnologie an kommunalen Schaltern wird nicht nur wegen schnellerer mehrsprachiger Auskünfte, sondern auch als Mittel zum Abbau von Informationslücken im Notfall hoch geschätzt. Zugleich besteht jedoch die Tendenz, vor allem die Verarbeitungsgeschwindigkeit zu betonen, was erhebliche Risiken birgt, wenn Rechtsbegriffe oder medizinische Hinweise ungeprüft als Maschinenausgabe weitergegeben werden. In Bereichen, in denen Fehlübersetzungen unmittelbar die Sicherheit der Einwohner betreffen können, lässt sich kaum behaupten, dass automatische Übersetzung allein ausreichende Genauigkeit gewährleistet. Letztlich kann eine vertrauenswürdige öffentliche Verwaltung ohne Prüfstrukturen durch spezialisierte mehrsprachige Beratungskräfte nicht bestehen. Automatische Übersetzung klar als Hilfsmittel für die Erstunterstützung einzuordnen und verbindliche Betriebsrichtlinien mit abschließender menschlicher Prüfung aufzubauen, ist der wahrhaft wirksame Lösungsweg.',
  },
  'prof-c1-open-01:notes': {
    explanationDe: 'Schwerpunkte wie Katastrophenwarnungen, medizinische Formulare oder kommunale Websites sind gleichermaßen gültig, sofern Synthese und formelles Register gewahrt bleiben.',
    constraintsDe: 'Dogmatische Zuspitzungen (「絶対に〜だ」) statt abgewogener Modalität; 「〜なくして」 an ein bejahtes Prädikat anschließen; Vermischung mit です・ます.',
  },
  'prof-c1-retake-01': {
    promptDe: 'Vervollständige: 「本制度の特例措置は、来月三十一日（　）終了するものとする。」',
    explanationDe: '「Datum + をもって」 legt formell den genauen Endzeitpunkt einer Regelung oder Maßnahme fest.',
  },
  'prof-c1-retake-02': {
    promptDe: 'Vervollständige die wissenschaftliche Folgerung: 「二つの地域で共通の陶片が発見された事実は、当時の海上交易の存在（　）。」',
    explanationDe: '「〜を示唆している」 berichtet sachlich und ohne Übertreibung, worauf archäologische Befunde hindeuten.',
  },
};
