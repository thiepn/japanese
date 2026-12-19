import {
  registerReadingDeBand,
  type CompactReadingDeTuple,
} from './readingsGermanOverlayHelper';

/**
 * Bunshō 3.1.1 — German Reading Academy Overlay: B1.1 (30 passages, 121 blocks, 80 questions, 30 writing tasks)
 */
const B11_READINGS_DE: CompactReadingDeTuple[] = [
  [
    'read-b11-01',
    'Verschiebung eines Kundenbesuchs',
    'Zwei Kollegen stimmen während der Taifunsaison einen geplanten Kundenbesuch ab.',
    [
      'Laut Wetterbericht nähert sich ab morgen Nachmittag ein Taifun.',
      'Verstehe. Wenn der öffentliche Verkehr ausfällt, wird die Dienstreise nach Ōsaka schwierig.',
      'Wenn wir auf eine Online-Besprechung umstellen, sollten wir die Gegenseite besser frühzeitig kontaktieren.',
      'Verstanden. Damit ihnen keine Unannehmlichkeiten entstehen, schicke ich sofort eine E-Mail.',
    ],
    [
      [
        'Warum könnte die Dienstreise nach Ōsaka beeinträchtigt werden?',
        [
          'Morgen Nachmittag nähert sich ein Taifun',
          'Das Kundenteam befindet sich im saisonalen Urlaub',
          'Die zweisprachigen Präsentationsfolien sind noch nicht fertig',
        ],
        'Takahashi berichtet: 明日の午後から台風が近づくそうです („Ab morgen Nachmittag nähert sich ein Taifun“).',
      ],
      [
        'Welche Alternative schlägt Takahashi vor?',
        [
          'Das gemeinsame Projekt abzusagen und das Budget abzurechnen',
          'Das Treffen auf eine Online-Videokonferenz umzustellen',
          'Statt mit dem Zug über die Autobahn nach Ōsaka zu fahren',
        ],
        'Takahashi sagt: オンライン会議に変更するなら、早めに先方へ連絡したほうがよさそうです.',
      ],
    ],
  ],
  [
    'read-b11-02',
    'Homeoffice und Tagesrhythmus',
    'Eine Alltagskolumne über den Vergleich von Pendeln und Arbeiten im Homeoffice.',
    [
      'Durch die Verbreitung von Homeoffice können immer mehr Menschen arbeiten, ohne sich in überfüllte Pendlerzüge zu drängen.',
      'Obwohl die Pendelzeit wegfällt und mehr freie Zeit bleibt, berichten manche, dass sie sogar schneller ermüden.',
      'Das liegt daran, dass sich Arbeit und Erholung zu Hause nur schwer trennen lassen und man leicht bis spät in die Nacht vor dem Bildschirm sitzt.',
      'Um gesund zu bleiben, sollte man sich eine eigene Übergangsgewohnheit schaffen – etwa einen morgendlichen Spaziergang.',
    ],
    [
      [
        'Warum fühlen sich manche Homeoffice-Beschäftigte trotz wegfallendem Arbeitsweg müder?',
        [
          'Sie nehmen jede Woche an zu wenigen regelmäßigen Abstimmungen teil',
          'Arbeit und Erholung verschwimmen zu Hause, sodass sich die Bildschirmzeit verlängert',
          'Ihre heimische Breitbandverbindung bricht wiederholt ab',
        ],
        'Der Text erläutert: 家では仕事と休みの区切りがつけにくく、つい夜遅くまで画面を見てしまうからだ.',
      ],
      [
        'Welche Lösung empfiehlt die Autorin bzw. der Autor?',
        [
          'An fünf Tagen pro Woche wieder ins Büro zurückzukehren',
          'Ein tägliches Übergangsritual wie einen Morgenspaziergang aufzubauen',
          'In späten Nachmittagsphasen zusätzlichen Espresso zu trinken',
        ],
        'Der Schlussabsatz rät: 朝の散歩など自分なりの切り替え習慣を作るべきだ.',
      ],
    ],
  ],
  [
    'read-b11-03',
    'Von einem Abendgewitter überrascht',
    'Eine lebendige Erzählung zum Üben des Betroffenheitspassivs und unerwarteter Hilfsbereitschaft.',
    [
      'Gestern Abend wurde ich auf dem Heimweg vom Einkaufen plötzlich von starkem Regen überrascht.',
      'Da der Morgen völlig wolkenlos und sonnig gewesen war, hatte ich meinen Taschenschirm zu Hause gelassen.',
      'Als ich ratlos unter dem Vordach der Einkaufsstraße stand, lieh mir der Inhaber eines Blumenladens einen alten Schirm.',
      'Heute will ich den Schirm zurückbringen und bei der Gelegenheit saisonale Blumen für mein Zimmer kaufen.',
    ],
    [
      [
        'Warum hatte die erzählende Person keinen Regenschirm dabei?',
        [
          'Ihr Schirm war zuvor kaputtgegangen',
          'Der Himmel war morgens völlig klar gewesen, sodass sie ihn zu Hause gelassen hatte',
          'Sie hatte ihn einem Kollegen geliehen',
        ],
        'Im Text heißt es: 朝は雲一つない晴れだったので、折りたたみ傘を家に置いてきてしまったのです.',
      ],
      [
        'Wer half der Person während des Wolkenbruchs?',
        ['Ein Taxifahrer', 'Der Inhaber eines Blumenladens (花屋の店主)', 'Ein Nachbar'],
        '花屋の店主が古い傘を貸してくれました („Der Inhaber des Blumenladens lieh mir einen alten Schirm“).',
      ],
    ],
  ],
  [
    'read-b11-ex01',
    'Gerade erst eingezogen: Die erste Woche in Fukuoka',
    'Eine neu zugezogene Person teilt ihre ersten Eindrücke vom Einleben in Fukuoka.',
    [
      'Ich bin erst letzte Woche nach Fukuoka gezogen und stecke noch mitten im Auspacken meiner Wohnung.',
      'In den ersten beiden Tagen kannte ich mich nicht aus und verlief mich, doch beim täglichen Umhergehen präge ich mir die Wege langsam ein.',
      'Auch die Menschen in der Einkaufsstraße nebenan sprechen mich freundlich an, sodass ich mich hier wohl sicher und gut einleben werde.',
      'Von nun an möchte ich nach und nach mehr Freunde vor Ort finden.',
    ],
    [
      [
        'Womit ist die Person gerade beschäftigt?',
        ['Mit der Wohnungssuche', 'Mit dem Auspacken und Einräumen des Zimmers', 'Mit dem Rückumzug nach Tōkyō'],
        'まだ部屋の荷物を片付けているところです bedeutet, dass sie gerade mitten im Auspacken steckt.',
      ],
      [
        'Worin unterscheiden sich 〜てくる und 〜ていく in diesem Text?',
        [
          'てくる verfolgt eine Entwicklung bis in die Gegenwart (覚えてきました); ていく richtet den Blick in die Zukunft (増やしていく)',
          'Beide stehen für die Vergangenheit',
          'Sie sind beliebig austauschbar',
        ],
        '覚える + てきた zeigt schrittweises Lernen bis jetzt; 増やす + ていく richtet das Vorhaben in die Zukunft.',
      ],
    ],
  ],
  [
    'read-b11-ex02',
    'Erinnerungen beim ersten Herbstwind',
    'Ein nachdenklicher Kurztext, der jahreszeitliche Eindrücke mit persönlichen Erinnerungen verknüpft.',
    [
      'Jedes Mal, wenn der Oktober beginnt und ein kühler Wind weht, erinnere ich mich an das Schulkulturfest in meiner Oberschulzeit.',
      'Damals fiel mitten in den Proben der gesamten Klasse für unser Theaterstück die Hauptrolle wegen einer Erkältung aus.',
      'Um den Ersatztext noch vor Einbruch der Dunkelheit auswendig zu lernen, blieben alle im Klassenzimmer und halfen einander.',
      'Bei der Aufführung verhaspelten wir uns bei einigen Zeilen, doch den Applaus im Moment des Schlusses werde ich bis heute nicht vergessen.',
    ],
    [
      [
        'Welches unerwartete Problem trat während der Proben auf?',
        ['Die Bühne brach zusammen', 'Die Hauptdarstellerin bzw. der Hauptdarsteller fehlte wegen einer Erkältung', 'Das Textbuch ging verloren'],
        '練習をしている最中に、主役が風邪で休んでしまった.',
      ],
      [
        'Warum verwendet der Text 暗くならないうちに?',
        ['Um das knappe Zeitfenster vor Einbruch der Dunkelheit zu betonen', 'Um eine wiederholte Gewohnheit zu bezeichnen', 'Um Bedauern auszudrücken'],
        'Vないうちに markiert eine Handlung, die vor dem Eintreten einer ungünstigen Veränderung erfolgen soll.',
      ],
    ],
  ],
  [
    'read-b11-ex03',
    'Den passenden JR-Bahnpass klug auswählen',
    'Eine Reisekolumne vergleicht Regionalpässe anhand aller vier japanischen Konditionalformen.',
    [
      'Wenn Sie hauptsächlich die Kansai-Region bereisen, lohnt sich ein Regionalpass weit mehr als der landesweite Pass.',
      'Wenn Sie vorab online reservieren, müssen Sie am Bahnhofsschalter nicht lange anstehen.',
      'Mit dem Limited Express halbiert sich die Fahrtzeit, allerdings sollten Sie reservierte Sitzplätze frühzeitig buchen.',
      'Sobald Ihr Reiseplan feststeht, summieren und vergleichen Sie am besten zuerst die Einzelfahrpreise der wichtigsten Strecken.',
    ],
    [
      [
        'Wann empfiehlt sich ein Regionalpass eher als ein landesweiter Pass?',
        ['Wenn man überwiegend eine Region wie Kansai bereist', 'Wenn man nur Stadtbusse nutzt', 'Wenn man ohne Zugfahrten in einem Hotel bleibt'],
        '関西地方を中心に旅行するなら、地域限定パスのほうがずっとお得です.',
      ],
      [
        'Welcher Vorteil der Online-Vorabbuchung wird genannt?',
        ['Kostenlose Hotel-Upgrades', 'Vermeidung langer Warteschlangen am Bahnhofsschalter', 'Unbegrenztes Gepäck'],
        '駅の窓口で長く並ぶ必要がありません.',
      ],
    ],
  ],
  [
    'read-b11-ex04',
    'Ein völlig verregneter Arbeitsweg',
    'Eine humorvolle Alltagsepisode, die das japanische indirekte (Betroffenheits-)Passiv vorführt.',
    [
      'Heute Morgen hatte ich wirklich Pech. Fünf Minuten nachdem ich das Haus verlassen hatte, geriet ich in einen plötzlichen Wolkenbruch.',
      'Im überfüllten Zug trat mir der Fahrgast neben mir auf den Fuß, und obendrein wurde auch noch meine Tasche mit wichtigen Unterlagen nass.',
      'Als ich im Büro ankam, sagte mein Abteilungsleiter besorgt: „Sie sind ja ganz durchnässt“, und lieh mir ein Ersatzhandtuch.',
      'Der Morgen war miserabel, doch letztlich wurde es ein Tag, den die Freundlichkeit meiner Mitmenschen gerettet hat.',
    ],
    [
      [
        'Welche beiden Missgeschicke trafen die erzählende Person vor der Ankunft im Büro?',
        [
          'Sie verschlief und verlor ihre Geldbörse',
          'Sie geriet in Starkregen und ihr wurde im vollen Zug auf den Fuß getreten',
          'Sie wurde krank und vergaß ihre Schuhe',
        ],
        '急な土砂降りに降られてしまった und 隣の人に足を踏まれた schildern beide Missgeschicke.',
      ],
      [
        'Wie reagierte der Abteilungsleiter?',
        ['Er schimpfte mit der Person', 'Er zeigte Mitgefühl und lieh ein Ersatzhandtuch', 'Er schickte die Person nach Hause'],
        '心配され、予備のタオルを貸してもらった.',
      ],
    ],
  ],
  [
    'read-b11-ex05',
    'Die erste Präsentation im Praktikum',
    'Ein Studierender blickt auf Kausativ- und Kausativ-Passiv-Erfahrungen während eines Sommerpraktikums zurück.',
    [
      'Während meines Sommerpraktikums durfte ich an einer echten Planungsbesprechung teilnehmen.',
      'Als ich die Präsentationsfolien erstellte, ließ mich eine erfahrene Kollegin die Zahlen immer wieder nachprüfen, was ziemlich anstrengend war.',
      'Doch genau dank dieser Vorbereitung konnte ich bei der eigentlichen Sitzung selbstbewusst vortragen.',
      'Am Ende erhielt ich das Lob „Sehr gut verständlich“ und spürte wirklich, wie erfüllend diese Arbeit ist.',
    ],
    [
      [
        'Welche anspruchsvolle Aufgabe verlangte die erfahrene Kollegin im Praktikum?',
        ['Kaffee für das Büro zu kochen', 'Die Zahlenangaben wiederholt gegenzuprüfen', 'Einen Roman zu übersetzen'],
        '先輩に何度も数字を確認させられて beschreibt die wiederholte Pflicht zur Zahlenprüfung.',
      ],
      [
        'Wie wirkte sich die strenge Vorbereitung auf die eigentliche Präsentation aus?',
        ['Der Praktikant brach das Praktikum ab', 'Der Praktikant trug sicher vor und wurde gelobt', 'Die Besprechung wurde abgesagt'],
        '自信を持って説明することができました und 「とてもわかりやすい」と褒められて.',
      ],
    ],
  ],
  [
    'read-b11-ex06',
    'Warum lokale Einkaufsstraßen wieder aufleben',
    'Ein kurzer Lokalzeitungsartikel zur Gegenüberstellung von 〜ために und 〜ように.',
    [
      'In letzter Zeit arbeiten junge Ladeninhaber zusammen, um ältere regionale Einkaufsstraßen neu zu beleben.',
      'Damit Eltern und Kinder ganz ungezwungen vorbeischauen können, wurden Ruhebereiche und eine Bilderbuchecke eingerichtet.',
      'Außerdem werden mehrsprachige Orientierungskarten ausgegeben, damit sich auch internationale Gäste leicht zurechtfinden.',
      'Solche Ideen leisten einen großen Beitrag dazu, den Charme der Region an die nächste Generation weiterzugeben.',
    ],
    [
      [
        'Warum wurden Ruhebereiche und eine Bilderbuchecke eingerichtet?',
        ['Um die Mieten zu erhöhen', 'Damit Eltern und Kinder ungezwungen vorbeischauen können', 'Um alle Geschäfte zu ersetzen'],
        '親子で気軽に立ち寄れるように benennt das Ziel.',
      ],
      [
        'Warum steht nach 立ち寄れる die Form ように statt ために?',
        ['Weil 立ち寄れる ein nicht-willensgesteuertes Potentialverb ist', 'Weil es Vergangenheit ist', 'Weil es umgangssprachlich ist'],
        'Potentialformen, verneinte Verben und Adjektive verlangen ように statt ために.',
      ],
    ],
  ],
  [
    'read-b11-ex07',
    'Wetterbeobachtung: Es sieht nach Regen aus vs. die Vorhersage meldet trocken',
    'Zwei Wanderer vergleichen unmittelbare visuelle Eindrücke (〜そうだ / 〜ようだ) mit Gehörtem (〜そうだ / 〜らしい).',
    [
      'Über dem Berg ziehen dunkle Wolken auf. Es sieht aus, als würde es bald regnen.',
      'Nanu, laut den Morgennachrichten sollte es doch bis zum Abend gar nicht regnen …',
      'Bergwetter soll ja bekanntlich schnell umschlagen. Der Wind scheint auch schon kälter zu werden.',
      'Stimmt. Ehe es richtig zu schütten beginnt, sollten wir lieber frühzeitig absteigen.',
    ],
    [
      [
        'Was hatten die Morgennachrichten gemeldet?',
        ['Starken Schneefall den ganzen Tag', 'Dass es bis zum Abend nicht regnen werde', 'Dass der Wanderweg gesperrt sei'],
        '今朝のニュースによると、夕方までは降らないそうだった.',
      ],
      [
        'Wofür entscheiden sich Kenta und Nana?',
        ['Weiter hinaufzusteigen', 'Frühzeitig vom Berg abzusteigen', 'Über Nacht zu zelten'],
        '早めに下山することにしましょう bedeutet „Lasst uns frühzeitig absteigen“.',
      ],
    ],
  ],
  [
    'read-b11-b24-01',
    'Ein unerwarteter Halt an einem ländlichen Bahnhof',
    'Ein Reisender verpasst auf einer Nebenbahn seine Haltestelle und entdeckt ein ruhiges Küstenstädtchen.',
    [
      'Während ich in der Küsten-Nebenbahn die Aussicht genoss, fuhr ich versehentlich eine Station über meinen eigentlichen Halt hinaus.',
      'Da ich volle vierzig Minuten auf den nächsten Gegenzug warten musste, beschloss ich, ein wenig rund um den Bahnhof spazieren zu gehen.',
      'Als ich den Hang hinunterging, entdeckte ich direkt am Hafen ein Café, das aus einem alten Lagerhaus umgebaut worden war.',
      'Die Limonade, die ich trank, während ich durch das Fenster heimkehrenden Fischerbooten zusah, schmeckte besonders – so etwas erlebt man auf einer streng durchgeplanten Reise nie.',
    ],
    [
      [
        'Warum spazierte die Person durch das kleine Städtchen?',
        [
          'Sie hatte dort eine Café-Tour geplant',
          'Sie hatte ihren Halt verpasst und musste vierzig Minuten auf den Gegenzug warten',
          'Der Zug hatte am Hafen eine Panne',
        ],
        '乗り過ごしてしまいました und 四十分も待たなければならなかったので zeigen die ungeplante Wartezeit.',
      ],
      [
        'In was für einem Gebäude befand sich das entdeckte Café?',
        ['In einem neuen Glasturm', 'In einem umgebauten alten Lagerhaus am Hafen', 'In einem stillgelegten Klassenzimmer'],
        '港のすぐそばに古い倉庫を直したカフェを見つけました benennt das umgebaute Lagerhaus.',
      ],
      [
        'Wie bewertete die Person das Versehen am Ende?',
        [
          'Sie war froh, weil es ein besonderes Erlebnis abseits fester Pläne schenkte',
          'Sie bereute es, ihr ursprüngliches Ziel verpasst zu haben',
          'Sie nahm sich vor, nie wieder mit Nebenbahnen zu fahren',
        ],
        '予定どおりの旅では味わえない特別な味がしました zeigt Wertschätzung für den zufälligen Umweg.',
      ],
    ],
  ],
  [
    'read-b11-b24-02',
    'Wenn die Kirschbäume früher blühen',
    'Eine saisonale Kolumne darüber, wie die frühere Kirschblüte Frühlingsfeiern in Japan verändert.',
    [
      'In Japan hält sich seit Langem das Bild, dass die Einschulungsfeiern im April von voll erblühten Kirschbäumen begleitet werden.',
      'In den letzten Jahren wird es jedoch immer öfter schon im März warm, sodass die Bäume zur Einschulungszeit nicht selten bereits grüne Blätter tragen.',
      'Jedes Mal, wenn die Blüteprognose veröffentlicht wird, ziehen viele Menschen ihre Hanami- und Reisepläne vor.',
      'Im Zuge des jahreszeitlichen Wandels verändert sich vielleicht auch allmählich die Art, wie wir den Frühling genießen.',
    ],
    [
      [
        'Welches traditionelle Bild verändert sich in den letzten Jahren?',
        [
          'Voll blühende Kirschbäume zu den Einschulungsfeiern im April',
          'Dass Schulen das akademische Jahr im September beginnen',
          'Dass Menschen das Hanami ganz aufgeben',
        ],
        'Die ersten beiden Absätze kontrastieren das April-Blütebild mit bereits belaubten Bäumen (葉桜) nach warmen Märztagen.',
      ],
      [
        'Wie reagieren viele Menschen bei Veröffentlichung der Blüteprognose?',
        [
          'Sie sagen Frühlingsreisen vollständig ab',
          'Viele verlegen ihre Hanami- und Reiseterminpläne nach vorn',
          'Sie verschieben Einschulungsfeiern um zwei Wochen',
        ],
        '花見の予定や旅行の日程を前倒しする人も多くなっています beschreibt das Vorziehen der Pläne.',
      ],
      [
        'Welcher Ton prägt das Fazit des Textes?',
        [
          'Nachdenklich und behutsam gegenüber allmählichem kulturellem Wandel',
          'Verärgert über die Wetterdienste',
          'Überzeugt, dass Kirschbäume künftig gar nicht mehr blühen',
        ],
        '変わってきているのかもしれません nutzt abwägende Modalität für eine ruhige Reflexion.',
      ],
    ],
  ],
  [
    'read-b11-b24-03',
    'Zwischen Express- und Standardversand wählen',
    'Eine Kundin bespricht am Paketdienstschalter den Versand zerbrechlicher Keramik nach Hokkaidō.',
    [
      'Ich möchte Keramikteller nach Hokkaidō schicken – kommen sie bis übermorgen Vormittag an?',
      'Wenn Sie das Paket heute bis 15:00 Uhr aufgeben, erreicht es den Empfänger sogar im Standardversand übermorgen Vormittag.',
      'Zum Glück. Da es sich allerdings um zerbrechliche Ware handelt, mache ich mir bei einem normalen Karton etwas Sorgen.',
      'Für Keramik sind ein stabiler Spezialkarton und Polstermaterial deutlich sicherer. Wir helfen Ihnen am Schalter auch gern beim Verpacken.',
      'Das nehme ich sehr gern an. Ich notiere mir auch die Sendungsnummer, damit ich den Empfänger gleich bei Zustellung informieren kann.',
    ],
    [
      [
        'Welche Bedingung muss erfüllt sein, damit der Standardversand übermorgen Vormittag in Hokkaidō ankommt?',
        [
          'Einen Aufpreis für Luftexpress zahlen',
          'Die Aufgabe heute bis 15:00 Uhr abschließen',
          'Einen kleinen Umschlag statt eines Kartons verwenden',
        ],
        '今日の午後三時までに受付を済ませれば nennt 15:00 Uhr als Annahmeschluss.',
      ],
      [
        'Welche Lösung bietet die Schalterkraft für die Sorge um die Zerbrechlichkeit?',
        [
          'Einen stabilen Spezialkarton mit Polstermaterial und Packhilfe am Schalter',
          'Den Versand von Keramik abzulehnen',
          'Jeden Teller an einem anderen Tag zu verschicken',
        ],
        '厚手の専用箱と緩衝材 und 窓口で梱包も手伝え nennen sowohl Verpackungsmaterial als auch Hilfe.',
      ],
      [
        'Warum möchte sich die Kundin die Sendungsnummer notieren?',
        [
          'Um beim nächsten Mal Rabatt zu bekommen',
          'Um die empfangende Person sofort nach der Zustellung zu benachrichtigen',
          'Um die Lieferadresse später noch zu ändern',
        ],
        '届いたら相手にすぐ連絡できるように nennt den Zweck des Notierens.',
      ],
    ],
  ],
  [
    'read-b11-b24-04',
    'Wie traditionelles Indigofärben bewahrt wird',
    'Ein Kulturartikel über Werkstätten für Indigofärberei in der Präfektur Tokushima.',
    [
      'Der vor allem in der Präfektur Tokushima angebaute Indigo wird seit der Edo-Zeit weithin für Alltagskimonos und Ladenvorhänge genutzt.',
      'Das Färben mittels natürlicher Gärung ist aufwendig, doch es ist dafür bekannt, dass die Farbe mit jedem Waschen noch tiefer und schöner wirkt.',
      'Zeitweise ging die Zahl der Handwerker unter dem Druck chemischer Farbstoffe zurück, doch in jüngster Zeit entstehen durch jüngere Generationen auch neue Entwürfe.',
      'Zudem wächst das Angebot an Mitmach-Werkstätten, die die Faszination des tiefen Indigoblaus auch Reisenden aus dem Ausland vermitteln.',
    ],
    [
      [
        'Für welche Eigenschaft ist natürlich vergorenes Indigofärben bekannt?',
        [
          'Es ist in weniger als zehn Minuten fertig',
          'Sein Farbton wird durch häufiges Waschen noch stimmiger und schöner',
          'Es funktioniert nur auf Kunstfasern',
        ],
        '洗うほどに美しい色に落ち着くことで知られています hebt die wachsende Farbtiefe hervor.',
      ],
      [
        'Warum sank die Zahl der Indigofärber zeitweise?',
        [
          'Indigopflanzen wuchsen in Japan nicht mehr',
          'Sie gerieten durch chemische Farbstoffe unter Druck',
          'Ladenvorhänge wurden verboten',
        ],
        '一時は化学染料に押されて職人が減りました nennt synthetische Farbstoffe als Ursache.',
      ],
      [
        'Wie erreicht das Handwerk heute neue Zielgruppen?',
        [
          'Durch neue Entwürfe jüngerer Handwerker und Mitmach-Werkstätten für Besucher',
          'Ausschließlich über Museumslehrbücher',
          'Durch den Ersatz der Gärung durch industriellen Druck',
        ],
        'Die letzten beiden Absätze nennen junge Gestalter (若い世代によって) und Erlebniswerkstätten (体験工房).',
      ],
    ],
  ],
  [
    'read-b11-b24-05',
    'Kinder das Wochenendmenü planen lassen',
    'Eine Familienkolumne darüber, wie gemeinsames Kochen Selbstständigkeit fördert.',
    [
      'Wenn es stressig ist, erledigen Eltern das Kochen oft ganz allein, doch am Wochenende lasse ich meine Kinder den Speiseplan entwerfen.',
      'Anfangs dauerte selbst das Aufschlagen eines Eis lange, aber ich ließ sie zunächst ungefährliche Handgriffe frei ausprobieren.',
      'Wenn sie die Zutaten selbst aussuchen und kochen, essen sie sogar Gemüse bereitwillig, das sie sonst eigentlich nicht mögen.',
      'Ich habe das Gefühl, dass auch ihr Selbstvertrauen wächst, wenn man bei Missgeschicken nicht schimpft, sondern gemeinsam überlegt: „Wie machen wir es das nächste Mal?“',
    ],
    [
      [
        'Welcher unerwartete Vorteil zeigte sich, sobald die Kinder selbst Zutaten wählten und kochten?',
        [
          'Die Einkaufskosten halbierten sich',
          'Sie aßen sogar ungeliebtes Gemüse bereitwillig',
          'Das Abendessen war in zehn Minuten fertig',
        ],
        '普段は苦手な野菜も進んで食べるようになりました schildert die neue Offenheit gegenüber Gemüse.',
      ],
      [
        'Wie reagiert der Elternteil, wenn den Kindern beim Kochen Fehler passieren?',
        [
          'Er übernimmt sofort wieder die Küche',
          'Er bleibt ruhig und überlegt gemeinsam mit ihnen, wie es beim nächsten Mal besser klappt',
          'Er streicht das Wochenendkochen für einen Monat',
        ],
        '失敗しても怒らずに「次はどうすればいいかな」と一緒に考える beschreibt den konstruktiven Umgang.',
      ],
      [
        'Was deutet 自由にやらせてみました über die Rolle des Elternteils an?',
        [
          'Die Kinder gegen ihren Willen zu zwingen',
          'Ihnen ungefährliche Aufgaben eigenständig zu erlauben und sie zu ermutigen',
          'Sie völlig unbeaufsichtigt mit scharfen Messern hantieren zu lassen',
        ],
        '危険でない作業から自由にやらせてみました nutzt den erlaubenden Kausativ für sichere Selbstständigkeit.',
      ],
    ],
  ],
  [
    'read-b11-b24-06',
    'E-Mail: Antrag auf Teilnahme an einer externen Weiterbildung',
    'Ein Mitarbeiter bittet seinen Abteilungsleiter höflich um Genehmigung für ein externes Seminar.',
    [
      'Sehr geehrter Herr Abteilungsleiter Kimura, vielen Dank für Ihre fortwährende Unterstützung. Hier spricht Mori aus der PR-Abteilung.',
      'Dürfte ich am 12. des kommenden Monats an der externen Weiterbildung „Datennutzung und PR-Strategie“ teilnehmen?',
      'Am Nachmittag jenes Tages wäre ich abwesend, doch die Routineaufgaben erledige ich bis zum Vortag und dringende Vertretungen übergebe ich vorab an meinen Kollegen Hayashi.',
      'Die Inhalte der Fortbildung werde ich in einem Bericht zusammenfassen und in der Teambesprechung der darauffolgenden Woche teilen. Vielen Dank für Ihre wohlwollende Prüfung.',
    ],
    [
      [
        'Wie plant Mori die Vertretung während der Abwesenheit am Nachmittag des 12.?',
        [
          'Alle Routineaufgaben auf die nächste Woche zu verschieben',
          'Routineaufgaben bis zum Vortag zu erledigen und dringende Fälle an Hayashi zu übergeben',
          'In den Seminarpausen vom Veranstaltungsort aus zu arbeiten',
        ],
        '定例業務は前日までに済ませ、緊急対応は同僚の林に引き継いでおきます erläutert den Vertretungsplan.',
      ],
      [
        'Wie profitiert das übrige Team von Moris Teilnahme?',
        [
          'Mori fasst die Ergebnisse in einem Bericht zusammen und teilt sie in der nächsten Teambesprechung',
          'Der Seminarleiter besucht kostenlos das Büro',
          'Jedes Teammitglied erhält ein bezahltes Abonnement',
        ],
        '報告書にまとめ、翌週のチーム会議で共有する予定です nennt die Wissensweitergabe.',
      ],
      [
        'Warum verwendet Mori die Wendung 参加させていただけないでしょうか?',
        [
          'Um den Vorgesetzten nach bereits erfolgter Anmeldung zu informieren',
          'Um im Berufskontext respektvoll einen Vorgesetzten um Erlaubnis zu bitten',
          'Um eine Seminareinladung abzulehnen',
        ],
        'Kausativ + いただけないでしょうか ist die gebräuchliche formelle Wendung für eine höfliche Bitte um Genehmigung.',
      ],
    ],
  ],
  [
    'read-b11-b24-07',
    'Rückblick auf die Proben im Schulclub',
    'Eine Studentin erinnert sich an die strengen Proben im Blasorchester ihrer Oberschule.',
    [
      'In der Oberschule war ich im Blasorchester-Club. Die Proben in den Sommerferien waren wirklich hart.',
      'Vor Wettbewerben mussten wir jeden Tag Runden über den Schulhof laufen und denselben Takt dutzendfach wiederholen.',
      'Damals dachte ich mehr als einmal „Ich will aufhören“, doch weil wir uns im Team gegenseitig Mut machten, hielt ich bis zum Schluss durch.',
      'Rückblickend habe ich genau dank dieser Erfahrung Ausdauer gewonnen und bin von Herzen froh, drangeblieben zu sein.',
    ],
    [
      [
        'Welche harten Übungen mussten die Clubmitglieder vor Wettbewerben durchstehen?',
        [
          'Tägliches Laufen über den Schulhof und dutzendfaches Wiederholen desselben Taktes',
          'Aufsätze über klassische Komponisten zu schreiben',
          'Im Winter im Schnee draußen zu proben',
        ],
        '校庭を走らされたり、同じ小節を何十回も吹かされたりしました nennt beide Übungen.',
      ],
      [
        'Was half der Person weiterzumachen, obwohl sie aufhören wollte?',
        [
          'Das Versprechen einer Sommerreise ins Ausland',
          'Die gegenseitige Ermutigung unter den Clubkameraden',
          'Der Wechsel zu einem anderen Instrument',
        ],
        '仲間と励まし合って最後まで続けました betont den Rückhalt im Team.',
      ],
      [
        'Wie beurteilt die Person diese Zeit heute?',
        [
          'Dankbar, weil sie dadurch Durchhaltevermögen gewonnen hat',
          'Als völlige Zeitverschwendung in der Oberschulzeit',
          'Als etwas, das sie längst vergessen hat',
        ],
        'あの経験のおかげで粘り強さが身につき、続けてよかった drückt positive Rückschau aus.',
      ],
    ],
  ],
  [
    'read-b11-b24-08',
    'Unerwartete Wartezeit beim Zahnarzt',
    'Zwei Freunde unterhalten sich im Café, nachdem einer etwas verspätet vom Zahnarzt eintrifft.',
    [
      'Tut mir leid, ich bin spät dran! Obwohl ich beim Zahnarzt einen Termin hatte, musste ich volle vierzig Minuten warten.',
      'Das war ja anstrengend. Vielleicht kam ein Notfallpatient dazwischen?',
      'Scheint so. Obendrein hat mir der Zahnarzt noch ganz genau gezeigt, wie ich richtig putzen muss – das war mir ein bisschen peinlich.',
      'Aber wenn kein Karies gefunden wurde, ist das doch beruhigend. Gut, dass du früh zur Vorsorge gegangen bist.',
    ],
    [
      [
        'Warum kam Nao zu spät zum Treffen mit Makoto?',
        [
          'Der Zug hatte Verspätung',
          'Nao musste trotz Termins vierzig Minuten beim Zahnarzt warten',
          'Nao hatte die Verabredung vergessen',
        ],
        '歯医者で予約していたのに、四十分も待たされたんだ nennt den Grund der Verspätung.',
      ],
      [
        'Was war Nao beim Zahnarzttermin ein wenig unangenehm?',
        [
          'Die Versichertenkarte vergessen zu haben',
          'Dass der Zahnarzt die Putztechnik gründlich korrigierte',
          'Im Wartezimmer eingeschlafen zu sein',
        ],
        '先生に、歯磨きのしかたを丁寧に直されて、ちょっと恥ずかしかったよ erklärt die leichte Verlegenheit.',
      ],
      [
        'Was lässt sich über das Ergebnis der Untersuchung schließen?',
        [
          'Nao brauchte eine sofortige Operation',
          'Es wurde kein Karies festgestellt',
          'Nao musste fünf Folgetermine vereinbaren',
        ],
        'Makotos beruhigender Satz 虫歯が見つからなかったなら安心だね bestätigt einen kariesfreien Befund.',
      ],
    ],
  ],
  [
    'read-b11-b24-09',
    'Vor der Schließung der Buchhandlung im Viertel',
    'Eine wehmütige Geschichte über den letzten Besuch in einer beliebten kleinen Familienbuchhandlung.',
    [
      'Ich erfuhr, dass die kleine Buchhandlung am Bahnhof, die ich seit der Grundschule besucht hatte, Ende dieses Monats schließt.',
      'Weil ich mich beim Inhaber unbedingt bedanken wollte, bevor der Laden für immer zumacht, schaute ich am Samstag vorbei.',
      'In den Regalen steckten noch handgeschriebene Empfehlungskarten, und während ich eine nach der anderen las, kehrten alte Erinnerungen zurück.',
      'Als ich zum Abschied einen Essayband kaufte, lächelte der Buchhändler sanft und sagte: „Mögest du auch künftig vielen guten Büchern begegnen.“',
    ],
    [
      [
        'Warum besuchte die erzählende Person die Buchhandlung am Samstag?',
        [
          'Um reduzierte Schreibwaren zu kaufen',
          'Um sich vor der Schließung am Monatsende beim Inhaber zu bedanken',
          'Um sich auf einen Nebenjob zu bewerben',
        ],
        '店が閉まってしまう前に、ぜひ店主のおじさんにお礼を言いたくて nennt den Anlass des Besuchs.',
      ],
      [
        'Wodurch wurden Kindheitserinnerungen im Laden geweckt?',
        [
          'Durch alte Fotos hinter der Theke',
          'Durch das Lesen der handgeschriebenen Empfehlungskarten in den Regalen',
          'Durch ein Wiedersehen mit einer Grundschullehrerin',
        ],
        '手書きの紹介カード…一枚読んでいるうちに昔の記憶がよみがえりました nennt den Auslöser.',
      ],
      [
        'Welchen Abschiedswunsch gab der Buchhändler mit auf den Weg?',
        [
          'Dass die Person auch künftig guten Büchern begegnen möge',
          'Dass sie eines Tages selbst eine Buchhandlung eröffnen solle',
          'Dass sie nächste Woche wiederkommen möge',
        ],
        '「これからもいい本に出会ってね」 gibt seinen warmherzigen Wunsch wieder.',
      ],
    ],
  ],
  [
    'read-b11-b24-10',
    'Sollte jede Stadt eigene Radspuren anlegen?',
    'Ein Leserbrief an eine Lokalzeitung zum Thema Verkehrssicherheit auf städtischen Straßen.',
    [
      'Je mehr Menschen aus Gesundheits- und Umweltgründen das Fahrrad nutzen, desto wichtiger werden Maßnahmen zur Verkehrssicherheit.',
      'Fahren Fahrräder auf dem Gehweg, gefährdet das Fußgänger, während auf engen Fahrbahnen die Gefahr von Zusammenstößen mit Autos besteht.',
      'Wenn eigene Radspuren eingerichtet werden, können sich selbst Kinder und ältere Menschen sicher fortbewegen.',
      'Auch wenn sich nicht alle Straßen auf einmal umgestalten lassen, sollten wir meines Erachtens vorrangig auf Schulwegen und im Bahnhofsumfeld beginnen.',
    ],
    [
      [
        'Welches doppelte Sicherheitsproblem benennt der Leserbrief auf heutigen Straßen?',
        [
          'Fahrräder sind zu teuer und Parkplätze rar',
          'Radfahren auf Gehwegen gefährdet Fußgänger, auf engen Fahrbahnen drohen Kollisionen mit Autos',
          'Ampeln bleiben zu lange rot',
        ],
        '歩道を自転車が走ると歩行者が危ない und 車道が狭い場所では自動車との接触も心配 benennen beide Risiken.',
      ],
      [
        'Wo schlägt der Verfasser vor, mit dem Ausbau von Radspuren zu beginnen?',
        [
          'Auf Überlandautobahnen zwischen Präfekturen',
          'Zuerst auf Schulwegen und im Umfeld von Bahnhöfen',
          'Ausschließlich in großen öffentlichen Parks',
        ],
        '通学路や駅前から優先的に進めていく nennt die vorrangigen Bereiche.',
      ],
      [
        'Wie erkennt der Text praktische Grenzen an?',
        [
          'Indem er einräumt, dass sich nicht alle Straßen gleichzeitig umbauen lassen',
          'Indem er ein vollständiges Autoverbot in der Innenstadt fordert',
          'Indem er eine Sondersteuer für Radfahrer vorschlägt',
        ],
        'すべての道を一度に変えるのは難しくても erkennt die Machbarkeitsgrenze an und plädiert für schrittweises Handeln.',
      ],
    ],
  ],
  [
    'read-b11-b24-11',
    'Dankesbrief an eine Gastfamilie',
    'Ein Dankesbrief nach der Rückkehr von einem dreiwöchigen Gastaufenthalt in Sapporo.',
    [
      'Liebe Frau Yamamoto, lieber Herr Yamamoto in Sapporo, wie geht es Ihnen? Vielen herzlichen Dank für Ihre wunderbare Gastfreundschaft während der drei Wochen im letzten Monat.',
      'Dass Sie fast jeden Abend regionale Gerichte aus Hokkaidō gekocht haben und wir so viel am Esstisch sprechen konnten, ist meine schönste Erinnerung.',
      'Selbst wenn mein Japanisch nicht reibungslos gelang, haben Sie mir stets lächelnd bis zum Ende zugehört – dank dessen habe ich Selbstvertrauen beim Sprechen gewonnen.',
      'Das nächste Mal möchte ich Sie beide sehr gern zur Zeit des Schneefestivals im Winter wieder besuchen. Bitte achten Sie gut auf Ihre Gesundheit.',
    ],
    [
      [
        'Was nennt die schreibende Person als schönste Erinnerung an den Aufenthalt?',
        [
          'Jeden Morgen Skifahren zu gehen',
          'Regionale Hausmannskost aus Hokkaidō und die vielen Gespräche am Esstisch',
          'Allein in der Innenstadt von Sapporo einzukaufen',
        ],
        '北海道の郷土料理を作ってくださり、食卓でたくさんお話しできたことが一番の思い出です hält dies klar fest.',
      ],
      [
        'Wie stärkten die Gastgeber das sprachliche Selbstvertrauen?',
        [
          'Durch tägliche Grammatiktests',
          'Indem sie auch bei Verständigungsschwierigkeiten geduldig und lächelnd zuhörten',
          'Indem sie ausschließlich Englisch sprachen',
        ],
        'いつも笑顔で最後まで聞いていただいたおかげで、話す自信がつきました erklärt den Vertrauenszuwachs.',
      ],
      [
        'Wann hofft die Person wiederzukommen?',
        ['Zur Kirschblüte im Frühling', 'Zum winterlichen Schneefestival', 'Zum Sommerfeuerwerk'],
        '次は冬の雪まつりの季節に nennt das Schneefestival im Winter.',
      ],
    ],
  ],
  [
    'read-b11-b24-12',
    'Mitschriften nach einer verpassten Vorlesung ausleihen',
    'Zwei Kommilitonen sprechen in der Uni-Lounge, nachdem einer wegen einer Erkältung fehlte.',
    [
      'Ich habe gestern wegen einer Erkältung die Wirtschaftsvorlesung verpasst. Wenn es dir nichts ausmacht, könntest du mir deine Mitschriften zeigen?',
      'Klar, sehr gern. Ich habe sogar die Diagramme sauber abgezeichnet, du kannst dir alles ruhig kopieren.',
      'Das rettet mich, danke! Hat der Professor etwas zu dem Bericht nächste Woche gesagt?',
      'Die Abgabefrist wurde angeblich von Mittwoch auf Freitag verlängert. Wenn du wieder fit bist, schaffst du ihn ganz in Ruhe.',
    ],
    [
      [
        'Warum bat Aoi um Daikis Vorlesungsnotizen?',
        [
          'Aoi hat verschlafen und den Zug verpasst',
          'Aoi fehlte wegen einer Erkältung in der Wirtschaftsvorlesung',
          'Aoi hat das Heft in der Bibliothek verloren',
        ],
        '昨日は風邪で経済学の講義を休んじゃったんだ nennt die Erkältung als Grund.',
      ],
      [
        'Welche Neuigkeit teilte Daiki zur Hausarbeit der nächsten Woche mit?',
        [
          'Der Bericht wurde gestrichen',
          'Die Abgabefrist wurde von Mittwoch auf Freitag verschoben',
          'Der geforderte Umfang wurde verdoppelt',
        ],
        '締め切りが水曜日から金曜日に延びたって gibt die verlängerte Frist weiter.',
      ],
      [
        'Wie beruhigt Daiki Aoi?',
        [
          'Indem er anbietet, den Bericht für Aoi zu schreiben',
          'Indem er betont, dass Aoi sich erst erholen kann und trotzdem rechtzeitig fertig wird',
          'Indem er rät, die Vorlesung abzubrechen',
        ],
        '体調が戻ってから落ち着いて書けば間に合うよ ermutigt Aoi, zuerst gesund zu werden.',
      ],
    ],
  ],
  [
    'read-b11-b24-13',
    'Eine ruhige Leseecke zu Hause gestalten',
    'Ein Wohn- und Alltagsartikel mit einfachen Tipps für eine beständige Lesegewohnheit.',
    [
      'Um sich anzugewöhnen, jeden Tag zumindest kurz zu lesen, richten sich immer mehr Menschen eine eigene Leseecke im Zimmer ein.',
      'Wichtig ist eine Steh- oder Tischlampe, die die Buchseiten sanft ausleuchtet, damit die Augen nicht ermüden.',
      'Hilfreich ist es außerdem, das Smartphone-Ladegerät auf einen anderen Tisch zu verlegen, damit man nicht unbewusst zum Handy greift.',
      'Selbst ohne großes Arbeitszimmer genügt es, Stuhl und Licht stimmig anzuordnen, um eine Umgebung zu schaffen, in der man ganz von selbst zum Buch greift.',
    ],
    [
      [
        'Warum empfiehlt der Artikel, das Handyladegerät auf einen anderen Tisch zu legen?',
        [
          'Um nachts Strom zu sparen',
          'Damit man beim Lesen nicht unwillkürlich aufs Smartphone schaut',
          'Weil Ladegeräte Leselampen stören',
        ],
        'ついスマートフォンを見てしまわないように nennt den verhaltenspsychologischen Grund.',
      ],
      [
        'Welcher Beleuchtungstipp schont die Augen?',
        [
          'Ausschließlich helle Deckenleuchtstoffröhren verwenden',
          'Eine Lampe aufstellen, die das Buch in den Händen sanft beleuchtet',
          'Nur an einem nach Norden gerichteten Fenster lesen',
        ],
        '目が疲れないように、手元を優しく照らすスタンドライトを置く beschreibt die passende Lichtquelle.',
      ],
      [
        'Was ist die Kernaussage des Schlussabsatzes?',
        [
          'Man braucht ein eigenes Arbeitszimmer, um regelmäßig zu lesen',
          'Schon einfache Anpassungen bei Sitzplatz und Licht fördern die Lust am Lesen',
          'Neue Bücherregale garantieren automatisch eine Lesegewohnheit',
        ],
        '広い書斎がなくても、椅子と灯りを整えるだけで fasst die alltagstaugliche Botschaft zusammen.',
      ],
    ],
  ],
  [
    'read-b11-b24-14',
    'Andrang vor der Kirschblütenwoche einschätzen',
    'Ein städtisches Tourismus-Bulletin hilft Besuchern in Kyōto, ruhigere Besuchszeiten zu wählen.',
    [
      'Da die Kirschblüte dieses Wochenende ihren Höhepunkt erreicht, dürfte es an beliebten Orten in der Stadt ab etwa 10:00 Uhr sehr voll werden.',
      'Insbesondere Buslinien geraten leicht in Staus und können unmöglich nach Fahrplan verkehren; wir empfehlen daher die U-Bahn.',
      'In den frühen Morgenstunden um 7:00 Uhr ist der Andrang noch gering, sodass man in Ruhe fotografieren kann.',
      'Auf der offiziellen Website wird die Auslastung alle dreißig Minuten aktualisiert – prüfen Sie sie bitte vor Ihrem Aufbruch.',
    ],
    [
      [
        'Warum rät das Bulletin zur U-Bahn statt zum Bus?',
        [
          'Busse fahren am Wochenende nicht',
          'Busse bleiben im Stau stecken und können den Fahrplan nicht einhalten',
          'Die U-Bahn ist zur Kirschblütenzeit kostenlos',
        ],
        'バス路線は渋滞で遅れやすく、時刻表どおりに進むはずがありません begründet die U-Bahn-Empfehlung.',
      ],
      [
        'Welche Tageszeit wird für ruhiges Fotografieren empfohlen?',
        ['Gegen 7:00 Uhr morgens', 'Gegen 11:00 Uhr vormittags', 'Gegen 14:00 Uhr nachmittags'],
        '早朝の七時台であれば、まだ人出が少なく nennt die Stunde ab 7:00 Uhr.',
      ],
      [
        'Wie oft aktualisiert die offizielle Website die Auslastungsdaten?',
        ['Einmal täglich', 'Alle dreißig Minuten', 'Alle zwei Stunden'],
        '三十分ごとに混雑状況を更新しています gibt den 30-Minuten-Takt an.',
      ],
    ],
  ],
  [
    'read-b11-b24-15',
    'Warum das Paket noch nicht angekommen ist',
    'Ein Paar prüft, weshalb eine erwartete Online-Bestellung noch nicht eingetroffen ist.',
    [
      'Nanu, die bestellten Kaffeebohnen sollten doch heute Vormittag ankommen, aber sie sind immer noch nicht da.',
      'Stimmt. Vielleicht liegen sie im Paketfach am Eingang. Hast du schon nachgeschaut?',
      'Gerade eben, aber es war leer. Ach, warte mal – in der Bestellbestätigung steht als Lieferdatum morgen!',
      'Ach so, nur ein Missverständnis! Zum Glück ist das Paket nicht verloren gegangen.',
    ],
    [
      [
        'Wo vermutete Miho das Paket zuerst?',
        [
          'Vor der Tür eines Nachbarn',
          'Im Paketfach am Hauseingang',
          'Noch bei der Kaffeerösterei',
        ],
        '玄関の宅配ボックスに入っているかもしれないよ schlägt vor, das Paketfach zu prüfen.',
      ],
      [
        'Warum war das Paket noch nicht zugestellt worden?',
        [
          'Der Zusteller hatte sich verfahren',
          'Der geplante Liefertermin war tatsächlich erst der nächste Tag',
          'Die Bestellung war automatisch storniert worden',
        ],
        '注文確認メールを見たら、配達日が明日になってる klärt das Rätsel auf.',
      ],
      [
        'Wie reagiert Miho, als sie den Grund erfährt?',
        [
          'Erleichtert, dass das Paket nicht verloren gegangen ist',
          'Verärgert, weil Yuta die E-Mail spät gelesen hat',
          'Entschlossen, sich beim Shop zu beschweren',
        ],
        '紛失じゃなくて本当によかったよ zeigt klare Erleichterung.',
      ],
    ],
  ],
  [
    'read-b11-b24-16',
    'Lokalnachrichten: Bürger-Obstgarten öffnet wieder',
    'Eine kurze Lokalzeitungsmeldung auf Basis von Angaben der Stadtverwaltung und Beteiligten.',
    [
      'Nach Mitteilung der Stadt wird der wegen Sanierungsarbeiten geschlossene Bürger-Obstgarten am 10. kommenden Monats wiedereröffnet.',
      'Es wurde ein neuer, auch für Rollstühle gut befahrbarer Spazierweg angelegt, und im Herbst soll man zudem Birnen und Äpfel selbst ernten können.',
      'Ein Sprecher der Betreibergemeinschaft erklärte: „Wir möchten einen Ort schaffen, an dem alle Generationen die Natur erleben können.“',
      'Für den Eröffnungstag ist außerdem ein Direktverkauf örtlicher Landwirte geplant, weshalb mit zahlreichen Besuchern gerechnet wird.',
    ],
    [
      [
        'Warum war der städtische Obstgarten geschlossen gewesen?',
        [
          'Wegen Sturmschäden an den Bäumen',
          'Wegen Sanierungsarbeiten',
          'Wegen Personalmangels',
        ],
        '改修工事のため休園していた nennt die Sanierungsarbeiten als Grund.',
      ],
      [
        'Welche Verbesserung der Barrierefreiheit wurde umgesetzt?',
        [
          'Ein kostenloser Pendelzug',
          'Ein auch mit dem Rollstuhl gut befahrbarer Spazierweg',
          'Eine Tiefgarage',
        ],
        '新しく車椅子でも通りやすい遊歩道が整備され nennt den barrierefreien Weg.',
      ],
      [
        'Welche besondere Aktion ist für den Eröffnungstag vorgesehen?',
        [
          'Ein Direktverkaufsmarkt örtlicher Landwirte',
          'Ein abendliches Feuerwerk',
          'Ein Konzert lokaler Schulbands',
        ],
        '地元農家による直売市も予定されており kündigt den Bauernmarkt an.',
      ],
    ],
  ],
  [
    'read-b11-b24-17',
    'Terminänderung an das Projektteam weitergeben',
    'Ein Teammitglied teilt nach einem Kundentelefonat eine Terminänderung im Firmenchat mit.',
    [
      'Liebe Kolleginnen und Kollegen, soeben hat Frau Suzuki von unserem Kunden angerufen, daher gebe ich die Info weiter.',
      'Laut Frau Suzuki überschneidet sich die Besprechung am kommenden Dienstag mit deren Vorstandssitzung, weshalb sie den Termin gern auf Donnerstag um 14:00 Uhr verlegen möchte.',
      'Die Abgabefrist für die Unterlagen verlängert sich ebenfalls um einen Tag, sodass Mittwochabend völlig ausreicht.',
      'Falls jemand am Donnerstag nicht teilnehmen kann, geben Sie mir bitte heute bis 17:00 Uhr Bescheid.',
    ],
    [
      [
        'Warum bat die Kundenseite um eine Verschiebung des Dienstags-Termins?',
        [
          'Die Präsentationsfolien waren unvollständig',
          'Der Termin überschnitt sich mit der dortigen Vorstandssitzung',
          'Frau Suzuki ist auf Dienstreise',
        ],
        '先方の役員会議と重なったため benennt die Terminüberschneidung.',
      ],
      [
        'Bis wann müssen die Unterlagen nun eingereicht werden?',
        ['Dienstagmorgen', 'Mittwochabend', 'Donnerstagnachmittag'],
        '水曜日の夕方までで大丈夫だそうです nennt den neuen Abgabetermin am Mittwochabend.',
      ],
      [
        'Was sollen Teammitglieder tun, falls sie am Donnerstag verhindert sind?',
        [
          'Frau Suzuki direkt anrufen',
          'Die absendende Person heute bis 17:00 Uhr informieren',
          'Nach der Sitzung eine Zusammenfassung schicken',
        ],
        '今日の五時までに私までお知らせください setzt die interne Rückmeldefrist.',
      ],
    ],
  ],
  [
    'read-b11-b24-18',
    'Ein neues Café, das drinnen gemütlich wirkt',
    'Ein Spaziergangstagebuch, das Sinneseindrücke (〜そうだ, 〜ようだ, 〜らしい) gegenüberstellt.',
    [
      'Bei einem Spaziergang am Fluss entlang entdeckte ich ein neues Café mit einer markanten Holztür.',
      'Als ich durch das Fenster hineinschaute, sah ich warmes Licht und Bücherregale – es sah sehr behaglich aus.',
      'Beim Eintreten lag ein süßer Duft wie von frisch gebackenem Gebäck in der Luft, und im hinteren Bereich schien jemand still in ein Buch vertieft zu sein.',
      'Wie Nachbarn erzählen, soll der Inhaber früher in Kyōto das Kaffeerösten erlernt haben. Am nächsten freien Tag möchte ich wieder vorbeischauen.',
    ],
    [
      [
        'Was vermittelte den visuellen Eindruck, das Café sehe gemütlich aus?',
        [
          'Eine lange Warteschlange vor der Tür',
          'Warmes Licht und Bücherregale, die durch das Fenster zu sehen waren',
          'Eine laute Jazzband im Innenraum',
        ],
        '暖かい照明と本棚が見えて、とても居心地がよさそうでした verknüpft den direkten Blick mit 〜そうでした.',
      ],
      [
        'Was erfuhr die schreibende Person von Nachbarn über den Café-Inhaber?',
        [
          'Er habe früher in Kyōto das Kaffeerösten gelernt',
          'Er habe früher in Ōsaka eine Buchhandlung geführt',
          'Er wolle nächsten Monat schließen',
        ],
        'ここの店主は以前京都で焙煎を学んでいたらしいです nutzt 〜らしい für gehörte Informationen.',
      ],
      [
        'Warum verwendet der dritte Absatz 〜ようでした statt 〜そうでした?',
        [
          'Um einen Eindruck wiederzugeben, der aus der gesamten Sinnesatmosphäre im Raum erschlossen wird',
          'Um eine direkte Wettervorhersage nach Augenmaß zu treffen',
          'Um einen Zeitungsartikel zu zitieren',
        ],
        '〜ようだ beschreibt eine sinnlich erschlossene Wahrnehmung (Duft und ruhige Atmosphäre im Raum).',
      ],
    ],
  ],
  [
    'read-b11-b24-19',
    'Warum ich mich im fünften Berufsjahr für einen Wechsel entschied',
    'Der reflektierte Blogbeitrag einer berufstätigen Person über ihren Branchenwechsel.',
    [
      'Seit meinem Studienabschluss arbeitete ich fünf Jahre in der Verwaltung, doch in diesem Frühjahr habe ich beschlossen, in ein Bildungsunternehmen zu wechseln.',
      'Nicht, dass ich an meinem früheren Arbeitsplatz unzufrieden gewesen wäre – aber als ich die Einarbeitung neuer Mitarbeitender leitete, entdeckte ich, wie erfüllend es ist, das Lernen anderer zu unterstützen.',
      'Zwar war auch meine Unsicherheit groß, doch ich lernte ein halbes Jahr lang für eine Qualifikation und machte es mir zur festen Regel, täglich eine Stunde Fachliteratur zu lesen.',
      'Im neuen Umfeld gibt es vieles zu lernen, aber da es ein selbst gewählter Weg ist, möchte ich Schritt für Schritt vorangehen.',
    ],
    [
      [
        'Was weckte das Interesse an der Bildungsbranche?',
        [
          'Ein schwerer Konflikt mit einem früheren Vorgesetzten',
          'Die Leitung der Einarbeitung neuer Kräfte und die Freude daran, das Lernen anderer zu fördern',
          'Eine Versetzung in eine andere Filiale',
        ],
        '新人研修を担当したとき、人の学びを支える面白さに気づいたのです benennt den Wendepunkt.',
      ],
      [
        'Wie bereitete sich die Person in den sechs Monaten vor dem Wechsel vor?',
        [
          'Mit einer sechsmonatigen Weltreise',
          'Durch das Lernen für eine Qualifikation und täglich eine Stunde Fachlektüre',
          'Durch zwei Vollzeitjobs gleichzeitig',
        ],
        '半年かけて資格の勉強を続け、毎日一時間は専門書を読むことにしていました beschreibt die Vorbereitung.',
      ],
      [
        'Warum steht im Text 転職することにしました statt 転職することになりました?',
        [
          'Weil der Berufswechsel die eigene aktive Entscheidung der Person war',
          'Weil das Unternehmen den Wechsel angeordnet hat',
          'Weil der Wechsel noch gar nicht entschieden ist',
        ],
        '〜ことにする bezeichnet einen bewussten eigenen Entschluss, unterstrichen durch 自分で選んだ道なので.',
      ],
    ],
  ],
  [
    'read-b11-b24-20',
    'Nebenjob und Studium im Gleichgewicht halten',
    'Eine Studienberatungskolumne mit ausgewogenen Empfehlungen für Erstsemester.',
    [
      'Mit dem Beginn des Studiums nehmen viele Studierende einen Nebenjob an, um gesellschaftliche Erfahrungen zu sammeln.',
      'Ein Nebenjob an sich ist keineswegs schlecht, doch wer zu viele Schichten übernimmt, beschneidet seine Vorbereitungszeit für Lehrveranstaltungen und seinen Schlaf.',
      'Um beides ohne Überforderung zu vereinbaren, ist es wichtig, vorab eine wöchentliche Obergrenze an Arbeitsstunden festzulegen.',
      'Indem man etwa vor Prüfungsphasen die Schichten reduziert, sollte man seinen Alltag bewusst an den eigenen Prioritäten ausrichten.',
    ],
    [
      [
        'Welche Haltung vertritt die Studienberatung gegenüber studentischen Nebenjobs?',
        [
          'Studierende sollten während des Studiums niemals nebenbei arbeiten',
          'Nebenjobs sind in Ordnung, solange die Schichten Studium und Schlaf nicht verdrängen',
          'Erfahrung im Nebenjob ist wichtiger als der Besuch von Vorlesungen',
        ],
        'アルバイト自体が悪いわけではありませんが warnt gezielt vor einem Übermaß an Schichten.',
      ],
      [
        'Welche praktische Vorgehensweise empfiehlt die Beratung?',
        [
          'Eine wöchentliche Stundenobergrenze festzulegen und vor Prüfungen kürzerzutreten',
          'Ausschließlich Nachtschichten zu übernehmen',
          'Jedes Semester den Nebenjob zu wechseln',
        ],
        '週に働く時間の上限をあらかじめ決めておく und 試験期間前にはシフトを減らすようにする nennen beide Schritte.',
      ],
      [
        'Was passiert, wenn Studierende zu viele Schichten annehmen?',
        [
          'Ihr Stundenlohn sinkt',
          'Vorbereitungszeit für den Unterricht und Schlaf kommen zu kurz',
          'Sie verlieren automatisch die Zulassung zum Abschluss',
        ],
        '授業の予習や睡眠時間が削られてしまいます benennt die direkte Folge.',
      ],
    ],
  ],
];

export function registerReadingsGermanOverlayB1Part1(): void {
  registerReadingDeBand(B11_READINGS_DE);
}
