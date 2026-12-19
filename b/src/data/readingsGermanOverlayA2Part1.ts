import {
  registerReadingDeBand,
  type CompactReadingDeTuple,
} from './readingsGermanOverlayHelper';

/**
 * Bunshō 3.1.1 — German Reading Academy Overlay: A2.1 (20 passages, 80 blocks, 40 questions, 20 writing tasks)
 */
const A21_READINGS_DE: CompactReadingDeTuple[] = [
  [
    'read-a21-01',
    'Wochenendpläne in Kamakura',
    'Zwei Freunde planen bei einer Tasse Kaffee einen Samstagsausflug nach Kamakura.',
    [
      'Ich habe vor, am kommenden Samstag nach Kamakura zu fahren – möchtest du mitkommen?',
      'Das klingt toll! Sollen wir früh am Morgen losfahren und dann den Großen Buddha besichtigen?',
      'Ja. Am Nachmittag möchte ich zum Beispiel am Meer spazieren gehen und Matcha trinken.',
      'Da laut Wetterbericht schönes Wetter wird, nehme ich meine Kamera mit.',
    ],
    [
      [
        'Was möchten Misaki und Ken zuerst besichtigen, nachdem sie früh aufgebrochen sind?',
        ['Ein örtliches Museum', 'Den Großen Buddha (大仏)', 'Eine heiße Quelle'],
        'Ken schlägt vor, früh loszufahren und dann den Großen Buddha zu besichtigen (大仏を見に行きましょうか).',
      ],
      [
        'Warum nimmt Ken seine Kamera mit?',
        [
          'Weil der Wetterbericht sonniges Wetter vorhersagt',
          'Weil Misaki ihre vergessen hat',
          'Weil sie an einem Fotokurs teilnehmen',
        ],
        'Ken begründet es mit 天気予報では晴れるそうなので („Da laut Wetterbericht die Sonne scheinen soll“).',
      ],
    ],
  ],
  [
    'read-a21-02',
    'Mein erstes selbst gekochtes Curry',
    'Ein kurzer persönlicher Tagebucheintrag über das selbstständige Kochenlernen.',
    [
      'Da ich letzten Monat angefangen habe, allein zu wohnen, übe ich jeden Tag das Kochen.',
      'Anfangs konnte ich Gemüse nicht gut schneiden, aber inzwischen werde ich allmählich schneller darin.',
      'Gestern habe ich nach dem Rezept meiner Mutter zum ersten Mal Curry gekocht.',
      'Es ist sehr lecker geworden, deshalb möchte ich, dass beim nächsten Mal auch meine Freunde davon probieren.',
    ],
    [
      [
        'Warum hat die schreibende Person begonnen, jeden Tag Kochen zu üben?',
        [
          'Sie hat eine Stelle in einem Restaurant bekommen',
          'Sie wohnt seit letztem Monat allein',
          'Sie bereitet sich auf einen Kochwettbewerb vor',
        ],
        'Im ersten Satz heißt es 先月から一人暮らしを始めたので („Da ich letzten Monat angefangen habe, allein zu wohnen“).',
      ],
      [
        'Wessen Rezept wurde für das Curry verwendet?',
        ['Das Rezept der Mutter', 'Ein Kochbuch aus der Bibliothek', 'Das Rezept eines Freundes'],
        'Im Text steht 母のレシピを見ながら („während ich auf das Rezept meiner Mutter schaute“).',
      ],
    ],
  ],
  [
    'read-a21-03',
    'Hinweise eines ruhigen Lesecafés',
    'Eine hölzerne Hinweistafel am Eingang eines Büchercafés in Kyōto.',
    [
      'In diesem Café dürfen Sie jedes Buch, das Ihnen gefällt, frei lesen.',
      'Bitte sprechen Sie im Innenraum jedoch nicht mit lauter Stimme.',
      'Sie dürfen gern einen Laptop benutzen, aber Telefonate müssen draußen geführt werden.',
      'Da die Bücher nicht verschmutzt werden dürfen, stellen Sie sie nach dem Lesen bitte wieder an ihren ursprünglichen Platz im Regal zurück.',
    ],
    [
      [
        'Wo müssen Gäste telefonieren?',
        ['Leise an ihrem Tisch', 'Außerhalb des Cafés', 'In der Nähe des Bücherregals'],
        'Der Aushang schreibt vor: 電話は外でかけなければなりません („Telefonate müssen draußen geführt werden“).',
      ],
      [
        'Sind Laptops im Café erlaubt?',
        ['Ja, Laptops sind gestattet', 'Nein, alle elektronischen Geräte sind verboten', 'Nur an Werktagen'],
        'Im Text heißt es パソコンを使ってもかまいません („Sie dürfen gern einen Laptop benutzen“).',
      ],
    ],
  ],
  [
    'read-a21-ex01',
    'Lockerer Gruppenchat über das Abendessen am Freitag',
    'Zwei befreundete Studierende tauschen sich im lockeren Umgangston über Pläne für Freitag aus.',
    [
      'Hast du Freitagabend Zeit? Vor dem Bahnhof hat ein neues Curry-Lokal aufgemacht.',
      'Hab ich! Aber ist es nicht zu scharf? Ich vertrage sehr scharfes Essen nämlich nicht so gut.',
      'Keine Sorge, sie sollen auch mildes Curry haben. Treffen wir uns um halb sieben an der Fahrkartensperre.',
      'Super, da bin ich beruhigt! Dann bis Freitag.',
    ],
    [
      [
        'Welche Sorge äußert Sora wegen des Curry-Lokals?',
        ['Es könnte zu weit weg sein', 'Sie kann kein sehr scharfes Essen vertragen', 'Es schließt schon um 18:00 Uhr'],
        'あまり辛いものは食べられないんだ drückt aus, dass sie sehr scharfes Essen nicht gut essen kann.',
      ],
      [
        'Wann und wo wollen sie sich treffen?',
        ['Um 18:30 Uhr an der Fahrkartensperre', 'Um 18:00 Uhr in der Bibliothek', 'Um 19:00 Uhr im Lokal'],
        '六時半に改札で会おう schlägt ein Treffen um 18:30 Uhr an der Sperre vor.',
      ],
    ],
  ],
  [
    'read-a21-ex02',
    'Benimmregeln für das öffentliche Onsen',
    'Eine bebilderte Hinweistafel am Eingang eines Thermalbades in Hakone.',
    [
      'Waschen Sie sich vor dem Betreten der heißen Quelle bitte zuerst gründlich und steigen Sie erst dann ins Becken.',
      'Das kleine Handtuch dürfen Sie auf den Kopf legen, aber Sie dürfen es nicht ins Badewasser tauchen.',
      'Shampoo und Seife stehen bereit, daher müssen Sie nichts Eigenes mitbringen.',
      'Trocknen Sie das Wasser vor dem Hinausgehen gut mit dem Handtuch ab und kehren Sie erst dann in den Umkleideraum zurück.',
    ],
    [
      [
        'Was ist im Umgang mit dem kleinen Handtuch verboten?',
        ['Es auf den Kopf zu legen', 'Es ins Badewasser zu tauchen', 'Sich damit abzutrocknen'],
        'お湯の中に入れてはいけません untersagt ausdrücklich, das Handtuch ins Badewasser zu geben.',
      ],
      [
        'Müssen Gäste eigene Seife mitbringen?',
        ['Ja, immer', 'Nein, Shampoo und Seife werden bereitgestellt', 'Nur am Wochenende'],
        '自分で持ってこなくてもいいです bedeutet, dass man nichts selbst mitbringen muss.',
      ],
    ],
  ],
  [
    'read-a21-ex03',
    'Meine erste Fahrt mit dem Nachtbus',
    'Der Reiseblog-Eintrag eines Studierenden über eine Nachtbusfahrt von Tōkyō nach Kanazawa.',
    [
      'Sind Sie schon einmal mit einem Nachtbus gefahren? Ich bin letzten Monat zum ersten Mal mit einem gefahren.',
      'Da er günstiger als der Shinkansen ist, entschied ich mich, von Tōkyō nach Kanazawa mit dem Bus zu fahren.',
      'An einer Autobahnraststätte unterwegs trank ich warmen Tee und schaute in den Sternenhimmel.',
      'Ich war zwar etwas müde, aber frühmorgens durch den Kenrokuen-Garten spazieren zu können, war eine wunderbare Erfahrung.',
    ],
    [
      [
        'Warum wählte die schreibende Person den Nachtbus statt des Shinkansen?',
        ['Er war schneller', 'Er war günstiger', 'Die Züge fielen aus'],
        '新幹線より安いので erklärt, dass der Bus günstiger als der Hochgeschwindigkeitszug war.',
      ],
      [
        'Was tat die Person an der Raststätte unterwegs?',
        ['Sie kaufte einen Koffer', 'Sie trank warmen Tee und betrachtete die Sterne', 'Sie duschte'],
        '温かいお茶を飲んだり、星を見たりしました nennt genau diese beiden Tätigkeiten.',
      ],
    ],
  ],
  [
    'read-a21-ex04',
    'Was unsere Familie diesen Sommer unternehmen möchte',
    'Ein kurzer Aufsatz, der 〜たい für die erste Person mit 〜たがっている für dritte Personen kontrastiert.',
    [
      'In diesen Sommerferien planen wir, mit der ganzen Familie nach Okinawa zu reisen.',
      'Ich möchte im klaren Meer schwimmen, während meine jüngere Schwester unbedingt ins Aquarium gehen will.',
      'Mein Vater möchte gern die einheimische Küche probieren und liest jeden Tag im Reiseführer.',
      'Damit alle Freude an der Reise haben, hoffe ich, dass das Wetter schön wird.',
    ],
    [
      [
        'Wohin möchte die jüngere Schwester gehen?',
        ['Auf einen Bergwanderweg', 'Ins Aquarium', 'In ein Keramikmuseum'],
        '妹は水族館へ行きたがっています besagt, dass die Schwester ins Aquarium gehen möchte.',
      ],
      [
        'Warum verwendet der Text für die Schwester und den Vater たがっています?',
        ['Weil Wünsche dritter Personen beschrieben werden', 'Weil es Vergangenheit ist', 'Weil es ein Befehl ist'],
        'In schlichten Aussagesätzen stehen Wünsche dritter Personen mit 〜たがっている statt 〜たい.',
      ],
    ],
  ],
  [
    'read-a21-ex05',
    'Aushang für den Sprach-Austauschclub im Viertel',
    'Eine Mitteilung im Bürgerzentrum, die Anwohner zu einem wöchentlichen Konversationstreffen einlädt.',
    [
      'Jeden Samstag von 14:00 bis 16:00 Uhr veranstalten wir im Bürgerzentrum ein Austauschtreffen.',
      'Auch Anfänger können teilnehmen. Da wir langsam sprechen, kommen Sie bitte ganz unbesorgt vorbei.',
      'Sie können nicht nur zur japanischen Sprache, sondern auch zum Alltag und zur Küche in Japan Fragen stellen.',
      'Wer teilnehmen möchte, melde sich bitte bis Freitagabend per E-Mail an.',
    ],
    [
      [
        'Wann endet die Anmeldefrist?',
        ['Samstag um 16:00 Uhr', 'Freitagabend', 'Montagmorgen'],
        '金曜日の夕方までに申し込んでください legt den Freitagabend als Frist fest.',
      ],
      [
        'Wer darf teilnehmen?',
        ['Nur Fortgeschrittene', 'Auch Anfänger', 'Nur Universitätsstudierende'],
        '初級の方でも参加できます heißt ausdrücklich auch Anfänger willkommen.',
      ],
    ],
  ],
  [
    'read-a21-ex06',
    'Entscheidung zwischen eigener Wohnung und Wohngemeinschaft',
    'Eine Austauschstudentin wägt vor ihrem Umzug nach Ōsaka zwei Wohnmöglichkeiten ab.',
    [
      'Da ich nächsten Monat nach Ōsaka ziehe, überlege ich, ob eine eigene Wohnung oder ein Share-House besser ist.',
      'Eine eigene Wohnung ist ruhiger als ein Share-House, aber die Miete ist nicht so günstig wie dort.',
      'In einem Share-House kann ich jeden Tag Japanisch sprechen und finde wahrscheinlich auch schnell Freunde.',
      'Ich denke, ich probiere es zuerst einmal für ein halbes Jahr in einem Share-House.',
    ],
    [
      [
        'Welcher Vorteil einer eigenen Wohnung wird im Text genannt?',
        ['Sie ist ruhiger als ein Share-House', 'Sie hat eine niedrigere Miete', 'Mahlzeiten sind kostenlos'],
        'アパートはシェアハウスより静かですが hebt die größere Ruhe hervor.',
      ],
      [
        'Was beschließt die Person zunächst auszuprobieren?',
        ['In einem Hotel zu wohnen', 'Sechs Monate in einem Share-House zu leben', 'Ein Haus zu kaufen'],
        'まず半年だけシェアハウスに住んでみようと思います nennt den Plan, es für ein halbes Jahr im Share-House zu versuchen.',
      ],
    ],
  ],
  [
    'read-a21-ex07',
    'Höfliches Verschieben einer Wochenendwanderung',
    'Zwei Arbeitskollegen verschieben höflich ihren Wanderplan für Sonntag wegen Regens.',
    [
      'Was unsere Wanderung am Berg Takao am Sonntag betrifft: Der Wetterbericht hat sich auf Regen geändert, nicht wahr?',
      'Ja, stimmt. Im Regen auf einen Berg zu steigen ist doch etwas gefährlich.',
      'Wie wäre es, wenn wir sie auf nächsten Samstag verlegen?',
      'Nächsten Samstag passt es mir gut! Soll ich den anderen auch schon Bescheid geben?',
    ],
    [
      [
        'Warum verschieben sie die Wanderung zum Berg Takao?',
        ['Der Zug ist ausgefallen', 'Die Wettervorhersage hat sich auf Regen geändert', 'Takahashi ist krank'],
        '天気予報が雨に変わりましたね nennt den Grund.',
      ],
      [
        'Was bietet Minji an zu übernehmen?',
        ['Regenmäntel zu kaufen', 'Die übrige Gruppe zu benachrichtigen', 'Ein Hotel zu reservieren'],
        'みんなにも連絡しておきましょうか bietet an, alle anderen zu informieren.',
      ],
    ],
  ],
  [
    'read-a21-b24-01',
    'Regeln im Waschsalon prüfen',
    'Ein gedrucktes Hinweisschild an der Wand eines Waschsalons in der Nachbarschaft.',
    [
      'Prüfen Sie vor der Benutzung der Waschmaschine bitte, ob keine Schlüssel oder Münzen in Ihren Taschen geblieben sind.',
      'Das Waschmittel wird automatisch zugegeben, sodass Sie keines von zu Hause mitbringen müssen.',
      'Nehmen Sie Ihre Kleidung nach dem Ende des Waschgangs bitte sofort heraus, damit die nächste Person die Maschine nutzen kann.',
      'Bitte geben Sie keine Schuhe oder Haustierdecken in die normalen Waschmaschinen. Dafür vorgesehene Geräte befinden sich im hinteren Bereich.',
    ],
    [
      [
        'Warum müssen Kunden kein eigenes Waschmittel mitbringen?',
        [
          'Weil der Laden am Schalter Waschmittel verkauft',
          'Weil die Maschinen das Waschmittel automatisch dosieren',
          'Weil nur mit Wasser gewaschen wird',
        ],
        '洗剤は自動で入るので besagt, dass das Waschmittel automatisch zugeführt wird.',
      ],
      [
        'Wo soll man Schuhe oder Haustierdecken waschen?',
        [
          'In den Spezialmaschinen im hinteren Bereich',
          'In jeder normalen Waschmaschine',
          'Draußen am Waschbecken',
        ],
        'Der letzte Hinweis verweist auf 専用の機械が奥にあります (Spezialgeräte im hinteren Bereich).',
      ],
    ],
  ],
  [
    'read-a21-b24-02',
    'Ein Sonntagmorgen in der Bäckerei',
    'Ein Tagebucheintrag über ein entspanntes Ritual am Wochenende.',
    [
      'Jeden Sonntag stehe ich um sieben Uhr auf und gehe danach zur Bäckerei in der Nähe des Bahnhofs.',
      'Ich kaufe mir gern frisch gebackene Croissants und Anpan und esse sie auf einer Parkbank.',
      'Nach dem Frühstück verbringe ich die Zeit in aller Ruhe damit, ein Buch zu lesen oder Hunden beim Spazierengehen zuzusehen.',
      'Unter der Woche habe ich viel zu tun, aber diese ruhige Zeit gibt mir Kraft, ab Montag wieder mein Bestes zu geben.',
    ],
    [
      [
        'Wo isst die schreibende Person das am Sonntagmorgen gekaufte Gebäck?',
        ['Zu Hause in der Küche', 'Auf einer Bank im Park', 'Im Bahnhof'],
        '公園のベンチで食べるのが好きです gibt eindeutig eine Parkbank an.',
      ],
      [
        'Wobei hilft dieses Sonntagsritual der Person?',
        [
          'Es spart Geld beim Einkaufen',
          'Es gibt ihr Energie, um die arbeitsreiche Woche ab Montag anzugehen',
          'Es hilft ihr, Hausaufgaben schneller zu erledigen',
        ],
        'この静かな時間があると月曜日からも頑張れます erklärt, dass diese ruhige Zeit Kraft für die neue Woche schenkt.',
      ],
    ],
  ],
  [
    'read-a21-b24-03',
    'Einen Gruppenarbeitsraum in der Bibliothek reservieren',
    'Ein Student erkundigt sich bei einer Bibliotheksmitarbeiterin nach der Nutzung eines Gruppenraums.',
    [
      'Entschuldigen Sie, dürften wir heute Nachmittag einen Gruppenarbeitsraum benutzen?',
      'Ja, von 15:00 bis 17:00 Uhr ist einer frei. Zeigen Sie mir bitte zuerst Ihren Studierendenausweis.',
      'Bitte sehr. Darf man im Raum Tee trinken?',
      'Getränke mit Deckel sind in Ordnung, aber bringen Sie bitte keine Speisen mit hinein.',
    ],
    [
      [
        'Wann ist der Gruppenarbeitsraum verfügbar?',
        ['Von 13:00 bis 15:00 Uhr', 'Von 15:00 bis 17:00 Uhr', 'Von 17:00 bis 19:00 Uhr'],
        'Die Mitarbeiterin nennt 三時から五時まで空いていますよ (frei von 15:00 bis 17:00 Uhr).',
      ],
      [
        'Was ist im Gruppenarbeitsraum erlaubt?',
        ['Getränke mit Deckel', 'Sandwiches und Snacks', 'Offene Kaffeebecher ohne Deckel'],
        'ふたの付いた飲み物なら大丈夫ですが erlaubt nur verschließbare Getränke und untersagt Speisen.',
      ],
    ],
  ],
  [
    'read-a21-b24-04',
    'Besucherhinweise für einen Tempelgarten',
    'Eine hölzerne Hinweistafel am Eingang eines historischen Gartens in Nara.',
    [
      'Gehen Sie im Garten bitte auf den vorgegebenen Wegen. Das Moos darf nicht betreten werden.',
      'Sie dürfen gern fotografieren, aber verwenden Sie bitte kein Stativ.',
      'Wenn Sie die Haupthalle betreten, ziehen Sie bitte am Eingang die Schuhe aus und tragen Sie sie in einer Tüte bei sich.',
      'Das Tor schließt um 16:30 Uhr; achten Sie daher bei Ihrem Rundgang bitte auf die Uhrzeit.',
    ],
    [
      [
        'Welche Regel gilt für das Fotografieren im Garten?',
        [
          'Fotografieren ist vollständig verboten',
          'Fotos sind erlaubt, Stative jedoch nicht',
          'Nur Mitarbeitende dürfen fotografieren',
        ],
        '写真は撮ってもいいですが、三脚は使わないでください gestattet Fotos, untersagt aber Stative.',
      ],
      [
        'Was sollen Besucher beim Betreten der Haupthalle mit ihren Schuhen tun?',
        [
          'Sie draußen im Regen stehen lassen',
          'Sie ausziehen und in einer Tüte mit hineinnehmen',
          'Sie durchgehend anbehalten',
        ],
        '入口で靴を脱いで、袋に入れて持ってください weist an, die Schuhe auszuziehen und in einer Tüte mitzunehmen.',
      ],
    ],
  ],
  [
    'read-a21-b24-05',
    'Nachricht von der Gastmutter',
    'Ein handgeschriebener Zettel auf dem Esstisch für eine Austauschstudentin.',
    [
      'Liebe Emma, heute muss ich bis zum Abend arbeiten und komme daher spät nach Hause.',
      'Ich habe Nikujaga und Salat in den Kühlschrank gestellt. Wenn du Hunger hast, wärme es dir bitte in der Mikrowelle auf und iss schon.',
      'Da es nach Regen aussieht, wäre es mir eine große Hilfe, wenn du vor dem Abend die Wäsche vom Balkon hereinholen könntest.',
      'Gegen 19:30 Uhr bin ich zurück. Wenn etwas ist, schreib mir bitte jederzeit eine Nachricht.',
    ],
    [
      [
        'Um welchen Gefallen bittet die Gastmutter Emma?',
        [
          'Für alle das Abendessen zu kochen',
          'Vor dem Abend die Wäsche vom Balkon hereinzuholen',
          'Am Bahnhof Lebensmittel einzukaufen',
        ],
        '夕方前にベランダの洗濯物を取り込んでもらえると助かります bittet Emma, die Wäsche vor dem Regen hereinzuholen.',
      ],
      [
        'Wann rechnet die Gastmutter mit ihrer Rückkehr?',
        ['Gegen 17:30 Uhr', 'Gegen 18:30 Uhr', 'Gegen 19:30 Uhr'],
        '七時半ごろには戻ります nennt ausdrücklich 19:30 Uhr als Rückkehrzeit.',
      ],
    ],
  ],
  [
    'read-a21-b24-06',
    'Snowboarden in Nagano ausprobiert',
    'Ein kurzer Reiseblog-Eintrag über einen Winterausflug nach Nagano.',
    [
      'Letzten Monat bin ich mit Freunden nach Nagano gefahren und habe zum ersten Mal in meinem Leben Snowboarden ausprobiert.',
      'Ski gefahren war ich schon als Kind, aber auf dem Snowboard fiel mir selbst das bloße Stehen sehr schwer.',
      'Am Vormittag bin ich zigmal hingefallen, doch nachdem mich ein Lehrer unterrichtet hatte, konnte ich am Nachmittag nach und nach fahren.',
      'Abends haben wir warme Soba gegessen und die Schneelandschaft bewundert – es wurde eine unvergessliche Reise.',
    ],
    [
      [
        'Welchen Wintersport hatte die Person vor dieser Reise schon einmal ausprobiert?',
        ['Snowboarden', 'Skifahren', 'Schlittschuhlaufen'],
        'スキーは子どものころにしたことがありました verweist auf frühere Skierfahrung in der Kindheit.',
      ],
      [
        'Was veränderte sich zwischen Vormittag und Nachmittag?',
        [
          'Der Schnee hörte auf und die Pisten wurden geschlossen',
          'Nach dem Unterricht konnte die Person nach und nach fahren',
          'Die Person wechselte wieder zurück auf Skier',
        ],
        '先生に教えてもらって、午後には少しずつ滑れるようになりました zeigt den deutlichen Fortschritt nach der Stunde.',
      ],
    ],
  ],
  [
    'read-a21-b24-07',
    'Ein Geschenk für eine Freundin aussuchen',
    'Zwei Geschwister überlegen in einem Kaufhaus, welches Geburtstagsgeschenk sie kaufen sollen.',
    [
      'Was wäre wohl ein gutes Geburtstagsgeschenk für Hana? Etwas, das sie jeden Tag benutzen kann, ist doch besser als Blumen, oder?',
      'Stimmt. Da Hana Tee mag, wie wäre es mit einem schönen Becher?',
      'Gute Idee! Der weiße oder der blaue – welcher passt deiner Meinung nach besser zu ihr?',
      'Der blaue wirkt ruhiger und passt richtig zu Hana. Legen wir ihr außerdem noch ein kleines Päckchen Schwarztee dazu.',
    ],
    [
      [
        'Warum zieht Yui es vor, keine Blumen zu kaufen?',
        [
          'Blumen sind zu teuer',
          'Sie möchte lieber etwas schenken, das Hana täglich nutzen kann',
          'Hana ist gegen Blumen allergisch',
        ],
        '花より毎日使えるもののほうがいいよね begründet ihre Vorliebe für ein alltagstaugliches Geschenk.',
      ],
      [
        'Wofür entscheiden sie sich am Ende?',
        [
          'Für einen blauen Becher zusammen mit einem kleinen Päckchen Schwarztee',
          'Für einen weißen Becher und einen Blumenstrauß',
          'Für zwei Becher in verschiedenen Farben',
        ],
        'Haruto empfiehlt den blauen Becher und ergänzt それに小さな紅茶も付けてあげよう.',
      ],
    ],
  ],
  [
    'read-a21-b24-08',
    'Gitarrenkurs im Bürgerzentrum',
    'Ein Aushang im Bürgerzentrum wirbt für einen Akustikgitarrenkurs für Anfänger.',
    [
      'Wir bieten einen Gitarrenkurs an, an dem auch Menschen, die noch nie ein Instrument gespielt haben, ganz unkompliziert teilnehmen können.',
      'In einem Monat lernen Sie die Grundakkorde und können ein einfaches Lied spielen.',
      'Es ist kein Problem, wenn Sie keine eigene Gitarre besitzen. Sie können vor Ort kostenlos eine ausleihen.',
      'Wer teilnehmen möchte, melde sich bitte bis zum 20. dieses Monats am Schalter oder telefonisch an.',
    ],
    [
      [
        'Was können die Teilnehmenden innerhalb eines Monats erreichen?',
        [
          'Ein Solokonzert geben',
          'Grundakkorde und ein einfaches Lied spielen',
          'Eigene Noten schreiben',
        ],
        '一か月で、基本のコードと簡単な曲を一曲弾けるようになります nennt das Ziel nach einem Monat.',
      ],
      [
        'Was gilt, wenn man keine eigene Gitarre besitzt?',
        [
          'Man muss vor der ersten Stunde eine kaufen',
          'Man kann vor Ort kostenlos eine ausleihen',
          'Man darf nur zuhören',
        ],
        '会場で無料で借りることができます bestätigt die kostenlose Ausleihe am Veranstaltungsort.',
      ],
    ],
  ],
  [
    'read-a21-b24-09',
    'Ziele für meine Herbst-Lesechallenge',
    'Eine persönliche Notiz eines Lernenden mit konkreten Lesezielen für japanische Bücher.',
    [
      'Da es kühler geworden ist, habe ich mir vorgenommen, in diesem Herbst fünf japanische Bücher zu lesen.',
      'Schwierige Romane dauern bei mir noch lange, deshalb möchte ich zuerst mit kurzen Essays beginnen.',
      'Ich mache es mir zur Gewohnheit, jeden Abend vor dem Schlafengehen fünfzehn Minuten zu lesen und interessante Wörter in ein Heft zu schreiben.',
      'Wenn ich alle ausgelesen habe, möchte ich meinen Freunden das beste Buch empfehlen.',
    ],
    [
      [
        'Warum will die Person mit kurzen Essays beginnen?',
        [
          'Weil die Bibliothek nur Essays hat',
          'Weil schwierige Romane noch zu viel Zeit kosten',
          'Weil eine Lehrkraft sie aufgegeben hat',
        ],
        '難しい小説はまだ時間がかかるので begründet den Einstieg mit kurzen Essays.',
      ],
      [
        'Welche tägliche Gewohnheit pflegt die Person?',
        [
          'Vor dem Schlafengehen fünfzehn Minuten lesen und interessante Wörter notieren',
          'Jedes Wochenende ein ganzes Buch durchlesen',
          'Morgens jede Seite laut übersetzen',
        ],
        '毎日寝る前に十五分だけ読んで、面白い言葉をノートに書くことにしています beschreibt diese tägliche Routine.',
      ],
    ],
  ],
  [
    'read-a21-b24-10',
    'Fahrrad oder Zug auf dem Arbeitsweg',
    'Ein kurzer persönlicher Vergleich in einem Alltagsforum.',
    [
      'Von mir zu Hause bis zur Firma brauche ich zwanzig Minuten mit dem Zug und fünfundzwanzig Minuten mit dem Fahrrad.',
      'An Regentagen ist der Zug praktischer, aber die Morgenzüge sind sehr voll.',
      'An sonnigen Tagen ist Radfahren angenehmer als der Zug und zugleich eine gute Bewegung.',
      'Außerdem spart es Fahrtkosten, sodass ich bei schönem Wetter möglichst oft mit dem Fahrrad pendle.',
    ],
    [
      [
        'Welches Verkehrsmittel braucht für den Arbeitsweg weniger Zeit?',
        ['Der Zug (20 Minuten)', 'Das Fahrrad (25 Minuten)', 'Beide dauern genau gleich lang'],
        '電車で二十分、自転車で二十五分かかります zeigt, dass der Zug fünf Minuten schneller ist.',
      ],
      [
        'Welche Vorteile des Radfahrens nennt die schreibende Person?',
        [
          'Es ist bei Regen schneller und nachts sicherer',
          'Es ist bei schönem Wetter angenehm, bietet Bewegung und senkt die Fahrtkosten',
          'Die Firma stellt kostenlose Fahrräder bereit',
        ],
        'Genannt werden angenehmes Gefühl (気持ちがいい), Bewegung (運動にもなります) und niedrigere Fahrtkosten (交通費も安くなる).',
      ],
    ],
  ],
];

export function registerReadingsGermanOverlayA2Part1(): void {
  registerReadingDeBand(A21_READINGS_DE);
}
