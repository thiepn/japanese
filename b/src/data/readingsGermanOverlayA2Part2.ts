import {
  registerReadingDeBand,
  type CompactReadingDeTuple,
} from './readingsGermanOverlayHelper';

/**
 * Bunshō 3.1.1 — German Reading Academy Overlay: A2.2 (25 passages, 100 blocks, 50 questions, 25 writing tasks)
 */
const A22_READINGS_DE: CompactReadingDeTuple[] = [
  [
    'read-a22-01',
    'Herbstspaziergang in Kanazawa',
    'Ein Reisetagebuch über einen Besuch im Kenrokuen-Garten in der Präfektur Ishikawa.',
    [
      'Letzte Woche war ich im Kenrokuen-Garten in Kanazawa, den mir ein Freund empfohlen hatte.',
      'Als ich durch den Garten ging, spiegelten sich die rot gefärbten Ahornbäume im Teich – es war wunderschön.',
      'In einem Teehaus habe ich zum ersten Mal traditionelle japanische Süßigkeiten mit Blattgold probiert.',
      'Wenn ich das nächste Mal nach Kanazawa fahre, möchte ich die Stadt auch einmal im Schnee erleben.',
    ],
    [
      [
        'Wie hat die schreibende Person vom Kenrokuen-Garten erfahren?',
        ['Aus einem Reiseführer', 'Ein Freund hat ihn empfohlen', 'Aus einer Fernsehserie'],
        'Der Relativsatz 友達がおすすめしてくれた兼六園 verrät, dass ein Freund ihn empfohlen hat.',
      ],
      [
        'Zu welcher Jahreszeit möchte die Person Kanazawa als Nächstes besuchen?',
        ['Zur Kirschblüte im Frühling', 'Zur Sommerfestzeit', 'Im verschneiten Winter'],
        'Der letzte Satz lautet 雪の季節にも訪れてみたい („Ich möchte auch in der Schneezeit einmal vorbeischauen“).',
      ],
    ],
  ],
  [
    'read-a22-02',
    'Einem Freund beim Umzug helfen',
    'Daiki bedankt sich bei Yuna dafür, dass sie vor dem Umzug beim Kistenpacken geholfen hat.',
    [
      'Vielen Dank, dass du heute trotz deines vollen Terminkalenders zum Helfen gekommen bist.',
      'Gern geschehen. Die schweren Kartons habe ich schon einmal in die Nähe des Eingangs gebracht.',
      'Das ist eine riesige Hilfe! Allein wäre ich wohl bis spät in die Nacht nicht fertig geworden.',
      'Sobald deine neue Wohnung eingerichtet ist, lade mich unbedingt auf eine Tasse Tee ein!',
    ],
    [
      [
        'Wohin hat Yuna die schweren Kartons im Voraus gestellt?',
        ['In die Küche', 'In die Nähe des Eingangs (玄関の近く)', 'Auf den Balkon'],
        'Yuna sagt: 重い箱は玄関の近くに運んでおきました („Ich habe die schweren Kartons schon in die Nähe des Eingangs gestellt“).',
      ],
      [
        'Worum bittet Yuna Daiki, sobald die neue Wohnung aufgeräumt ist?',
        ['Sie auf eine Tasse Tee einzuladen', 'Ihr ein Buch auszuleihen', 'Die Kartons zurückzugeben'],
        'Sie sagt: 新しい部屋が片付いたら、ぜひお茶に呼んでくださいね.',
      ],
    ],
  ],
  [
    'read-a22-03',
    'Der Brauch saisonaler Geschenke',
    'Eine kurze Kulturkolumne über japanische Mitbringsel (Omiyage) und Geschenksitten.',
    [
      'In Japan gibt es den Brauch, auf Reisen Mitbringsel für die Kollegen am Arbeitsplatz und die Familie zu kaufen.',
      'Damit sie sich im Büro leicht verteilen lassen, wählt man häufig einzeln verpackte Süßigkeiten.',
      'Wenn man nicht weiß, ob der Empfänger Süßes mag, liegt man mit Tee oder Reiscrackern auf der sicheren Seite.',
      'Selbst ein kleines Geschenk bietet einen schönen Anlass, Dankbarkeit auszudrücken.',
    ],
    [
      [
        'Warum sind einzeln verpackte Süßigkeiten als Mitbringsel fürs Büro beliebt?',
        [
          'Weil sie sich leicht verteilen lassen (配りやすい)',
          'Weil sie immer am billigsten sind',
          'Weil sie nie ablaufen',
        ],
        'Im Text steht 職場で配りやすいように („damit sie sich am Arbeitsplatz leicht verteilen lassen“).',
      ],
      [
        'Was wird empfohlen, wenn man nicht weiß, ob jemand Süßigkeiten mag?',
        ['Kuchen und Schokolade', 'Tee oder Reiscracker (お茶やせんべい)', 'Frisches Obst'],
        'Der dritte Satz empfiehlt お茶やせんべいが安心です.',
      ],
    ],
  ],
  [
    'read-a22-ex01',
    'Zugverspätung per Nachricht melden',
    'Eine höfliche Chatnachricht an das Team wegen einer Verspätung auf dem morgendlichen Arbeitsweg.',
    [
      'Guten Morgen. Der Zug, in dem ich heute Morgen sitze, ist leider wegen einer Sicherheitsüberprüfung stehen geblieben.',
      'Es heißt, er habe noch etwa 15 Minuten Verspätung, daher schaffe ich es vielleicht nicht ganz pünktlich zur Besprechung.',
      'Die Unterlagen habe ich bereits per E-Mail verschickt, Sie können also gern schon ohne mich anfangen.',
      'Sobald ich am Bahnhof ankomme, mache ich mich sofort eilig auf den Weg. Entschuldigen Sie bitte die Umstände.',
    ],
    [
      [
        'Warum verspätet sich die absendende Person?',
        ['Sie hat verschlafen', 'Ihr Zug hielt wegen einer Sicherheitsüberprüfung an', 'Sie hat ihren Laptop vergessen'],
        '乗っている電車が安全確認のため止まってしまったんです nennt die Sicherheitsüberprüfung als Grund.',
      ],
      [
        'Was hat die Person bereits für die Besprechung vorbereitet?',
        ['Einen neuen Raum gebucht', 'Die Unterlagen per E-Mail gesendet', 'Den Kunden angerufen'],
        '資料はもうメールで送ってありますので informiert darüber, dass die Unterlagen schon verschickt wurden.',
      ],
    ],
  ],
  [
    'read-a22-ex02',
    'Meine Lernroutine auf dem Arbeitsweg',
    'Eine berufstätige Person berichtet, wie sie auf dem täglichen Weg zur Arbeit Japanisch lernt.',
    [
      'Da ich bei der Arbeit sehr eingespannt bin und keine Zeit für den Schreibtisch habe, nutze ich meinen Arbeitsweg zum Lernen.',
      'Während ich zum Bahnhof gehe, achte ich darauf, einen japanischen Podcast zu hören.',
      'Während der Zugfahrt wiederhole ich genau zehn Beispielsätze vom Vortag.',
      'Indem ich jeden Tag auch nur kurze Zeit dranbleibe, hat sich mein Gehör ganz von selbst daran gewöhnt.',
    ],
    [
      [
        'Was macht die Person auf dem Fußweg zum Bahnhof?',
        ['Sie liest einen Roman', 'Sie hört einen japanischen Podcast', 'Sie schreibt E-Mails'],
        '駅まで歩きながら、日本語のポッドキャストを聞くようにしています.',
      ],
      [
        'Wie viele Sätze wiederholt sie im Zug?',
        ['Fünf', 'Zehn', 'Fünfzig'],
        '昨日の例文を十個だけ復習します nennt zehn Sätze.',
      ],
    ],
  ],
  [
    'read-a22-ex03',
    'Geburtstagsgeschenke – wer wem was schenkte',
    'Ein Tagebucheintrag zum Üben der sprecherbezogenen Verben des Gebens und Empfangens.',
    [
      'Gestern war mein Geburtstag. Meine Freundin Yui hat mir einen selbst gebackenen Kuchen geschenkt.',
      'Von meinem älteren Bruder bekam ich einen Füllfederhalter, den ich mir schon lange gewünscht hatte. Er schreibt sich wunderbar leicht.',
      'Abends feierte die ganze Familie, und meine Mutter bereitete mir mein Lieblingsgericht Chirashizushi zu.',
      'Nächsten Monat hat Yui Geburtstag, deshalb möchte ich ihr einen hübschen Becher schenken.',
    ],
    [
      [
        'Was erhielt die schreibende Person von ihrem älteren Bruder?',
        ['Einen selbst gebackenen Kuchen', 'Einen Füllfederhalter', 'Einen hübschen Becher'],
        '兄からは、ずっと欲しかった万年筆をもらいました.',
      ],
      [
        'Warum steht im letzten Satz あげる statt くれる?',
        ['Weil der Sprecher nach außen an Yui schenkt', 'Weil Yui älter ist', 'Weil es Vergangenheit ist'],
        'Wenn der Sprecher jemand anderem etwas gibt, verlangt das Japanische あげる.',
      ],
    ],
  ],
  [
    'read-a22-ex04',
    'Das kleine Antiquariat in einer Seitenstraße',
    'Ein Spaziergangstipp für die Nachbarschaft mit vorangestellten Relativsätzen.',
    [
      'In einer alten Gasse in Kyōto liegt ein kleines Antiquariat namens „Gekkōdō“.',
      'Es ist ein Laden, den ein älterer Herr, der Bücher über alles liebt, ganz allein führt.',
      'In dem Fotoband, den ich letzte Woche dort gekauft habe, waren Straßenbilder der Stadt von vor fünfzig Jahren zu sehen.',
      'Es ist ein Ort, den ich jedem, der ein wenig Ruhe sucht, unbedingt ans Herz legen möchte.',
    ],
    [
      [
        'Was war in dem gekauften Fotoband abgebildet?',
        ['Moderne Wolkenkratzer', 'Straßenansichten von vor 50 Jahren', 'Tiere aus den Bergen'],
        '五十年前の町の風景が写っていました nennt Stadtansichten von vor fünfzig Jahren.',
      ],
      [
        'Wer führt das Antiquariat Gekkōdō?',
        ['Ein buchbegeisterter älterer Herr allein', 'Eine Gruppe Studierender', 'Eine große Buchhandelskette'],
        '本が大好きなおじいさんが一人で開いているお店です.',
      ],
    ],
  ],
  [
    'read-a22-ex05',
    'Prüfen, ob das Museum geöffnet hat',
    'Zwei Reisende prüfen vor ihrem Ausflug die Feiertagsöffnungszeiten eines Museums.',
    [
      'Heute ist ja Feiertag – weißt du, ob das Museum für Moderne Kunst geöffnet ist?',
      'Ich habe vorhin auf der Website nachgesehen. Dort stand, dass es heute offen und morgen geschlossen ist.',
      'Zum Glück! Weißt du auch, wie viel der Eintritt kostet und ob man reservieren muss?',
      'Es kostet 1.000 Yen, und ich glaube, es geht auch ohne Reservierung. Lass uns gleich losgehen.',
    ],
    [
      [
        'Wann ist das Museum geschlossen?',
        ['Heute', 'Morgen', 'Jeden Freitag'],
        '今日は開いていて、明日が休みだと書いてありました.',
      ],
      [
        'Wie hoch ist der Eintrittspreis?',
        ['500 Yen', '1.000 Yen', 'Kostenlos'],
        '千円で gibt einen Eintrittspreis von 1.000 Yen an.',
      ],
    ],
  ],
  [
    'read-a22-ex06',
    'Rechtzeitig auf die Taifunsaison vorbereiten',
    'Eine Katastrophenschutz-Checkliste eines Bezirksamts für Anwohner.',
    [
      'Wenn sich ein Taifun nähert, sollten Sie benötigte Vorräte rechtzeitig einkaufen, bevor der Wind stärker wird.',
      'Da ein Stromausfall problematisch wäre, laden Sie Ihr Smartphone im Voraus vollständig auf.',
      'Blumentöpfe und Wäschestangen auf dem Balkon könnten vom Wind weggeweht werden. Stellen Sie sie bitte ins Innere.',
      'Wenn Sie zudem im Alltag schon auf einer Karte nachsehen, wo sich die Notunterkünfte befinden, können Sie beruhigter sein.',
    ],
    [
      [
        'Warum sollen Gegenstände vom Balkon hereingeholt werden?',
        ['Sie könnten gestohlen werden', 'Sie könnten im Wind wegfliegen', 'Sie nehmen das Sonnenlicht weg'],
        '風で飛んでしまうかもしれません warnt davor, dass sie vom Wind fortgerissen werden könnten.',
      ],
      [
        'Welche Nuance verleiht 〜ておく den Formen 充電しておく und 買っておく?',
        ['Bedauern', 'Bewusste Vorbereitung im Voraus', 'Hörensagen'],
        'Vておく drückt aus, dass eine Handlung vorausschauend für einen späteren Bedarf erledigt wird.',
      ],
    ],
  ],
  [
    'read-a22-ex07',
    'Beratung zum Handytarif im Geschäft',
    'Ein praktischer Erfahrungsbericht über den Vergleich zweier Mobilfunktarife mit 〜やすい / 〜にくい / 〜すぎる.',
    [
      'Da mein aktueller Mobilfunktarif zu teuer ist, habe ich beschlossen, zu einem günstigeren Tarif zu wechseln.',
      'Die Schrift in der Broschüre war klein und schwer lesbar, deshalb fragte ich direkt eine Mitarbeiterin.',
      'Ihre Erklärung war sehr leicht verständlich, und der Wechsel war in etwa zehn Minuten erledigt.',
      'Wenn ich zu viele Videos schaue, könnte mir das Datenvolumen ausgehen, deshalb will ich zu Hause WLAN nutzen.',
    ],
    [
      [
        'Warum wandte sich die Person direkt an das Personal?',
        ['Die Schrift in der Broschüre war klein und schwer zu lesen', 'Die Website war nicht erreichbar', 'Sie wollte ein kostenloses Handy'],
        '説明書の文字が小さくて読みにくかったので.',
      ],
      [
        'Wie möchte die Person verhindern, dass das Datenvolumen aufgebraucht wird?',
        ['Das Handy gar nicht mehr benutzen', 'Zu Hause WLAN nutzen', 'Zwei Handys kaufen'],
        '家ではWi-Fiを使うつもりです.',
      ],
    ],
  ],
  [
    'read-a22-b24-01',
    'Warum unser Café seine Öffnungszeiten geändert hat',
    'Ein höflicher Aushang an der Glastür eines kleinen Cafés in der Nachbarschaft.',
    [
      'Vielen Dank, dass Sie unser Café stets besuchen.',
      'Da ab dem 1. des kommenden Monats mehr Morgengäste kommen, haben wir beschlossen, unsere Öffnungszeit von 8:00 auf 7:30 Uhr vorzuverlegen.',
      'Stattdessen bleibt das Café jeden Mittwoch zum Rösten der Bohnen und für Vorbereitungen geschlossen.',
      'Schauen Sie gern auch vor Arbeitsbeginn vorbei und genießen Sie frisch aufgebrühten Kaffee.',
    ],
    [
      [
        'Warum öffnet das Café nächsten Monat früher?',
        [
          'Weil die Zahl der Morgengäste gestiegen ist',
          'Weil das Personal lieber früh aufsteht',
          'Weil der Bahnhof in die Nähe verlegt wurde',
        ],
        '朝のお客さまが増えたので nennt die gestiegene Zahl an Morgengästen als Grund.',
      ],
      [
        'Was gilt mittwochs nach dem neuen Plan?',
        [
          'Kaffee kostet die Hälfte',
          'Das Café ist wegen Röstung und Vorbereitung geschlossen',
          'Es bleibt bis Mitternacht geöffnet',
        ],
        '毎週水曜日は豆の焙煎と準備のため、お休みになります kündigt den Ruhetag am Mittwoch an.',
      ],
    ],
  ],
  [
    'read-a22-b24-02',
    'Podcasts hören beim Kochen',
    'Ein Lerntagebucheintrag darüber, wie sich Hörtraining in volle Abende einbauen lässt.',
    [
      'Da ich nach der Arbeit müde bin, fiel es mir schwer, mich noch an den Schreibtisch zu setzen und dauerhaft zu lernen.',
      'Deshalb habe ich es mir seit letztem Monat zur Gewohnheit gemacht, beim Kochen des Abendessens japanische Podcasts zu hören.',
      'Selbst beim Gemüseschneiden oder Abwaschen komme ich so täglich auf rund zwanzig Minuten natürliches Japanisch.',
      'Während ich einfach weiterhörte, ohne mir Sorgen zu machen, nicht alles zu verstehen, gewöhnte sich mein Gehör allmählich daran.',
    ],
    [
      [
        'Warum wechselte die Person vom Lernen am Schreibtisch zu Podcasts?',
        [
          'Sie hatte ihr Lehrbuch verloren',
          'Sie war nach der Arbeit zu müde, um regelmäßig am Schreibtisch zu lernen',
          'Ihr Zimmer hat keinen Schreibtisch',
        ],
        '仕事から帰ると疲れているので、机に座って勉強するのはなかなか続きませんでした nennt die Müdigkeit nach Feierabend.',
      ],
      [
        'Welches Ergebnis bemerkte die Person durch diese Gewohnheit?',
        [
          'Sie kocht jetzt viel schneller',
          'Ihr Gehör hat sich allmählich besser an das Japanische gewöhnt',
          'Sie versteht nun hundert Prozent jeder Sendung',
        ],
        '耳が少しずつ慣れてきました beschreibt die schrittweise Gewöhnung des Gehörs.',
      ],
    ],
  ],
  [
    'read-a22-b24-03',
    'Vor und nach unserer Klassenfahrt',
    'Der Rückblick eines Schülers auf eine Klassenfahrt nach Hiroshima.',
    [
      'Vor der Abreise nach Hiroshima recherchierte die ganze Klasse gemeinsam Geschichte und Karten.',
      'Nach unserer Ankunft vor Ort besichtigten wir zuerst die Gedenkstätte und setzten danach mit der Fähre nach Miyajima über.',
      'Zwischen dem Lesen in Büchern und dem Sehen mit eigenen Augen lag ein gewaltiger Unterschied im Erleben.',
      'Nachdem ich wieder zu Hause war, ordnete ich meine Fotos und erzählte meiner Familie ausführlich davon.',
    ],
    [
      [
        'Was unternahm die Klasse vor der Abreise nach Hiroshima?',
        [
          'Sie kaufte online Fährtickets',
          'Sie recherchierte gemeinsam Geschichte und Karten',
          'Sie interviewte Anwohner',
        ],
        '出発する前に、クラスみんなで歴史や地図を調べました schildert die gemeinsame Vorbereitung.',
      ],
      [
        'Was beeindruckte die Person am Besuch vor Ort am meisten?',
        [
          'Mit eigenen Augen hinzusehen fühlte sich völlig anders an als darüber zu lesen',
          'Die Fährfahrt war kürzer als gedacht',
          'Das Wetter war ungewöhnlich warm',
        ],
        '本で読むのと実際に自分の目で見るのとでは、感じ方が全く違いました kontrastiert Lektüre und eigenes Erleben.',
      ],
    ],
  ],
  [
    'read-a22-b24-04',
    'Einen Koffer an den Nachbarn ausleihen',
    'Zwei Nachbarn unterhalten sich im Hausflur nach einer Geschäftsreise.',
    [
      'Herr Tanaka, vielen Dank, dass Sie mir letzte Woche Ihren großen Koffer geliehen haben.',
      'Gern geschehen, es freut mich, dass er hilfreich war. Wie lief Ihre Geschäftsreise?',
      'Dank Ihrer Hilfe ist alles gut verlaufen. Hier sind Mentaiko-Reiscracker als Mitbringsel aus Fukuoka – bitte schön.',
      'Oh, Sie haben extra etwas für uns mitgebracht! Heute Abend genießen wir sie mit der ganzen Familie.',
    ],
    [
      [
        'Wofür bedankt sich Sato bei Tanaka?',
        [
          'Für das Gießen der Pflanzen',
          'Für das Ausleihen eines großen Koffers für eine Geschäftsreise',
          'Für eine Fahrt zum Flughafen',
        ],
        '先週は大きいスーツケースを貸してくれて、ありがとうございました drückt den Dank für den Koffer aus.',
      ],
      [
        'Welches Mitbringsel brachte Sato aus Fukuoka mit?',
        ['Grünen Tee', 'Mentaiko-Reiscracker', 'Ramen-Nudeln'],
        'これは福岡のお土産の明太子せんべいです benennt das Mitbringsel.',
      ],
    ],
  ],
  [
    'read-a22-b24-05',
    'Tipps zur Vorbeugung gegen Hitzschlag im Sommer',
    'Eine saisonale Gesundheitskolumne in einem städtischen Mitteilungsblatt.',
    [
      'Sobald der Juli beginnt, steigen nicht nur die Temperaturen, sondern auch die Luftfeuchtigkeit – man muss daher auf Hitzschlag achten.',
      'Statt erst zu trinken, wenn man Durst verspürt, sollte man regelmäßig in kleinen Schlucken Wasser oder Tee trinken.',
      'Während der heißesten Tagesstunden sollte man sich im Freien besser nicht zu anstrengendem Sport zwingen.',
      'Da es auch in Innenräumen heiß werden kann, nutzen Sie bitte ohne Zurückhaltung die Klimaanlage und bleiben Sie kühl.',
    ],
    [
      [
        'Wie empfiehlt der Artikel im Sommer zu trinken?',
        [
          'Erst bei starkem Durst eine große Flasche leeren',
          'Regelmäßig in kleinen Schlucken Wasser oder Tee trinken, bevor Durst aufkommt',
          'In Innenräumen kein Wasser trinken',
        ],
        'のどが渇いてから飲むのではなく、少しずつこまめに水やお茶を飲んだほうがいいです gibt genau diesen Rat.',
      ],
      [
        'Was empfiehlt der Hinweis für Innenräume?',
        [
          'Drinnen bleibt es auch ohne Klimaanlage immer kühl genug',
          'Die Klimaanlage ohne Scheu benutzen, weil es auch drinnen heiß werden kann',
          'Alle Fenster ohne Kühlung fest verschlossen halten',
        ],
        '家の中でも暑くなることがあるので、遠慮せずにエアコンを使って涼しく過ごしてください rät zur Kühlung.',
      ],
    ],
  ],
  [
    'read-a22-b24-06',
    'Mein neuer Mentor am Arbeitsplatz',
    'Der Tagebucheintrag eines neuen Mitarbeiters in der ersten Arbeitswoche über einen hilfsbereiten Kollegen.',
    [
      'Seit dieser Woche gehöre ich zur Vertriebsabteilung, und ein erfahrener Kollege namens Takahashi ist mein Betreuer.',
      'Takahashi trägt eine Brille und erklärt mir alles stets mit ruhiger Stimme.',
      'Anfangs wirkte er beschäftigt, sodass ich mich kaum traute zu fragen, doch er sagte: „Frag mich bitte sofort, wenn etwas unklar ist.“',
      'Ich möchte eines Tages ebenfalls so wie Takahashi eine Ansprechperson sein, an die sich jüngere Kollegen vertrauensvoll wenden können.',
    ],
    [
      [
        'Warum zögerte der Schreiber anfangs, Takahashi Fragen zu stellen?',
        [
          'Weil Takahashi beschäftigt wirkte',
          'Weil Takahashi in einem anderen Gebäude arbeitete',
          'Weil Takahashi zu schnell sprach',
        ],
        '最初は忙しそうに見えて質問しにくかった beschreibt die anfängliche Hemmung.',
      ],
      [
        'Was für ein Kollege möchte der Schreiber eines Tages werden?',
        [
          'Der schnellste Verkäufer des Unternehmens',
          'Jemand, den jüngere Kollegen unbesorgt um Rat fragen können',
          'Innerhalb eines Jahres Abteilungsleiter',
        ],
        '後輩が安心して相談できる人になりたいです nennt sein Ziel.',
      ],
    ],
  ],
  [
    'read-a22-b24-07',
    'Ein handgefertigter Keramikbecher aus Mashiko',
    'Ein kurzer persönlicher Essay über eine geschätzte Töpferarbeit von einem Kunsthandwerksmarkt.',
    [
      'Das ist ein Becher, den ich letzten Herbst auf dem Töpfermarkt in Mashiko in der Präfektur Tochigi gekauft habe.',
      'In der Hand hat er ein angenehmes Gewicht, und sein warmer Farbton gefällt mir außerordentlich gut.',
      'Der junge Handwerker, der diesen Becher getöpfert hat, sagte lächelnd: „Ich wünsche mir, dass er jeden Tag benutzt wird.“',
      'Jedes Mal, wenn ich morgens Kaffee aus diesem Becher trinke, erinnere ich mich an die klaren Herbstlandschaften von Mashiko.',
    ],
    [
      [
        'Wo hat die schreibende Person den Becher gekauft?',
        [
          'In einem Kaufhaus in Tōkyō',
          'Auf einem Töpfermarkt in Mashiko (Präfektur Tochigi)',
          'In einem Online-Kunsthandwerksshop',
        ],
        '栃木県の益子で開かれた陶器市で買った nennt den Töpfermarkt in Mashiko.',
      ],
      [
        'Was wünschte sich der Kunsthandwerker für seinen Becher?',
        [
          'Dass er sicher in einer Vitrine aufbewahrt wird',
          'Dass er jeden Tag benutzt wird',
          'Dass er als Hochzeitsgeschenk weitergegeben wird',
        ],
        '「毎日使ってほしい」と笑いながら話していました drückt den Wunsch nach täglichem Gebrauch aus.',
      ],
    ],
  ],
  [
    'read-a22-b24-08',
    'E-Mail: Details zur Freiwilligenaktion am Samstag bestätigen',
    'Eine Organisatorin informiert Freiwillige per E-Mail über eine Park-Aufräumaktion.',
    [
      'Liebe Freiwillige, ich melde mich wegen der Parkreinigung am kommenden Samstag.',
      'Treffpunkt ist um 9:00 Uhr am Nordplatz. Handschuhe und Müllsäcke werden angeblich vom Rathaus bereitgestellt.',
      'Bei leichtem Nieselregen findet die Aktion wie geplant statt; ob sie bei starkem Regen ausfällt, teilen wir bis 7:00 Uhr morgens per E-Mail mit.',
      'Wer noch nicht zurückgemeldet hat, ob eine Teilnahme möglich ist, gebe uns bitte bis Donnerstag Bescheid.',
    ],
    [
      [
        'Welche Ausrüstung stellt das Rathaus den Freiwilligen zur Verfügung?',
        ['Regenmäntel und Stiefel', 'Handschuhe und Müllsäcke', 'Lunchpakete und Getränke'],
        '手袋とごみ袋は市役所が用意してくれるそうです nennt Handschuhe und Müllsäcke.',
      ],
      [
        'Wie erfahren die Teilnehmenden, falls starker Regen zur Absage führt?',
        [
          'Über einen Aushang am Parktor',
          'Durch eine E-Mail bis 7:00 Uhr am selben Morgen',
          'Durch einen Anruf beim Rathaus um 9:00 Uhr',
        ],
        '朝七時までにメールでお知らせします nennt die E-Mail-Benachrichtigung bis 7:00 Uhr.',
      ],
    ],
  ],
  [
    'read-a22-b24-09',
    'Wie sich mein Viertel in fünf Jahren verändert hat',
    'Ein Anwohner blickt in einer Lokalzeitschrift auf den allmählichen Wandel seiner Nachbarschaft zurück.',
    [
      'Wie die Zeit vergeht – es sind schon fünf Jahre, seit ich in diese Stadt gezogen bin.',
      'Vor dem Bahnhof entstanden eine neue Bibliothek und ein Supermarkt, sodass das Einkaufen sehr bequem geworden ist.',
      'Da immer mehr junge Familien hinzugezogen sind, geht es im Park an Wochenenden viel lebhafter zu als früher.',
      'Zugleich sind altvertraute Gemüseläden und kleine Cafés geblieben, sodass sich Neues und Nostalgisches harmonisch verbinden.',
    ],
    [
      [
        'Warum ist der Park an den Wochenenden lebhafter geworden?',
        [
          'Es wurde eine neue Konzertbühne gebaut',
          'Es sind mehr junge Familien in den Ort gezogen',
          'Die Bibliothek veranstaltet täglich Freiluftprogramme',
        ],
        '若い家族が増えてきたので、休日の公園は以前よりずっとにぎやかになりました gibt den Zuzug junger Familien als Grund an.',
      ],
      [
        'Was schätzt die Person an der heutigen Atmosphäre des Viertels?',
        [
          'Alle alten Gebäude wurden durch moderne Hochhäuser ersetzt',
          'Neue Annehmlichkeiten und vertraute alte Läden fügen sich gut zusammen',
          'Es ist die ganze Woche über vollkommen still',
        ],
        '新しさと懐かしさが上手に混ざり合っています fasst diese gelungene Mischung zusammen.',
      ],
    ],
  ],
  [
    'read-a22-b24-10',
    'Wenn man die letzte Seilbahn vom Berg verpasst',
    'Eine Mitarbeiterin der Touristeninformation berät Wanderer vor dem Aufstieg auf den Berg Takao.',
    [
      'Wir möchten zu Fuß zum Gipfel hinaufgehen – wann fährt denn die letzte Seilbahn talwärts?',
      'Heute um 17:15 Uhr. Sollten Sie sie verpassen, müssten Sie etwa vierzig Minuten über den befestigten Weg hinunterlaufen.',
      'Gegen Abend wird es ja rasch dunkel, nicht wahr? Wir wollen gegen 16:30 Uhr wieder an der Station sein.',
      'Damit sind Sie auf der sicheren Seite. Da der Wind etwas kühl ist, empfiehlt es sich trotz Sonnenscheins, eine leichte Jacke mitzunehmen.',
    ],
    [
      [
        'Was müssen Wanderer tun, wenn sie die Seilbahn um 17:15 Uhr verpassen?',
        [
          'Auf einen Nachtbus warten',
          'Etwa vierzig Minuten den befestigten Weg hinuntergehen',
          'An der Gipfelstation übernachten',
        ],
        '舗装された道を四十分ほど歩いて下りることになります nennt den Abstieg zu Fuß.',
      ],
      [
        'Warum empfiehlt die Beraterin trotz des sonnigen Wetters eine leichte Jacke?',
        [
          'Weil sicher Regen kommt',
          'Weil der Wind etwas kühl ist',
          'Weil die Klimaanlage der Seilbahn stark eingestellt ist',
        ],
        '少し風が冷たいので begründet den Tipp für eine leichte Jacke.',
      ],
    ],
  ],
  [
    'read-a22-b24-11',
    'Eine neue App für gebrauchte Bücher ausprobiert',
    'Ein kurzer Erfahrungsbericht über den Kauf und Verkauf gebrauchter Bücher per Smartphone-App.',
    [
      'Weil mein Bücherregal voll war, habe ich eine Gebraucht-Buch-App ausprobiert, die mir ein Freund empfohlen hatte.',
      'Als ich den Barcode eines Buches mit der Kamera scannte, erschienen sofort der Titel und ein Preisvorschlag – da war ich überrascht.',
      'Ich machte drei Fotos und stellte die Bücher ein, und schon am nächsten Tag waren zwei Exemplare verkauft.',
      'Da ich sie ganz einfach im Konbini verschicken konnte, möchte ich ausgelesene Bücher auch künftig an neue Leser weitergeben.',
    ],
    [
      [
        'Was überraschte die schreibende Person an der App?',
        [
          'Durch Scannen des Barcodes erschienen Titel und Preisvorschlag sofort',
          'Ein Kurier holte die Bücher um Mitternacht ab',
          'Jedes Buch verkaufte sich über dem Neupreis',
        ],
        'バーコードをカメラで読み取ると、タイトルと値段の目安がすぐ出てきて驚きました schildert diese Überraschung.',
      ],
      [
        'Wie verschickte die Person die verkauften Bücher?',
        ['Durch persönliche Übergabe', 'Einfach über einen Konbini', 'Über die Poststelle der Universität'],
        'コンビニから簡単に発送できたので nennt den Versand über den Konbini.',
      ],
    ],
  ],
  [
    'read-a22-b24-12',
    'Vorbereitungen vor einem Abendessen mit Freunden',
    'Zwei Mitbewohner machen ihre Wohnung startklar, bevor Freunde zum Eintopfessen kommen.',
    [
      'Alle kommen um sechs, also schneide ich schon mal das Gemüse für den Eintopf klein.',
      'Danke! Dann stelle ich schon die Getränke kalt und wische den Tisch ab.',
      'Ach, Mist! Ich habe völlig vergessen, Tofu zu kaufen.',
      'Kein Problem, ich laufe schnell zum Supermarkt um die Ecke und hole welchen. Probier in der Zwischenzeit schon mal die Brühe.',
    ],
    [
      [
        'Was hat Kota versehentlich vergessen?',
        ['Den Tisch abzuwischen', 'Tofu zu kaufen', 'Die Getränke kaltzustellen'],
        '豆腐を買うのを忘れてしまった drückt das ärgerliche Versehen aus, den Tofu vergessen zu haben.',
      ],
      [
        'Worum bittet Ren Kota, während er zum Supermarkt läuft?',
        ['Die Schüsseln abzuspülen', 'Die Brühe abzuschmecken', 'Die Freunde anzurufen und sie später zu bestellen'],
        'その間にだしを味見してみて bittet Kota, die Brühe zu probieren.',
      ],
    ],
  ],
  [
    'read-a22-b24-13',
    'Ein alter Zettel in einem gebrauchten Buch',
    'Eine ruhige Kurzgeschichte aus dem Antiquariatsviertel Jinbōchō.',
    [
      'An einem regnerischen Samstag kaufte ich in einem Antiquariat in Jinbōchō einen alten Gedichtband.',
      'Als ich ihn in einem Café aufschlug, lagen darin ein Lesezeichen aus gepressten Blumen und ein kleiner Zettel.',
      'In feiner Handschrift stand darauf: „An müden Tagen das Gedicht auf Seite 42 lesen.“',
      'Den früheren Besitzer kenne ich zwar nicht, doch als ich jene Seite las, wurde mir auf wundersame Weise warm ums Herz.',
    ],
    [
      [
        'Was entdeckte die schreibende Person in dem gebrauchten Gedichtband?',
        [
          'Eine Fahrkarte und einen Kassenbon',
          'Ein Lesezeichen aus gepressten Blumen und einen kleinen handgeschriebenen Zettel',
          'Ein Foto von Jinbōchō',
        ],
        '押し花のしおりと小さなメモが挟んでありました nennt beide Fundstücke.',
      ],
      [
        'Welcher Rat stand auf dem Zettel?',
        [
          'Das Buch in den Laden zurückzubringen',
          'An müden Tagen das Gedicht auf Seite 42 zu lesen',
          'Herbstblätter zwischen den Seiten zu pressen',
        ],
        '「疲れた日は、四十二ページの詩を読むこと」 gibt den Wortlaut wieder.',
      ],
    ],
  ],
  [
    'read-a22-b24-14',
    'Einen vergessenen Regenschirm am Bahnhof melden',
    'Ein Pendler spricht am Fundbüro eines großen Bahnhofs mit einem Mitarbeiter.',
    [
      'Entschuldigen Sie, ich habe heute Morgen gegen 8:00 Uhr meinen Schirm im Zug vergessen – wurde er vielleicht abgegeben?',
      'Könnten Sie mir bitte seine Merkmale beschreiben – etwa Farbe oder Griffform?',
      'Es ist ein dunkelblauer Taschenschirm mit Holzgriff. Vielleicht habe ich ihn in der Gepäckablage liegen lassen.',
      'Vielen Dank fürs Warten. Ein ähnlicher Schirm soll an der Endstation abgegeben worden sein; ich prüfe das sofort für Sie.',
    ],
    [
      [
        'Wie beschreibt der Fahrgast seinen verlorenen Schirm?',
        [
          'Ein durchsichtiger Plastikschirm',
          'Ein dunkelblauer Taschenschirm mit Holzgriff',
          'Ein langer roter Schirm mit silbernem Griff',
        ],
        '紺色の折りたたみ傘で、木の持ち手が付いています nennt genau diese Merkmale.',
      ],
      [
        'Wo vermutet der Mitarbeiter einen passenden Schirm?',
        [
          'An der Endstation',
          'In der Polizeiwache draußen',
          'Noch im Wartesaal',
        ],
        '似たものが終点の駅に届いているそうなので verweist auf die Endstation.',
      ],
    ],
  ],
  [
    'read-a22-b24-15',
    'Papiertickets behalten oder komplett digitalisieren?',
    'Ein kurzer Alltagsmeinungstext über Papiertickets und Smartphone-QR-Pässe.',
    [
      'In letzter Zeit haben digitale Smartphone-Tickets selbst bei Konzerten und in Kunstmuseen stark zugenommen.',
      'Sie sind praktisch, weil man sie seltener zu Hause vergisst, doch bei leerem Akku lässt sich der Bildschirm vielleicht nicht mehr vorzeigen.',
      'Außerdem bewahren viele Menschen Papiertickets gern als Andenken in ihrem Notizbuch auf.',
      'Statt sich nur auf eine Möglichkeit festzulegen, halte ich ein System, bei dem die Nutzer selbst wählen können, für die beste Lösung.',
    ],
    [
      [
        'Welchen Nachteil digitaler Tickets nennt der Text?',
        [
          'Sie sind teurer als Papiertickets',
          'Bei leerem Handyakku kann man sie möglicherweise nicht vorzeigen',
          'Man kann sie nicht online kaufen',
        ],
        '充電が切れたら画面を見せられないかもしれません weist auf das Risiko eines leeren Akkus hin.',
      ],
      [
        'Zu welchem Schluss kommt die schreibende Person?',
        [
          'Papiertickets sollten sofort abgeschafft werden',
          'Nutzer sollten zwischen Papier- und Digitaltickets wählen können',
          'Digitale Tickets sollten nur für Züge gelten',
        ],
        '利用者が選べる仕組みが一番いいと思います spricht sich für Wahlfreiheit aus.',
      ],
    ],
  ],
];

export function registerReadingsGermanOverlayA2Part2(): void {
  registerReadingDeBand(A22_READINGS_DE);
}
