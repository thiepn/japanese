import {
  registerReadingDeBand,
  type CompactReadingDeTuple,
} from './readingsGermanOverlayHelper';

/**
 * Bunshō 3.1.1 — German Reading Academy Overlay: B1.2 (30 passages, 140 blocks, 79 questions, 30 writing tasks)
 */
const B12_READINGS_DE: CompactReadingDeTuple[] = [
  [
    'read-b12-01',
    'Geschäfts-E-Mail: Bestätigung des Seminars',
    'Eine typische japanische Geschäfts-E-Mail zur Bestätigung von Veranstaltungsort und Ablauf.',
    [
      'Vielen Dank für Ihre fortwährende wohlwollende Unterstützung. Mein Name ist Nakamura aus der Planungsabteilung.',
      'Was das Seminar am kommenden Mittwoch betrifft, so sind alle Vorbereitungen am Veranstaltungsort bereits vollständig abgeschlossen.',
      'Am Veranstaltungstag ist der Beginn des Empfangs ab 9:30 Uhr vorgesehen.',
      'Sollten Sie noch Fragen haben, wenden Sie sich bitte jederzeit gern an mich.',
    ],
    [
      [
        'Wann beginnt der Empfang am Seminartag?',
        ['Um 9:00 Uhr', 'Um 9:30 Uhr', 'Um 10:00 Uhr'],
        'In der E-Mail steht 当日は午前九時半から受付を開始することになっております.',
      ],
      [
        'Aus welcher Abteilung schreibt Nakamura?',
        ['Aus der Vertriebsabteilung', 'Aus der Planungsabteilung (企画部)', 'Aus der Personalabteilung'],
        'Nakamura stellt sich mit 企画部の中村と申します vor.',
      ],
    ],
  ],
  [
    'read-b12-02',
    'Kleine unabhängige Buchhandlungen',
    'Ein Kulturbeitrag darüber, warum kuratierte Nachbarschaftsbuchhandlungen wieder Zulauf gewinnen.',
    [
      'Auch wenn wir in einer Zeit leben, in der Bücher sofort im Internet bestellt werden können, sind die Buchhandlungen im Viertel keineswegs alle verschwunden.',
      'In den letzten Jahren ziehen unabhängige Buchhandlungen, deren Inhaber jedes Buch einzeln auswählen, wieder zunehmend Aufmerksamkeit auf sich.',
      'Dank zufälliger Entdeckungen, die keine Suchmaschine liefert, reisen nicht wenige Leser sogar von weit her an.',
      'Über den bloßen Buchverkauf hinaus übernehmen sie eine neue Rolle als Orte, an denen Menschen miteinander ins Gespräch kommen.',
    ],
    [
      [
        'Warum reisen manche Leser von weit her zu unabhängigen Buchhandlungen?',
        [
          'Weil dort jedes Buch um die Hälfte reduziert ist',
          'Dank zufälliger Buchbegegnungen, die Online-Suchmaschinen nicht bieten können',
          'Weil kein Online-Versand verfügbar ist',
        ],
        'Der Text hebt 検索では見つからない偶然の出会いがあるおかげで hervor.',
      ],
      [
        'Welche neue Rolle spielen diese Buchhandlungen neben dem Verkauf von Büchern?',
        [
          'Sie fungieren als Treffpunkte für gemeinschaftlichen Austausch',
          'Sie arbeiten als Übernachtungshotels',
          'Sie drucken Schulbücher',
        ],
        'Im Schlussabsatz heißt es: 人と人が語り合う場として新しい役割を担っているのだ.',
      ],
    ],
  ],
  [
    'read-b12-03',
    'Nach dem Projektstart',
    'Eine Mentorin und ein jüngeres Teammitglied blicken auf die Behebung eines Fehlers kurz vor der Veröffentlichung zurück.',
    [
      'Es war wirklich eine Erleichterung, dass die Ursache kurz vor der Veröffentlichung sofort gefunden wurde.',
      'Entschuldigen Sie bitte, dass ich Ihnen durch meine mangelnde Überprüfung Sorgen bereitet habe.',
      'Keineswegs – gerade weil wir die Abläufe sorgfältig überprüft haben, hat sich die Gesamtqualität verbessert.',
      'Vielen Dank. Ich werde diese Erfahrung nutzen und mich auch künftig weiterentwickeln.',
    ],
    [
      [
        'Wie bewertet Mori die Überprüfung vor dem Projektstart?',
        [
          'Als Zeitverschwendung',
          'Die sorgfältige Prüfung hat die Gesamtqualität verbessert',
          'Sie hat den Start um einen Monat verzögert',
        ],
        'Mori ermutigt Aoki: 手順を丁寧に見直したおかげで、全体の品質が上がりましたよ.',
      ],
    ],
  ],
  [
    'read-b12-ex01',
    'Vor der Öffnung des Nachbarschaftscafés',
    'Eine Café-Leiterin prüft morgens die Vorbereitungen und kontrastiert intransitives 〜ている mit transitivem 〜てある.',
    [
      'Als ich um acht Uhr morgens im Laden ankam, standen die Fenster bereits offen und eine frische Brise strömte herein.',
      'Auf den Tischen sind saisonale Blumen hübsch arrangiert, und auch das Tagesmenü steht bereits auf der Tafel geschrieben.',
      'Nur im hinteren Lagerraum war das Licht brennen gelassen worden, weshalb ich es schnell ausschaltete.',
      'Nachdem ich mich vergewissert hatte, dass alle Vorbereitungen abgeschlossen waren, drehte ich das Schild am Eingang auf „Geöffnet“.',
    ],
    [
      [
        'Welcher Gegenstand war versehentlich in einem unerwünschten Zustand belassen worden?',
        ['Die Kreidetafel', 'Das Licht im hinteren Lagerraum', 'Die saisonalen Blumen'],
        '奥の倉庫の電気がつけっぱなしになっていた bedeutet, dass das Licht im Lager angelassen worden war.',
      ],
      [
        'Warum verwendet der Text die Formen 飾ってある und 書いてある?',
        ['Um bewusste Vorbereitung durch das Personal auszudrücken', 'Um versehentliche Beschädigung anzuzeigen', 'Um passives Erleiden auszudrücken'],
        'Transitives Verb + てある betont eine zielgerichtete, vorab getroffene Vorbereitung.',
      ],
    ],
  ],
  [
    'read-b12-ex02',
    'Der halb geschriebene Brief',
    'Eine leise, nachdenkliche Geschichte mit den Aspektverben 〜かける, 〜切る und dem Bedauern 〜ばよかった.',
    [
      'Als ich für meinen Umzug packte, kam aus der Schreibtischschublade ein halb geschriebener Brief von vor drei Jahren zum Vorschein.',
      'Ich hatte ihn beim Universitätsabschluss begonnen, um einem hilfsbereiten Professor zu danken, doch mitten im Schreiben hatte ich aufgehört.',
      'Ich empfand ein leichtes Bedauern und dachte, ich hätte mich damals nicht mit Zeitmangel herausreden, sondern ihn zu Ende schreiben und abschicken sollen.',
      'Es ist zwar spät geworden, aber ich beschloss, neues Briefpapier zu kaufen und ihn diesmal zusammen mit Neuigkeiten über mein Leben wirklich abzuschicken.',
    ],
    [
      [
        'Was fand die erzählende Person in der Schreibtischschublade?',
        ['Ein Abschlusszeugnis', 'Einen halb geschriebenen Dankesbrief von vor drei Jahren', 'Eine Zugfahrkarte'],
        '三年前の書きかけの手紙が出てきた benennt den vor drei Jahren angefangenen Brief.',
      ],
      [
        'Wozu entschließt sich die Person nun?',
        ['Den Brief wegzuwerfen', 'Neues Briefpapier zu kaufen und einen Brief mit aktuellen Neuigkeiten zu schicken', 'Die Sache zu vergessen'],
        '新しい便箋を買って、近況と一緒に今度こそ送ることにした.',
      ],
    ],
  ],
  [
    'read-b12-ex03',
    'Dank der ehrenamtlichen Schulweghelfer im Viertel',
    'Ein Beitrag im Stadtblatt, der 〜おかげで (positives Verdienst) mit 〜せいで (negative Ursache) kontrastiert.',
    [
      'Bis vor einigen Jahren war der morgendliche Schulweg an der Kreuzung vor der Grundschule wegen schlechter Sichtverhältnisse äußerst gefährlich.',
      'Daraufhin begannen Freiwillige aus der Nachbarschaft, jeden Tag abwechselnd an der Kreuzung Aufsicht zu halten.',
      'Dank dieses Einsatzes ist in den vergangenen drei Jahren kein einziger Unfall passiert.',
      'So haben auch die Kinder begonnen, ganz selbstverständlich zu grüßen, wodurch die gesamte Nachbarschaft spürbar herzlicher geworden ist.',
    ],
    [
      [
        'Warum war die Kreuzung vor der Schule früher gefährlich?',
        ['Wegen starken Schneefalls', 'Wegen schlechter Sichtverhältnisse', 'Weil es keinen Gehweg gab'],
        '見通しが悪いせいで benennt die schlechte Sicht als negative Ursache.',
      ],
      [
        'Welches positive Ergebnis hält nun seit drei Jahren an?',
        ['Kein einziger Unfall', 'Schnellerer Straßenverkehr', 'Ein neuer Bahnhof'],
        'この三年間は事故が一件も起きていません.',
      ],
    ],
  ],
  [
    'read-b12-ex04',
    'Bargeldloses Bezahlen: Komfort und Risiken',
    'Ein ausgewogener B1.2-Kommentar, der beide Seiten mit 〜一方で und 〜にもかかわらず abwägt.',
    [
      'Auch in Japan verbreitet sich das bargeldlose Bezahlen per Smartphone und Karte rasant.',
      'Während der Bezahlvorgang reibungsloser wird und man kein Kleingeld mit sich führen muss, besteht zugleich das Problem, dass man unnötige Ausgaben schwerer bemerkt.',
      'Zudem kann es trotz seiner großen Bequemlichkeit bei Stromausfällen oder Netzstörungen plötzlich unbrauchbar werden.',
      'Gerade deshalb ist es klug, im Alltag zwar bargeldlos zu bezahlen, aber stets auch einen kleinen Betrag in bar bereitzuhalten.',
    ],
    [
      [
        'Welche beiden Nachteile bargeldloser Zahlungsmittel werden genannt?',
        ['Langsamere Abwicklung und hohes Gewicht', 'Schwerer bemerkbares Überziehen der Ausgaben und Anfälligkeit bei Ausfällen', 'Keine Quittungen und höhere Steuern'],
        '使いすぎに気づきにくい und 停電や通信障害の際には使えなくなる.',
      ],
      [
        'Welchen praktischen Mittelweg empfiehlt der Text?',
        ['Bargeldloses Zahlen ganz meiden', 'Im Alltag bargeldlos zahlen, aber etwas Bargeld als Reserve mitführen', 'Ausschließlich Münzen verwenden'],
        '普段はキャッシュレスを活用しつつも、少額の現金は備えておくのが賢明だ.',
      ],
    ],
  ],
  [
    'read-b12-ex05',
    'Arbeitswelten im Wandel und Homeoffice-Kultur',
    'Ein Personal-Briefing mit 〜がちだ (unerwünschte Tendenz) und 〜つつある (fortschreitender Wandel).',
    [
      'In den letzten Jahren setzt sich das hybride Arbeitsmodell aus Homeoffice und Büropräsenz zunehmend durch.',
      'Zwar lässt sich zu Hause gut konzentriert arbeiten, doch neigt man leicht zu Bewegungsmangel, und auch der informelle Austausch mit Kollegen nimmt tendenziell ab.',
      'Deshalb gilt in meiner Abteilung die Regel, dass jeden Mittwoch alle ins Büro kommen.',
      'Wir müssen ein Gleichgewicht zwischen Effizienz und persönlichem Austausch wahren und eine tragfähige Arbeitsweise weiterentwickeln.',
    ],
    [
      [
        'Vor welchen beiden Tendenzen beim Arbeiten im Homeoffice wird gewarnt?',
        ['Bewegungsmangel und weniger lockere Gespräche mit Kollegen', 'Längere Pendelwege und laute Büros', 'Zu viele Geschäftsreisen'],
        '運動不足になりがち und 同僚との雑談も減りがちだ.',
      ],
      [
        'Welche Regelung hat die Abteilung eingeführt?',
        ['Überhaupt kein Homeoffice mehr', 'Mittwochs sind alle im Büro anwesend', 'Arbeit ausschließlich an Wochenenden'],
        '毎週水曜日だけ全員が出社することになっている.',
      ],
    ],
  ],
  [
    'read-b12-ex06',
    'E-Mail: Anpassung der Projekt-Berichterstattung',
    'Eine interne Team-E-Mail, die 〜だけ, 〜しか〜ない und 〜ばかり kontrastiert.',
    [
      'Liebe Kolleginnen und Kollegen, vielen Dank für Ihren Einsatz. Ab kommenden Monat ändert sich das Verfahren für unsere wöchentliche Berichterstattung.',
      'Bisher hatten wir für das Meeting nur dreißig Minuten Zeit, weshalb es immer mit bloßen Fortschrittsabfragen endete.',
      'Künftig tragen wir bis zum Vortag lediglich die Kernpunkte in das gemeinsame Dokument ein und nutzen die Besprechungszeit für die Lösung konkreter Hürden.',
      'Sollte etwas unklar sein, melden Sie sich bitte jederzeit bei mir.',
    ],
    [
      [
        'Was war am bisherigen Format des Wochenmeetings problematisch?',
        ['Es dauerte drei Stunden', 'Bei nur 30 Minuten ging es ausschließlich für bloße Statusabfragen drauf', 'Niemand nahm teil'],
        '三十分しかなかったので、進捗の確認ばかりで終わっていました.',
      ],
      [
        'Wann sollen die Teammitglieder künftig das gemeinsame Dokument ausfüllen?',
        ['Bis zum Tag vor der Besprechung', 'Nach Ende der Besprechung', 'Einmal im Jahr'],
        '前日までに要点だけ共有シートに記入し.',
      ],
    ],
  ],
  [
    'read-b12-ex07',
    'Debatte: Sollten Bibliotheken abends länger öffnen?',
    'Zwei Bürger tauschen höflich unterschiedliche Ansichten mit 〜のではないか und 〜わりに aus.',
    [
      'Wäre es nicht besser, die Bibliothek bis 22:00 Uhr geöffnet zu halten, damit Berufstätige auf dem Heimweg vorbeischauen können?',
      'Diesen Wunsch verstehe ich gut. Doch gemessen an den Personal- und Energiekosten könnten spät abends nur wenige Besucher kommen.',
      'Das leuchtet ein. Da es jeden Tag tatsächlich aufwendig wäre – wie wäre es, die Öffnungszeit zunächst versuchsweise nur freitags zu verlängern?',
      'So ließen sich die Kosten im Rahmen halten und zugleich der tatsächliche Bedarf prüfen – das ist ein sehr guter Vorschlag.',
    ],
    [
      [
        'Welches Bedenken äußert Hayashi?',
        ['Bücher könnten beschädigt werden', 'Personal- und Nebenkosten könnten im Verhältnis zur späten Besucherzahl zu hoch sein', 'Es fehlen Parkplätze'],
        '人件費や光熱費がかかるわりに、夜遅くの利用者は少ないかもしれません.',
      ],
      [
        'Auf welchen Kompromiss einigen sich Mori und Hayashi?',
        ['Die Bibliothek freitags zu schließen', 'Die Öffnungszeit zunächst probeweise nur freitags zu verlängern', 'Eintrittsgelder zu erheben'],
        'まずは金曜日だけ試験的に延長してみる.',
      ],
    ],
  ],
  [
    'read-b12-b24-01',
    'Nach dem Taifun in der Hafenstadt',
    'Ein lokales Gemeindeblatt schildert die Morgenstimmung und Aufräumarbeiten nach einem Herbsttaifun.',
    [
      'Der Taifun von gestern Nacht brachte stärkeren Wind als erwartet, und als ich heute Morgen hinausging, lagen entlang der Hafenstraße überall Zweige und Blätter verstreut.',
      'Die Schilder der Einkaufsstraße blieben unversehrt, weil sie vorab abgenommen worden waren, doch ein Stück des alten Parkzauns war umgestürzt.',
      'Gegen sieben Uhr morgens kamen Nachbarn zusammen und räumten gemeinsam das Laub weg, das die Straßenabflüsse verstopft hatte.',
      'Im Lagerhaus des Fischereihafens waren Notstromaggregate und Wasser bereitgestellt, sodass alles rasch in stromlose Gebiete transportiert werden konnte.',
      'Noch vor Mittag riss die Wolkendecke auf, blauer Himmel zeigte sich, und die weißen Rümpfe der im Hafen vertäuten Boote leuchteten hell.',
    ],
    [
      [
        'Warum blieben die Schilder der Einkaufsstraße unbeschädigt?',
        [
          'Sie waren neu aus massivem Eisen gefertigt',
          'Sie waren vor dem Sturm rechtzeitig abgenommen worden',
          'Der Wind erreichte die Einkaufsstraße nicht',
        ],
        '商店街の看板は事前に外してあったため無事でした erklärt den vorsorglichen Schutz.',
      ],
      [
        'Was taten die Anwohner gegen 7:00 Uhr morgens?',
        [
          'Sie reparierten Boote im Fischereihafen',
          'Sie beseitigten Laub, das die Regenabflüsse verstopfte',
          'Sie sperrten den Park für den Rest der Woche',
        ],
        '詰まっていた排水溝の落ち葉を皆で片付けました beschreibt die gemeinsame Aufräumaktion.',
      ],
      [
        'Was lag im Lagerhaus des Fischereihafens bereit?',
        [
          'Frische Fischkisten für den Abendmarkt',
          'Ersatz-Holzzäune für den Park',
          'Notstromaggregate und Wasser für Gebiete mit Stromausfall',
        ],
        '非常用の発電機や水が備えてあり、停電した地域へもすぐ運べる準備が整っていました.',
      ],
    ],
  ],
  [
    'read-b12-b24-02',
    'Bühnenkontrolle vor der Premiere',
    'Eine Inspizientin und ein Beleuchtungsassistent gehen in einem kleinen Bürgertheater die letzten Vorbereitungen durch.',
    [
      'Bis zum Einlass sind es nur noch dreißig Minuten. Hängen die Hinweisschilder für die Sitzplätze bereits?',
      'Ja, sie sind am Eingang und in den Gängen angebracht. Allerdings flackert eine Hilfsleuchte in der rechten Bühnengasse, daher wechsle ich noch rasch die Glühbirne aus.',
      'Das ist eine große Hilfe. Den Requisitentisch habe ich dem Regiebuch entsprechend schon in die Bühnenmitte gerückt – könnten Sie auch die Ausrichtung der Stühle prüfen?',
      'Gern. Außerdem sind die Programmhefte für den Empfang bereits abgezählt in Kisten verstaut und sofort griffbereit.',
      'Vielen Dank. Lassen Sie uns zum Schluss noch einmal testen, ob die Saalbeleuchtung beim Blackout-Stichwort zuverlässig ausgeht.',
    ],
    [
      [
        'Welches Problem bemerkte Takahashi in der rechten Bühnengasse?',
        [
          'Die Sitzplatz-Hinweisschilder fehlten',
          'Eine Hilfsleuchte flackerte an und aus',
          'Der Requisitentisch war beschädigt',
        ],
        '右袖の補助灯が一つついたり消えたりしているので、電球を交換しておきます.',
      ],
      [
        'Was wurde für den Empfangstisch bereits vorbereitet?',
        [
          'Zusätzliche Klappstühle',
          'Abgezählte Programmhefte in Kisten, bereit zum Auslegen',
          'Getränkegutscheine für die Pause',
        ],
        '受付に置くプログラムも部数を数えて箱に入れてあるので、すぐ出せる状態です.',
      ],
      [
        'Welchen letzten Test schlägt Morita vor dem Einlass vor?',
        [
          'Die Mikrofonlautstärke vom Rang aus zu testen',
          'Zu prüfen, ob das Saallicht beim Blackout-Signal sicher ausgeht',
          'Den Eingangsmonolog noch einmal zu proben',
        ],
        '暗転のときに客席の明かりが確実に落ちるか、最後にもう一度だけ試しましょう.',
      ],
    ],
  ],
  [
    'read-b12-b24-03',
    'Die alte Berghütte winterfest machen',
    'Das Tagebuch eines Hüttenwarts beim Schließen einer hochgelegenen Wanderhütte Ende Oktober.',
    [
      'Ende Oktober ist gekommen – die Zeit, den Betrieb der Berghütte zu beenden und sie für den Winter herzurichten.',
      'Da die Wasserleitungen bis zum Frühjahr entleert bleiben und nicht genutzt werden, habe ich alle Hähne sorgfältig zugedreht, damit nichts einfriert und platzt.',
      'Die hölzernen Fensterläden am Eingang sind von außen fest verriegelt, damit sie bei Sturm nicht aufschlagen; lediglich der Notunterkunftsraum bleibt unverschlossen.',
      'Auf dem Regal im Schutzraum liegen Decken, Taschenlampen und ein Meldebuch bereit, damit in Not geratene Winterbergsteiger Zuflucht finden können.',
      'Zum Abschluss blickte ich noch einmal zu den Schneefängen am Dach hinauf und stieg dann ab – in der Hoffnung, die Hütte im kommenden Mai unversehrt wiederzusehen.',
    ],
    [
      [
        'Warum entleerte der Hüttenwart die Wasserleitungen und schloss die Ventile?',
        [
          'Um Wasser für das Dorf im Tal zu sparen',
          'Um zu verhindern, dass die Rohre im Winter einfrieren und platzen',
          'Weil im November neue Leitungen verlegt werden',
        ],
        '凍結して破裂しないよう栓を丁寧に締めておきました nennt den Frostschutz.',
      ],
      [
        'Welcher Teil der Hütte bleibt über den Winter absichtlich unverschlossen?',
        [
          'Die hölzernen Hauptläden am Eingang',
          'Der Vorratsraum',
          'Der Notunterkunftsraum für Bergsteiger in Gefahr',
        ],
        '非常避難室の鍵だけは開けたままにしています benennt den Schutzraum.',
      ],
      [
        'Wann erwartet der Hüttenwart das Wiedersehen mit der Hütte?',
        ['Im kommenden Mai', 'Mitte Januar', 'Im nächsten Oktober'],
        '来年の五月にまた無事な姿で再会できることを願っています.',
      ],
    ],
  ],
  [
    'read-b12-b24-04',
    'Dringende Korrektur im Ausstellungskatalog',
    'Nachricht eines Museumskurators an die Druckerei nach dem Fund eines Datumsfehlers kurz vor dem Binden.',
    [
      'Sehr geehrter Herr Nakamura aus der Druckabteilung, vielen Dank für Ihre stets zuverlässige Zusammenarbeit. Hier schreibt Saeki, Kurator am Städtischen Kunstmuseum.',
      'In dem Ausstellungskatalog, dessen Schlusskorrektur wir soeben abgeschlossen haben, wurde leider festgestellt, dass wir in der Zeittafel auf Seite 34 einen Fehler übersehen haben.',
      'Das Jahr der ersten Einzelausstellung des Künstlers wurde als „1966“ statt „1968“ gesetzt; ich bitte aufrichtig um Entschuldigung für meine unzureichende Prüfung.',
      'Sollte der Auflagendruck bereits angelaufen sein, beabsichtigen wir, dem Katalog ein Korrekturblatt beizulegen.',
      'Alle übrigen Seiten habe ich soeben noch einmal lückenlos durchgesehen. Könnten Sie mir bitte den aktuellen Produktionsstand sowie einen Kostenvoranschlag mitteilen?',
    ],
    [
      [
        'Welchen Fehler entdeckte der Kurator auf Seite 34?',
        [
          'Die Öffnungszeiten des Museums waren falsch gedruckt',
          'Das Jahr der ersten Einzelausstellung des Künstlers stand als 1966 statt 1968',
          'Ein Werkfoto war auf dem Kopf abgedruckt',
        ],
        '作家の初個展の開催年が「一九六八年」ではなく「一九六六年」になっており benennt den genauen Jahresfehler.',
      ],
      [
        'Wie will das Museum vorgehen, falls der Druck bereits begonnen hat?',
        [
          'Die Ausstellung um einen Monat verschieben',
          'Ein Errata-Blatt in den Katalog einlegen',
          'Den Katalog vollständig streichen',
        ],
        '正誤表を挟み込む形で対応する予定です nennt den Notfallplan.',
      ],
      [
        'Was hat Saeki vor dem Absenden dieser E-Mail bereits vollständig erledigt?',
        [
          'Alle übrigen Seiten gründlich noch einmal geprüft',
          'Die Korrekturblätter im Museum selbst gedruckt',
          'Die Familie des Künstlers benachrichtigt',
        ],
        '他のページは今すべて見直し切りました bestätigt die abgeschlossene Gegenprüfung.',
      ],
    ],
  ],
  [
    'read-b12-b24-05',
    'Vollendung einer zehnjährigen Holzschnittserie',
    'Ein persönlicher Rückblick einer Holzschnittkünstlerin nach dem Druck des letzten Blattes ihrer zwölfteiligen Brückenserie.',
    [
      'Nach zehn Jahren habe ich nun endlich das allerletzte Blatt meiner Holzschnittserie vollendet, die zwölf Brücken im Wandel der vier Jahreszeiten zeigt.',
      'Unterwegs verletzte ich mir das Handgelenk, konnte ein halbes Jahr lang kein Schnitzmesser halten und hätte die Arbeit zeitweise beinahe aufgegeben.',
      'Doch beim erneuten Durchsehen der Skizzen, die ich am Flussufer gesammelt hatte, fasste ich den festen Entschluss, zumindest alle zwölf geplanten Druckstöcke bis zum Ende zu schnitzen.',
      'In dem Augenblick, als ich das feuchte Washi-Papier des letzten Werks behutsam vom Druckstock hob, stiegen neben tiefer Erfüllung auch ein wenig Wehmut in mir auf.',
      'Es fühlt sich an, als sei eine lange Reise zu Ende gegangen – und doch schwebt mir schon beim Nachschleifen meiner Messer die nächste Landschaft vor Augen.',
    ],
    [
      [
        'Warum hätte die Künstlerin das zehnjährige Projekt unterwegs beinahe abgebrochen?',
        [
          'Die örtlichen Flussbrücken wurden abgerissen',
          'Sie verletzte sich am Handgelenk und konnte rund ein halbes Jahr kein Schnitzmesser führen',
          'Ihr ging das handgeschöpfte Washi-Papier aus',
        ],
        '途中で手首を痛めて半年ほど彫刻刀を握れない時期もあり、一時期は諦めてしまいそうになった.',
      ],
      [
        'Was motivierte sie, alle zwölf Drucke zu Ende zu führen?',
        [
          'Das erneute Durchblättern der am Flussufer entstandenen Skizzen',
          'Eine hohe Vorauszahlung einer Galerie',
          'Ein Versprechen an einen Museumskurator',
        ],
        '川辺に通って描きためた下絵を見返すうちに、決めた十二枚だけは最後まで彫り抜こうと心を決めた.',
      ],
      [
        'Was empfindet sie, während sie nach der Vollendung ihre Werkzeuge schärft?',
        [
          'Den Wunsch, sich endgültig vom Holzschnitt zurückzuziehen',
          'Enttäuschung über die Qualität des letzten Blattes',
          'Wehmut und Erfüllung zugleich – und schon das nächste Motiv im Sinn',
        ],
        'Sie schildert 達成感と少しの寂しさ ebenso wie 次に彫りたい風景がもう頭に浮かんでいる.',
      ],
    ],
  ],
  [
    'read-b12-b24-06',
    'Spuren des Neuanfangs in einer Traditionsbäckerei',
    'Eine Lokalmagazin-Kolumne beobachtet, warum vor einer stillen Bäckerei in einer Seitenstraße plötzlich lange Morgenschlangen entstehen.',
    [
      'Vor einer alteingesessenen Bäckerei in einer Seitengasse, etwa zehn Gehminuten vom Bahnhof entfernt, bilden sich seit letztem Monat frühmorgens lange Schlangen.',
      'Wie Nachbarn erzählen, soll das Enkelkind des Inhabers, das jahrelang in einem Stadthotel gelernt hatte, zurückgekehrt sein und den Laden übernommen haben.',
      'Wenn man vorbeigeht, strömt ein kräftigerer Duft nach geröstetem Weizen heraus als früher – offenbar wurde die Teigführung verändert.',
      'Die altvertrauten Anpan sind geblieben, doch besonders die herzhaften Brote mit saisonalem Gemüse von örtlichen Landwirten scheinen großen Anklang zu finden.',
      'Da es immer öfter vorkommt, dass schon um zehn Uhr morgens alles ausverkauft ist, will ich an meinem nächsten freien Tag früh aufstehen und vorbeischauen.',
    ],
    [
      [
        'Wer hat laut Erzählungen aus der Nachbarschaft die Bäckerei übernommen?',
        [
          'Eine Franchise-Kette aus Tōkyō',
          'Das Enkelkind des Inhabers nach jahrelanger Ausbildung in einem Stadthotel',
          'Ein örtlicher Gemüsebauernhof',
        ],
        '長年都会のホテルで修行していた店主の孫が戻って店を継いだらしいです stützt sich auf Gehörtes.',
      ],
      [
        'Welcher Sinneseindruck ließ die Verfasserin bzw. den Verfasser auf eine neue Teiggärung schließen?',
        [
          'Ein kräftigerer Weizenduft, der aus dem Laden weht',
          'Eine neue Leuchtreklame über der Tür',
          'Dass die Brötchen merklich kleiner geworden sind',
        ],
        '以前より香ばしい小麦の匂いが広がっており、生地の発酵方法を変えたようです.',
      ],
      [
        'Warum will die Person am nächsten freien Tag früh aufstehen?',
        [
          'Weil die Bäckerei nächste Woche dauerhaft schließt',
          'Weil das Sortiment immer häufiger schon um 10:00 Uhr ausverkauft ist',
          'Weil es nur vor 7:00 Uhr Rabatte gibt',
        ],
        '午前十時には売り切れる日も増えているようなので begründet den frühen Besuch.',
      ],
    ],
  ],
  [
    'read-b12-b24-07',
    'Die Kirschblüte aus alten Wetteraufzeichnungen lesen',
    'Ein populärwissenschaftlicher Beitrag darüber, wie Stadtwärme und Winterkälte den Blühbeginn der Kirschbäume prägen.',
    [
      'Vergleicht man Wetteraufzeichnungen der letzten fünfzig Jahre, scheint sich der Blühbeginn der Kirschbäume in Japan landesweit nach vorn zu verschieben.',
      'Allgemein nimmt man gern an, dass die Blüten sofort aufgehen, sobald der Vorfrühling warm wird – tatsächlich ist jedoch auch die winterliche Kälte unverzichtbar.',
      'Die Blütenknospen treten im Herbst in eine Ruhephase ein und erwachen erst, nachdem sie eine bestimmte Zeitspanne niedriger Temperaturen erlebt haben.',
      'Deshalb gibt es in südlichen Städten mit extrem milden Wintern zweifellos auch Jahre, in denen die Blüte geradezu verzögert einsetzt.',
      'Liest man alte Tagebücher und Beobachtungsprotokolle aufmerksam, treten die Auswirkungen des Klimawandels auf unser vertrautes Jahreszeitengefühl noch klarer zutage.',
    ],
    [
      [
        'Welches verbreitete Missverständnis über Kirschblüten korrigiert der Artikel?',
        [
          'Dass Kirschbäume nur in Bergregionen wachsen',
          'Dass Wärme im Vorfrühling allein ohne winterliche Kälte zum Blühen genügt',
          'Dass Regen die Blüte stets beschleunigt',
        ],
        '春先が暖かければすぐ咲きそうだと考えられがちだが、実は冬の冷え込みも開花に欠かせない.',
      ],
      [
        'Was müssen Blütenknospen durchlaufen, um aus der Winterruhe zu erwachen?',
        [
          'Drei Monate starken Schneefall',
          'Eine bestimmte Phase niedriger Wintertemperaturen',
          'Düngung im Frühherbst',
        ],
        '一定期間の低温を経験して初めて目覚める仕組みになっている.',
      ],
      [
        'Welche paradoxe Folge kann in südlichen Städten mit ungewöhnlich milden Wintern auftreten?',
        [
          'Die Blüte kann sich sogar verspäten',
          'Die Blüten färben sich tiefviolett',
          'Die Bäume blühen jeden Frühling zweimal',
        ],
        '冬の気温が極端に高い南部の都市では、かえって開花が遅れる年もあるに違いない.',
      ],
    ],
  ],
  [
    'read-b12-b24-08',
    'Weitergabe einer Fahrplanänderung der Fähre',
    'Der Gastgeber einer Pension auf einer kleinen Insel gibt zwei Reisenden beim Frühstück Hafenmeldungen weiter.',
    [
      'Guten Morgen. Soeben rief die Hafeninformation an und teilte mit, dass die Schnellfähre heute Nachmittag wegen hohen Wellengangs ausfällt.',
      'Oh, wirklich? Wir wollten eigentlich mit dem 14-Uhr-Boot aufs Festland zurückfahren – wie sieht es mit der großen Fähre aus?',
      'Die große Fähre soll regulär verkehren, allerdings werden sich dort die Fahrgäste sammeln, weshalb man gebeten hat, dreißig Minuten vor Abfahrt am Schalter zu sein.',
      'Vielen Dank, dass Sie uns so früh Bescheid gegeben haben! Dann kürzen wir den morgendlichen Leuchtturmbesuch ab und brechen gleich nach Mittag zum Hafen auf.',
      'Ihr Gepäck bringe ich Ihnen um 12:00 Uhr mit dem Auto zum Hafen. Der Seewind soll kühl geworden sein, vergessen Sie also bitte Ihre Jacken nicht.',
    ],
    [
      [
        'Warum fiel die Schnellfähre am Nachmittag aus?',
        ['Wegen einer Motorwartung', 'Wegen hohen Wellengangs', 'Wegen dichten Morgennebels'],
        '午後の高速船は波が高いため欠航になるとのことです.',
      ],
      [
        'Worum bat die Hafeninformation die Fahrgäste, die auf die große Fähre ausweichen?',
        [
          'Dreißig Minuten vor Abfahrt am Fahrkartenschalter zu sein',
          'Bis zum nächsten Morgen zu warten',
          'Große Koffer in der Pension zurückzulassen',
        ],
        '乗客が集中するので出航三十分前には窓口へ来てほしいという話でした.',
      ],
      [
        'Wie bietet der Gastgeber seine Hilfe an?',
        [
          'Sie zum Leuchtturm zu fahren',
          'Ihr Gepäck um 12:00 Uhr mit dem Auto zum Hafen zu bringen',
          'Ihr Hotel auf dem Festland zu buchen',
        ],
        '荷物は十二時に港まで車でお届けしますね.',
      ],
    ],
  ],
  [
    'read-b12-b24-09',
    'Neuigkeiten aus der Keramikwerkstatt eines Kommilitonen',
    'Ein freundschaftlicher Brief mit Neuigkeiten über einen gemeinsamen Studienfreund, der in Mashiko einen Brennofen eröffnet hat.',
    [
      'Liebe Misaki, wie geht es dir? Seit kühle Winde wehen, ist das Wetter viel angenehmer geworden, nicht wahr?',
      'Neulich erhielt ich überraschend eine Postkarte von unserem Studienfreund Kenta – er hat in Tochigi seine eigene Keramikwerkstatt eröffnet.',
      'Zusammen mit Freunden soll er ein halbes Jahr lang eine alte Scheune umgebaut und im Garten sogar einen kleinen Holzofen errichtet haben.',
      'Am langen Wochenende kommenden Monats veranstaltet er seine erste Ausstellung und will dort wohl vor allem Teeschalen und Teller für den Alltag zeigen.',
      'Wenn es zeitlich passt, möchtest du zusammen mit mir im Zug hinfahren und ihn unterstützen? Ich freue mich auf deine Antwort.',
    ],
    [
      [
        'Wie erfuhr die schreibende Person von Kentas neuer Keramikwerkstatt?',
        [
          'Aus einer Fernsehdokumentation',
          'Durch eine Postkarte von Kenta',
          'Durch eine zufällige Begegnung im Zug',
        ],
        '大学時代の同級生の健太くんから珍しく葉書が届き nennt den Postweg.',
      ],
      [
        'Wie schuf Kenta den Raum für seine Werkstatt?',
        [
          'Er mietete eine Kellergalerie im Zentrum Tōkyōs',
          'Er baute mit Freunden sechs Monate lang eine alte Scheune um und errichtete einen kleinen Holzofen',
          'Er erbte die Keramikfabrik seines Großvaters',
        ],
        '古い納屋を仲間と半年かけて改装したそうで、庭には小さな薪窯も作ったそうです.',
      ],
      [
        'Welche Keramik zeigt Kenta hauptsächlich in seiner ersten Ausstellung?',
        [
          'Große Museumsskulpturen',
          'Alltagstaugliche Teeschalen und Teller',
          'Dachziegel für traditionelle Häuser',
        ],
        '普段使いできる湯呑みや皿を中心に並べるらしいです.',
      ],
    ],
  ],
  [
    'read-b12-b24-10',
    'Warum ein kleines Jazz-Café in der Seitenstraße überlebt',
    'Ein Kulturporträt darüber, weshalb ein altes Schallplatten-Café trotz Musik-Streaming treue Gäste anzieht.',
    [
      'Obwohl man heute mit einem einzigen Smartphone Musik aus aller Welt hören kann, besuchen Stammgäste jeden Abend das alte Jazz-Café hinter dem Bahnhof.',
      'Der Innenraum ist keineswegs geräumig und die Einrichtung in die Jahre gekommen, doch der Klang der Schallplatten aus den großen Lautsprechern strahlt eine eigene Wärme aus.',
      'Obwohl in der Nähe etliche günstige Café-Ketten eröffnet haben, wählen sogar junge Berufstätige und Studierende dieses Lokal – vermutlich, weil sie einen Raum suchen, um in Ruhe Musik zu hören.',
      'Zwar macht sich der Inhaber Sorgen um die Nachfolge, doch sagt er ruhig: „Solange jemand einen Ort zum Durchatmen braucht, möchte ich weitermachen.“',
      'Im warmen Licht dieses kleinen Cafés wohnt ganz gewiss ein Wert des Raumes inne, der sich allein an Effizienz und Bequemlichkeit nicht messen lässt.',
    ],
    [
      [
        'Warum suchen junge Gäste trotz Smartphones und günstiger Café-Ketten das Jazz-Café auf?',
        [
          'Weil es schnelles WLAN und Besprechungsräume bietet',
          'Weil sie ungestörte Zeit mit warmem Schallplattenklang suchen',
          'Weil es dort All-you-can-eat-Menüs gibt',
        ],
        '静かに音と向き合える時間を求めているからだろう und レコードの音には独特の温かみがある.',
      ],
      [
        'Vor welcher Herausforderung steht der Inhaber weiterhin?',
        [
          'Einen Nachfolger für das Café zu finden',
          'Einem Mangel an Kaffeebohnen',
          'Lärmbeschwerden vom Bahnhof',
        ],
        '店主は後継者の問題に悩みつつも nennt sein anhaltendes Anliegen.',
      ],
      [
        'Was ist der Leitgedanke des Schlusssatzes?',
        [
          'Schallplatten werden bald das digitale Streaming verdrängen',
          'Kleine Cafés sollten ihre Preise senken, um mithalten zu können',
          'Orte besitzen einen menschlichen Wert, der sich nicht allein in Komfort oder Effizienz messen lässt',
        ],
        '効率や便利さだけでは測れない空間の価値が、この小さな喫茶店の灯りには確かに宿っている.',
      ],
    ],
  ],
  [
    'read-b12-b24-11',
    'Abwägen einer Versetzung in eine Regionalfiliale',
    'Zwei Kollegen besprechen beim Mittagessen Vor- und Nachteile einer Versetzung in eine Regionalniederlassung.',
    [
      'Ich bin mir immer noch unschlüssig, ob ich für nächstes Frühjahr eine Versetzung in die Filiale Kanazawa beantragen soll.',
      'Ein neues Regionalprojekt zu leiten ist einerseits reizvoll, andererseits bringt ein Wechsel des Lebensumfelds natürlich auch Unsicherheit mit sich.',
      'Genau. Auf der anderen Seite eines kürzeren Arbeitswegs und angenehmeren Alltags hätte ich weniger Gelegenheit, meine Familie und Freunde in Tōkyō zu sehen.',
      'Ich habe früher ebenfalls in einer Regionalfiliale gearbeitet – das erste halbe Jahr war zwar gewöhnungsbedürftig, aber ich habe dort die Fähigkeit gewonnen, das gesamte Geschäft zu überblicken.',
      'Ihre Erfahrung macht mir Mut. Bis zum Gespräch nächste Woche werde ich es noch einmal in Ruhe mit meiner Familie besprechen.',
    ],
    [
      [
        'Welcher Nachteil eines Umzugs nach Kanazawa bereitet Watanabe Sorge?',
        [
          'Der Arbeitsweg würde deutlich länger',
          'Seltener die Familie und Freunde in Tōkyō treffen zu können',
          'Die Filiale Kanazawa bietet keine neuen Projekte',
        ],
        '東京の家族や友人と会う機会は減ってしまいますから erklärt Watanabes Zögern.',
      ],
      [
        'Was hat Saito aus der früheren Arbeit in einer Regionalfiliale mitgenommen?',
        [
          'Eine raschere Beförderung in den Vorstand',
          'Die Fähigkeit, den gesamten Betrieb im Zusammenhang zu überblicken',
          'Zusätzliche Urlaubstage jeden Winter',
        ],
        '現場の全体を見渡せる力がつきましたよ fasst Saitos Gewinn zusammen.',
      ],
      [
        'Was nimmt sich Watanabe vor dem Gespräch nächste Woche vor?',
        [
          'Die Versetzung sofort abzulehnen',
          'Einen Monat allein nach Kanazawa zu reisen',
          'Die Option noch einmal mit der Familie zu besprechen',
        ],
        '来週の面談までに家族ともう一度話し合ってみます.',
      ],
    ],
  ],
  [
    'read-b12-b24-12',
    'Warum handschriftliche Notizen das Gedächtnis stärken',
    'Eine lernpsychologische Kolumne über den kognitiven Nutzen handschriftlicher Vorlesungszusammenfassungen.',
    [
      'Vorlesungsinhalte schnell am Laptop mitzutippen ist bequem, doch beim späteren Nachlesen stellt man nicht selten fest, dass der Kern kaum haften geblieben ist.',
      'Wer dagegen von Hand mitschreibt, kann das Gesagte nicht Wort für Wort kopieren und wählt daher ganz von selbst Kernpunkte aus und formuliert sie um.',
      'Tieferes Verständnis bedeutet nichts anderes, als aufgenommene Informationen in eigenen Worten neu zusammenzusetzen.',
      'Auch Studien berichten, dass das Ergänzen von Skizzen und Pfeilen beim Schreiben hilft, Zusammenhänge zwischen Begriffen leichter abzurufen.',
      'Digitale Werkzeuge für durchsuchbare Ablagen zu nutzen und zugleich beim Ordnen der Gedanken auf Papier und Stift zu setzen, dürfte eine besonders wirksame Lernmethode sein.',
    ],
    [
      [
        'Warum fördert handschriftliches Mitschreiben von Natur aus ein tieferes Verständnis?',
        [
          'Weil Handschrift schneller ist als Tippen',
          'Weil man nicht wörtlich mitschreiben kann und deshalb Kernpunkte auswählen und umformulieren muss',
          'Weil Stifte weniger ablenken als Tastaturen',
        ],
        '話を一字一句写すことはできないため、自然に要点を選んで言い換える作業が生まれる.',
      ],
      [
        'Welche zusätzliche Notiztechnik erleichtert das Erinnern von Begriffsbeziehungen?',
        [
          'Zeichnungen und Pfeile neben dem Text einzufügen',
          'Tonaufnahmen in doppelter Geschwindigkeit anzuhören',
          'Das Lehrbuchglossar alphabetisch abzuschreiben',
        ],
        '文字を書きながら図や矢印を添えることで、概念同士の関係を思い出しやすくなる.',
      ],
      [
        'Welchen ausgewogenen Ansatz empfiehlt der Text?',
        [
          'Laptops vollständig aus Hörsälen zu verbannen',
          'Digitale Werkzeuge zum Durchsuchen und Papier und Stift zum Strukturieren der Gedanken zu verbinden',
          'Notizen erst nach der Abschlussprüfung anzufertigen',
        ],
        '記録の検索にはデジタルを活かしつつ、思考を整理する段階では紙とペンを使うのが効果的.',
      ],
    ],
  ],
  [
    'read-b12-b24-13',
    'Genau zuhören im Nachbarschaftsrat',
    'Rückblick eines Bewohners nach der Moderation einer monatlichen Anwohnerversammlung zur Wertstoffsammlung.',
    [
      'In diesem Jahr übernahm ich ein Amt im Nachbarschaftsverein und leitete die Aussprache über die Neuordnung unseres Sammelplatzes für Wertstoffe.',
      'Dass sich die Meinungen lange nicht auf einen Nenner bringen ließen, lag daran, dass ältere Bewohner und junge Familien ganz unterschiedliche Anforderungen stellten.',
      'Während manche klagten, wie schwer es sei, schwere Kartons bergauf zu tragen, sorgten sich Eltern um die Sicherheit auf dem Schulweg.',
      'Eine Lösung zu finden, die alle zu hundert Prozent zufriedenstellt, ist zwar schwer, doch schon das Aussprechen und Teilen der Unzufriedenheit hatte großen Wert.',
      'Schließlich vereinbarten wir, die Sammlung drei Monate lang probeweise auf zwei Stellen aufzuteilen – dabei erfuhr ich unmittelbar, wie wichtig es ist, den Dialog nicht aufzugeben.',
    ],
    [
      [
        'Warum dauerte es lange, bis im Nachbarschaftsrat eine Einigung gelang?',
        [
          'Es nahmen zu wenige Anwohner an der Sitzung teil',
          'Ältere Bewohner und Familien mit Kindern legten auf unterschiedliche Bedingungen Wert',
          'Die Stadt lehnte ihren Budgetantrag ab',
        ],
        '高齢者と子育て世帯で求める条件が異なっていたからです benennt die unterschiedlichen Bedürfnisse.',
      ],
      [
        'Worüber sorgten sich Eltern beim Sammelplatz?',
        [
          'Über die Sicherheit entlang des Schulwegs der Kinder',
          'Über nächtliche Müllfahrzeuge',
          'Über die Farbe der Sammelbehälter',
        ],
        '通学路の安全を心配する保護者もいました schildert das Anliegen der Eltern.',
      ],
      [
        'Auf welchen Kompromiss einigte sich der Rat?',
        [
          'Die Kartonsammlung einzustellen',
          'Die Sammlung drei Monate lang probeweise auf zwei Standorte aufzuteilen',
          'Für jedes Haus einen privaten Abholdienst zu beauftragen',
        ],
        '回収場所を二か所に分けて三か月試すことになり beschreibt den vereinbarten Probelauf.',
      ],
    ],
  ],
  [
    'read-b12-b24-14',
    'Wie ländliche Buslinien sich kleineren Gemeinden anpassen',
    'Ein Regionalverkehrsbericht über Ruf-Kleinbusse, die leere feste Linien ersetzen.',
    [
      'In ländlichen Gemeinden mit schrumpfender Bevölkerung wird es von Jahr zu Jahr schwieriger, herkömmliche Linienbusse nach festem Takt aufrechtzuerhalten.',
      'Sinkt die Taktung, greifen Bewohner noch stärker zum eigenen Auto – und es entsteht leicht ein Teufelskreis weiter fallender Fahrgastzahlen.',
      'Als Antwort auf diese Herausforderung lässt sich in den letzten Jahren der Trend beobachten, Sammeltaxis bzw. Kleinbusse einzuführen, die nur auf telefonische oder App-Buchung fahren.',
      'Da sie Fahrgäste nicht nur an festen Haltestellen, sondern direkt vor Krankenhäusern und Geschäften absetzen können, gewinnen auch Senioren, die ihren Führerschein abgegeben haben, allmählich Mobilität zurück.',
      'Statt Verkehrsnetze allein wegen Defiziten zu streichen, finden Ansätze Beachtung, flexible Mobilitätsformen passend zur örtlichen Wirklichkeit aufzubauen.',
    ],
    [
      [
        'Welcher Teufelskreis entsteht, wenn ländliche Busverbindungen ausgedünnt werden?',
        [
          'Fahrpreise fallen zu rasch',
          'Bewohner weichen noch stärker aufs Auto aus, sodass die Fahrgastzahlen weiter sinken',
          'Touristen überfüllen die verbleibenden Busse',
        ],
        '住民はますます自家用車に頼りがちになり、利用者がさらに減少する悪循環に陥りやすい.',
      ],
      [
        'Wie funktionieren die neuen Sammel-Kleinbusse?',
        [
          'Sie fahren die ganze Nacht im Zehn-Minuten-Takt',
          'Sie fahren nach Bedarf bei Buchung per Telefon oder App und bedienen auch Krankenhaus- und Geschäftseingänge',
          'Sie bedienen im Sommer ausschließlich Bahnhöfe',
        ],
        '電話やアプリで予約したときだけ運行する乗合小型バス…病院や商業施設の入口まで送迎できる.',
      ],
      [
        'Welche Gruppe gewinnt durch dieses Angebot wieder häufiger Mobilität?',
        [
          'Oberschüler auf dem Schulweg',
          'Ältere Bewohner, die ihren Führerschein abgegeben haben',
          'Fernfahrer',
        ],
        '運転免許を返納した高齢者の外出機会も回復しつつある.',
      ],
    ],
  ],
  [
    'read-b12-b24-15',
    'Jahreszeitliche Gewohnheiten beim Leben am Meer',
    'Tagebucheintrag einer Neubürgerin nach ihrem ersten vollen Jahr in einer Küstenstadt in Shizuoka.',
    [
      'In diesem Herbst ist es genau ein Jahr her, seit ich in diese Stadt am Meer gezogen bin.',
      'Durch die salzhaltige Meeresbrise rosten Fahrräder und Wäscheklammern rasch, und anfangs vergaß ich die regelmäßige Pflege nur allzu leicht.',
      'Obwohl die Wäsche in der feuchten Regenzeit schlecht trocknet, war ich überrascht, wie viel milder und angenehmer die Winter hier im Vergleich zur Innenstadt von Tōkyō sind.',
      'Als ich auf den Rat eines örtlichen Fischers hin begann, Haustürschloss und Beschläge einmal im Monat abzuwischen, zeigten sie kaum noch Verschleiß.',
      'Auch den Abendspaziergang am Strand habe ich mir angewöhnt und spüre, dass ich – samt kleiner Unannehmlichkeiten – im Rhythmus dieses Ortes angekommen bin.',
    ],
    [
      [
        'Welche Alltagsgegenstände rosteten durch die Meeresluft schnell?',
        ['Küchenkeramik', 'Fahrräder und Wäscheklammern', 'Holzbücherregale'],
        '潮風の影響で自転車や洗濯ばさみは錆びやすく nennt die Wirkung der salzigen Luft.',
      ],
      [
        'Was überraschte die Verfasserin am Winter in der Küstenstadt?',
        [
          'Dass es jede Woche stark schneite',
          'Dass er wärmer und angenehmer war als im Zentrum Tōkyōs',
          'Dass alle Geschäfte drei Monate lang schlossen',
        ],
        '冬は都心より暖かく過ごしやすいことに驚きました.',
      ],
      [
        'Welchen praktischen Tipp gab ein örtlicher Fischer?',
        [
          'Türschloss und Metallbeschläge einmal monatlich abzuwischen',
          'Jeden Herbst das Dach zu streichen',
          'Im Sommer sämtliche Fenster geschlossen zu halten',
        ],
        '玄関の鍵穴や金具は月に一度拭くようにしたところ、ずいぶん傷みにくくなりました.',
      ],
    ],
  ],
  [
    'read-b12-b24-16',
    'Regeln für die Einsichtnahme in historische Karten im Archiv',
    'Eine offizielle Mitteilung eines Stadtarchivs zu Bedingungen für die Einsicht in Landkarten aus der Edo-Zeit.',
    [
      'Die historischen Karten aus der Edo-Zeit im Bestand unseres Archivs befinden sich in einem derart empfindlichen Zustand, dass das Papier schon bei bloßer Berührung mit den Fingerspitzen reißen kann.',
      'Daher beschränkt sich die Einsicht in die Originale ausschließlich auf Personen, die vorab einen Antrag zu wissenschaftlichen oder pädagogischen Zwecken gestellt haben.',
      'Damit auch allgemeine Besucher jedes Detail betrachten können, stehen im Lesesaal hochauflösende Faksimiles sowie digitale Betrachtungsterminals bereit.',
      'Bei der Originaleinsicht bitten wir darum, ausschließlich Bleistift und Notizbuch mitzubringen und die Nutzungsdauer pro Sitzung auf etwa zwei Stunden zu begrenzen.',
      'Um diese kostbaren Zeugnisse unserer Regionalgeschichte für künftige Generationen zu bewahren, bitten wir um Ihr Verständnis und Ihre Mitwirkung.',
    ],
    [
      [
        'Wer darf die Originalkarten aus der Edo-Zeit einsehen?',
        [
          'Jeder Museumsbesucher an Werktagen',
          'Nur vorab genehmigte Antragstellende zu Forschungs- oder Bildungszwecken',
          'Anwohner mit regulärem Bibliotheksausweis',
        ],
        '学術研究や教育目的で事前申請を行った方に限らせていただきます legt diese Beschränkung fest.',
      ],
      [
        'Wie können allgemeine Besucher die Karten im Detail studieren?',
        [
          'Anhand hochauflösender Reproduktionen und digitaler Terminals im Lesesaal',
          'Durch das Ausleihen laminierter Kopien nach Hause',
          'Bei einer jährlichen Freiluftausstellung',
        ],
        '高精細の複製資料とデジタル端末を閲覧室にご用意しております.',
      ],
      [
        'Welche Gegenstände dürfen zur Originaleinsicht mitgebracht werden?',
        [
          'Eine Kamera ohne Blitz und ein Füllfederhalter',
          'Ausschließlich ein Bleistift und ein Notizbuch',
          'Ein Tablet und eine Wasserflasche',
        ],
        '鉛筆とノート以外の持ち込みをご遠慮いただき erlaubt nur Bleistift und Heft.',
      ],
    ],
  ],
  [
    'read-b12-b24-17',
    'Ein ruhiges Lerncafé ohne langes Grübeln wählen',
    'Eine Studentin schildert, wie sie während der Prüfungsvorbereitung Bibliotheksstille und leichte Café-Atmosphäre kombiniert.',
    [
      'Vor Prüfungen lässt meine Konzentration seltsamerweise erst recht nach, wenn ich mich jeden Tag nur in mein Zimmer einschließe und auf Lehrbücher starre.',
      'Die Universitätsbibliothek ist zwar ruhig und gut ausgestattet, aber an manchen Tagen bin ich dort so angespannt, dass mich selbst das Geräusch umblätternder Seiten stört.',
      'Das Café am Bahnhof ist zwar nicht so still wie die Bibliothek, doch das Aufbrühen des Kaffees und gedämpfte Stimmen bilden genau den richtigen Hintergrund.',
      'Natürlich meide ich die volle Mittagszeit und konzentriere mich am ruhigen Vormittag genau zwei Stunden lang auf Übungsaufgaben.',
      'Allein die klare Aufgabenteilung nach Ort – „Auswendiglernen in der Bibliothek, Übungsaufgaben im Café“ – hat meine Lerneffizienz deutlich gesteigert.',
    ],
    [
      [
        'Warum empfindet die Studentin die Universitätsbibliothek manchmal als schwierig?',
        [
          'Sie ist durch Lerngruppen zu laut',
          'Sie fühlt sich in der Stille manchmal so angespannt, dass selbst das Umblättern von Seiten sie stört',
          'Sie schließt werktags schon vor Mittag',
        ],
        'ページをめくる音さえ気になるほど緊張する日もあります schildert ihr Erleben.',
      ],
      [
        'Wann lernt sie im Café am Bahnhof?',
        [
          'Während des Mittagsandrangs',
          'Zwei Stunden lang am ruhigeren Vormittag',
          'Spät abends kurz vor Ladenschluss',
        ],
        '混雑する昼どきは避け、空いている午前中に二時間だけ集中して問題集を解くようにしています.',
      ],
      [
        'Wie teilt sie ihre Lernaufgaben auf die beiden Orte auf?',
        [
          'Auswendiglernen in der Bibliothek und Übungsaufgaben im Café',
          'Romane in der Bibliothek lesen und Aufsätze zu Hause schreiben',
          'Gruppendiskussionen ausschließlich im Café',
        ],
        '「暗記は図書館、演習は喫茶店」と役割を分けるだけで.',
      ],
    ],
  ],
  [
    'read-b12-b24-18',
    'Neue Nutzungsregeln für den Bürgergarten',
    'Ein Gartenverwalter erläutert einer Pächterin neue Regeln zur Bewässerung und Geräteausleihe.',
    [
      'Ab nächsten Monat wird das Gerätehaus des Bürgergartens erneuert, und es wurde festgelegt, dass gemeinschaftliche Gartengeräte vor der Ausleihe in ein Verzeichnis eingetragen werden.',
      'Verstanden. Früher standen Hacken manchmal nicht an ihrem Platz, da schafft das mehr Verlässlichkeit.',
      'Außerdem zum Gießen im Sommer: Da die Erde mittags sofort austrocknet, achten Sie bitte darauf, möglichst morgens oder abends zu wässern.',
      'Alles klar. Ich werde mir ab diesem Jahr vornehmen, schon morgens um sechs vor der Arbeit vorbeizuschauen. In der kühlen Morgenluft geht die Arbeit ohnehin leichter von der Hand.',
      'Das ist eine gute Idee. Das Herbsterntefest ist für den zweiten Sonntag im Oktober angesetzt – bringen Sie gern auch Ihre Familie mit.',
    ],
    [
      [
        'Welche neue Regel gilt ab nächstem Monat für gemeinschaftliche Gartengeräte?',
        [
          'Pächter müssen eine Leihkaution hinterlegen',
          'Geräte müssen vor der Ausleihe in eine Liste eingetragen werden',
          'Gemeinschaftsgeräte dürfen nur am Wochenende genutzt werden',
        ],
        '共同の農具は名簿に記入してから借りることになりました.',
      ],
      [
        'Warum empfiehlt der Verwalter das Gießen am Morgen oder Abend?',
        [
          'Weil mittags der Wasserdruck zu niedrig ist',
          'Weil der Boden in der Mittagshitze sofort austrocknet',
          'Weil das Gartentor mittags abgeschlossen wird',
        ],
        '昼間は土がすぐ乾いてしまうので、なるべく朝か夕方に行うようにしてください.',
      ],
      [
        'Welchen persönlichen Vorsatz fasst die Pächterin?',
        [
          'Morgens um 6:00 Uhr vor der Arbeit vorbeizukommen',
          'Ein Beet mit einem Nachbarn zu teilen',
          'Das Erntefest ehrenamtlich zu organisieren',
        ],
        '私は今年から出勤前の朝六時に寄ることにします.',
      ],
    ],
  ],
  [
    'read-b12-b24-19',
    'Debatte um autofreie Sonntage in der Einkaufsstraße',
    'Ein lokaler Leitartikel wägt die unterschiedlichen Positionen von Ladeninhabern und Anwohnern zu einer sonntäglichen Fußgängerzone ab.',
    [
      'Rund um den Vorschlag, die Einkaufsstraße vor dem Bahnhof sonntags in eine Fußgängerzone umzuwandeln, regen sich im Viertel Stimmen dafür und dagegen.',
      'Befürworter argumentieren, man solle ein Umfeld schaffen, in dem Familien mit Kindern und Senioren ohne Sorge vor Autos bummeln können.',
      'Auf der anderen Seite bedeutet Ablehnung unter Ladeninhabern keineswegs, dass ihnen die Sicherheit von Fußgängern gleichgültig wäre.',
      'Den Autoverkehr zu sperren führt nicht zwangsläufig zu höheren Umsätzen; zudem befürchten sie zusätzliche Belastungen durch Umwege für Lieferfahrzeuge.',
      'Statt Fronten zu verhärten, sollte die Gemeinde zunächst einmal im Monat einen Probelauf ansetzen, um die Auswirkungen auf Besucherzahlen und Lieferverkehr zu prüfen.',
    ],
    [
      [
        'Welches Hauptargument führen Befürworter der autofreien Sonntage an?',
        [
          'Es würde die Ladenmieten sofort senken',
          'Familien und Senioren sollen ohne Sorge vor Autos durch die Straße gehen können',
          'Es würde am Wochenende mehr Lieferwagen anziehen',
        ],
        '親子連れや高齢者が車を気にせず歩ける環境を整えるべきだと主張している.',
      ],
      [
        'Welche praktischen Bedenken haben kritische Ladeninhaber?',
        [
          'Dass ein Fahrverbot keine höheren Umsätze garantiert und Umwege für Lieferfahrzeuge belastend sind',
          'Dass Fußgänger zu laut sind',
          'Dass ihre Geschäfte sonntags ohnehin geschlossen sind',
        ],
        '必ずしも売り上げが伸びるとは限らず、配送車両の迂回による負担を懸念している.',
      ],
      [
        'Welchen konstruktiven nächsten Schritt empfiehlt der Leitartikel?',
        [
          'Einen monatlichen Probelauf durchzuführen, um Besucher- und Verkehrseffekte zu überprüfen',
          'Die gesamte Innenstadt sofort autofrei zu machen',
          'Den Vorschlag endgültig zu verwerfen',
        ],
        '月に一度の試験実施で人出や交通への影響を検証する手順を踏むべきだろう.',
      ],
    ],
  ],
  [
    'read-b12-b24-20',
    'Rückblick auf ein Jahr zweisprachigen Austauschs',
    'Die Abschlussrede einer Studentin, die ein Jahr lang einen wöchentlichen japanisch-koreanischen Sprachaustausch leitete.',
    [
      'Heute findet das letzte Treffen unseres diesjährigen Sprachaustauschkreises statt. Allen, die Woche für Woche verlässlich teilgenommen haben, danke ich von Herzen.',
      'Zu Beginn hatten nicht wenige Teilnehmende Angst vor Fehlern und brachten oft nur kurze Antworten heraus.',
      'Doch während wir über Küche, Filme und Bräuche unserer Heimat sprachen, trat der Wunsch, dem Gegenüber etwas mitzuteilen, vor die Sorge um grammatische Perfektion.',
      'Dank einer Atmosphäre, in der niemand über fremde Formulierungen lachte, sondern alle aufmerksam zuhörten, lernte auch ich selbst die Offenheit, andere Blickwinkel anzunehmen.',
      'Im kommenden Jahr gehen wir unterschiedliche Wege, doch möchte ich mir auch künftig die Neugier auf den Alltag und die Kultur hinter der Sprache bewahren.',
    ],
    [
      [
        'Was hemmte viele Teilnehmende zu Beginn des Austauschkreises?',
        [
          'Der Mangel an einem ruhigen Raum auf dem Campus',
          'Die Angst vor Fehlern, die sie auf knappe Antworten beschränkte',
          'Zu viele Hausaufgaben aus anderen Kursen',
        ],
        '間違えるのが怖くて短い返事しかできない参加者も少なくありませんでした.',
      ],
      [
        'Was veränderte sich, als die Mitglieder über Essen, Filme und Heimatbräuche sprachen?',
        [
          'Sie wechselten vollständig zu schriftlichen Aufsätzen',
          'Der Wunsch zur Verständigung wurde wichtiger als die Angst vor Grammatikfehlern',
          'Die Treffen wurden jede Woche kürzer',
        ],
        '文法の正しさより相手に伝えたい気持ちが前に出るようになりました.',
      ],
      [
        'Welche persönliche Erkenntnis schreibt die Rednerin der wertschätzenden Atmosphäre zu?',
        [
          'Fünfhundert neue Kanji auswendig gelernt zu haben',
          'Die Flexibilität erlernt zu haben, unterschiedliche Perspektiven anzunehmen',
          'Sich für eine Laufbahn als Filmregisseurin entschieden zu haben',
        ],
        '私自身も異なる視点を受け入れる柔軟さを学ぶことができました.',
      ],
    ],
  ],
];

export function registerReadingsGermanOverlayB1Part2(): void {
  registerReadingDeBand(B12_READINGS_DE);
}
