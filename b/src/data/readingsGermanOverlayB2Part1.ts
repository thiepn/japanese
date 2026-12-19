import {
  registerReadingDeBand,
  type CompactReadingDeTuple,
} from './readingsGermanOverlayHelper';

/**
 * Bunshō 3.1.1 — German Reading Academy Overlay: B2.1 (30 passages)
 */
const B21_READINGS_DE: CompactReadingDeTuple[] = [
  [
    'read-b21-01',
    'Tourismus und Alltag in historischen Städten',
    'Ein Zeitungsleitartikel über nachhaltigen Tourismus in Kyoto.',
    [
      'Während es gilt, historische Stadtbilder zu bewahren, hält die Debatte darüber an, wie die Tourismusförderung gestaltet werden soll.',
      'Mit dem rasanten Anstieg der Besucherzahlen haben sich die Auswirkungen auf den Alltag – etwa überfüllte Pendlerbusse für Einheimische – deutlich verschärft.',
      'In einigen Vierteln sieht man sich in einer Lage, in der nächtliche Zutrittsbeschränkungen unumgänglich geworden sind.',
      'Gerade weil der Tourismus eine wertvolle Gelegenheit bietet, lokale Kultur in die Welt zu tragen, braucht es ein Konzept, das gegenseitigen Respekt zwischen Bewohnern und Gästen ermöglicht.',
    ],
    [
      [
        'Welche konkrete Auswirkung auf die Anwohner wird genannt?',
        [
          'Die Pendlerbusse für die Einheimischen sind stark überfüllt',
          'Örtliche Museen haben ihre Ausstellungen dauerhaft für auswärtige Besucher geschlossen',
          'Die Immobilienpreise in den Altstadtvierteln sind stark eingebrochen',
        ],
        'Der zweite Absatz nennt 地元住民の通勤バスが混雑するなど生活への影響が深刻化した.',
      ],
      [
        'Was hält der Leitartikel abschließend für erforderlich?',
        [
          'Alle auswärtigen Besucher in der Hochsaison vollständig auszusperren',
          'Ein tragfähiges Miteinander auf Basis gegenseitigen Respekts zwischen Bewohnern und Gästen',
          'Historische Gassen zu mehrspurigen Durchgangsstraßen auszubauen',
        ],
        'Der Schlusssatz fordert 住民と来訪者の双方が尊重し合える仕組み.',
      ],
    ],
  ],
  [
    'read-b21-02',
    'Die digitale Kluft überbrücken',
    'Ein kommunales Grundsatzpapier zur Unterstützung älterer Menschen bei Online-Verwaltungsdiensten.',
    [
      'Mit der fortschreitenden Digitalisierung von Verwaltungsverfahren ist die Schließung der digitalen Kluft zu einer dringlichen Aufgabe geworden.',
      'Würde man analoge Serviceschalter abrupt abbauen, bestünde die Gefahr, dass ältere Bürger von notwendiger Unterstützung abgeschnitten werden.',
      'Diese Maßnahme verfolgt den Grundsatz, Beratungskräfte nicht nur für Senioren, sondern für alle Bürgerinnen und Bürger bereitzustellen, die sich im Umgang mit digitalen Verfahren unsicher fühlen.',
    ],
    [
      [
        'Welches Risiko wird hervorgehoben, falls analoge Schalter zu rasch abgebaut werden?',
        [
          'Die kommunalen Serverkosten würden sich schlagartig verdoppeln',
          'Ältere Bürger könnten von dringend benötigter öffentlicher Unterstützung abgeschnitten werden',
          'Jüngere Antragsteller würden keine Online-Formulare mehr nutzen',
        ],
        'Das Grundsatzpapier warnt: 高齢者が必要な支援から取り残されかねない.',
      ],
      [
        'Wer kann das Beratungsangebot in Anspruch nehmen?',
        [
          'Ausschließlich gemeldete Senioren ab 75 Jahren',
          'Alle Bürgerinnen und Bürger, die sich bei der Bedienung digitaler Systeme unsicher fühlen',
          'Nur festangestellte Mitarbeiter der Gemeindeschalter',
        ],
        'Es heißt ausdrücklich: 高齢者に限らず、操作に不安を抱くすべての市民を対象に.',
      ],
    ],
  ],
  [
    'read-b21-03',
    'Handwerkskunst durch Wiederholung meistern',
    'Eine nachdenkliche Kolumne über einen jungen Lackkunst-Lehrling in Wajima.',
    [
      'Obwohl die Ausbildung im traditionellen Kunsthandwerk aus einer unscheinbaren Abfolge sich wiederholender Arbeiten besteht, reißt der Zustrom junger Bewerber nicht ab.',
      'Anfangs hegt man angesichts der Tage, an denen man immer wieder dieselbe Grundierung aufträgt, zwar Zweifel, doch die Fingerspitzen prägen sich nach und nach die Stimme des Materials ein.',
      'An dem Tag, als sein Meister anmerkte, er bringe für sein drittes Lehrjahr bereits einen bemerkenswert ruhigen Glanz hervor, habe er den Sinn der beharrlichen Übung wirklich begriffen.',
    ],
    [
      [
        'Wann spürte der Lehrling tatsächlich den Sinn der ständigen Wiederholung?',
        [
          'Als er seine erste handgefertigte Schale über eine Online-Galerie verkaufte',
          'Als sein Meister den ruhigen Glanz seines Werkes im dritten Lehrjahr lobte',
          'Als er jedes Kapitel eines Lehrbuchs über Lackkunst durchgearbeitet hatte',
        ],
        'Der letzte Satz erklärt, dass ihm das Urteil des Meisters (三年目にしては落ち着いた艶を出せるようになった) den Wert der Übung bewusst machte.',
      ],
      [
        'Welcher Gegensatz wird durch die einräumende Wendung in den ersten Sätzen hervorgehoben?',
        [
          'Die Lehre besteht aus unscheinbarer Routinearbeit, und dennoch finden sich unablässig junge Bewerber',
          'Traditionelles Handwerk zahlt außergewöhnlich hohe Einstiegslöhne, weshalb Meister Bewerber stark begrenzen',
          'Junge Lehrlinge brechen die Grundierungsübungen ab, weil moderne Kunststoffe den Lack ersetzt haben',
        ],
        'Absatz 1 verbindet にもかかわらず („obwohl“) mit 若い志願者は絶えない („junge Bewerber reißen nicht ab“) und kontrastiert schlichte Wiederholung mit anhaltender Hingabe.',
      ],
    ],
  ],
  [
    'read-b21-ex01',
    'Führt längeres Lernen immer zu besseren Ergebnissen?',
    'Eine Kolumne, die pauschale Verallgemeinerungen mittels Teilverneinung und Einschränkung analysiert.',
    [
      'Beim Sprachenlernen gilt nicht zwangsläufig, dass man umso zuverlässiger Fortschritte macht, je länger man lernt.',
      'Natürlich bedeutet das nicht, dass ein gewisses Lernpensum an sich sinnlos wäre.',
      'Es ist nicht unmöglich, sich Vokabeln allein durch mechanisches Abschreiben einzuprägen, doch wirklich verankert werden sie erst durch die Anwendung im Kontext.',
      'Entscheidend ist nicht der bloße Wettlauf um Lernstunden, sondern qualitativ hochwertige Wiederholung, die sich bewusst den eigenen Schwächen stellt.',
    ],
    [
      [
        'Behauptet der Autor, dass der reine Lernumfang völlig wertlos sei?',
        [
          'Ja – reiner Lernumfang hat praktisch keinen messbaren Wert',
          'Nein – der Umfang hat durchaus Bedeutung, entscheidend ist jedoch die Qualität im Kontext',
          'Ja – nur zeitlich begrenzte formale Prüfungen führen zu echtem Behalten',
        ],
        '一定の量をこなすこと自体が無意味だというわけではない weist dieses Extrem ausdrücklich zurück.',
      ],
      [
        'Welche Nuance vermittelt der Ausdruck 覚えられないことはない?',
        [
          'Vollständige Unmöglichkeit unter normalen Lernbedingungen',
          'Vorsichtige Teilbejahung, dass Auswendiglernen zwar möglich, aber nicht optimal ist',
          'Nachdrückliche Empfehlung mechanischer Vokabellisten',
        ],
        '〜ないことはない räumt eine Möglichkeit ein, deutet aber zugleich Grenzen an.',
      ],
    ],
  ],
  [
    'read-b21-ex02',
    'Verschiebung des Freiluftkonzerts',
    'Eine offizielle Mitteilung eines Organisationskomitees über eine unvermeidliche Terminverschiebung.',
    [
      'Aufgrund des herannahenden schweren Taifuns sehen wir uns leider gezwungen, das Freiluftkonzert an diesem Wochenende zu verschieben.',
      'Gerade weil sich so viele von Ihnen darauf gefreut haben, fällt uns diese Entscheidung sehr schwer; dennoch können wir bei der Sicherheit keinerlei Abstriche machen.',
      'Was den Ersatztermin betrifft, bleibt uns nichts anderes übrig, als Sie erneut zu informieren, sobald die Abstimmung mit dem Veranstaltungsort abgeschlossen ist.',
      'Wir bedauern die entstehenden Unannehmlichkeiten zutiefst und bitten Sie herzlich um Ihr freundliches Verständnis.',
    ],
    [
      [
        'Warum konnten die Veranstalter das Konzert nicht wie geplant durchführen?',
        [
          'Der Vorverkauf blieb deutlich unter der Kostendeckungsgrenze',
          'Ein herannahender schwerer Taifun ließ keine Kompromisse bei der Sicherheit des Publikums zu',
          'Mehrere Gastmusiker verpassten ihre Anschlussflüge in die Stadt',
        ],
        'Im Text heißt es: 大型台風の接近に伴い…安全を軽視するわけにはいきません.',
      ],
      [
        'Wann wird der Ersatztermin bekannt gegeben?',
        [
          'Noch heute Nachmittag per Eilmeldung der Vorverkaufsstelle',
          'Sobald die Terminabstimmung mit dem Veranstaltungsort abgeschlossen ist',
          'Erst Anfang nächsten Jahres mit dem neuen Saisonprogramm',
        ],
        '会場との調整が整い次第、改めてご案内する beschreibt die genaue zeitliche Bedingung.',
      ],
    ],
  ],
  [
    'read-b21-ex03',
    'Städtische Wärmeinseln und Dachbegrünung',
    'Ein umweltwissenschaftlicher Kurzbericht, der Wirkungsketten mit 〜に伴い und 〜ことから erklärt.',
    [
      'Mit der Zunahme von Hochhäusern in Ballungsräumen tritt das Phänomen, dass die Temperaturen selbst nachts kaum noch sinken, immer deutlicher hervor.',
      'Werden unter diesen Umständen keine Gegenmaßnahmen ergriffen, besteht die Gefahr, dass das Risiko von Hitzschlägen weiter ansteigt.',
      'Ansätze, Gebäudedächer zu bepflanzen, ziehen große Aufmerksamkeit auf sich, da sie die Oberflächentemperaturen äußerst wirksam senken.',
      'Weit über bloße Stadtbildpflege hinaus wird ihre Verbreitung auch unter Gesichtspunkten der Energieeinsparung und des Katastrophenschutzes erwartet.',
    ],
    [
      [
        'Warum ziehen begrünte Dächer besondere Aufmerksamkeit auf sich?',
        [
          'Sie befreien Geschäftsgebäude vollständig von kommunalen Grundsteuern',
          'Sie senken Dach- und Stadtoberflächentemperaturen äußerst wirksam',
          'Sie erfordern nahezu keinerlei saisonalen Rückschnitt oder Bewässerung',
        ],
        '表面温度を下げる効果が高いことから注目を集めている nennt den direkten Grund.',
      ],
      [
        'Welche weiteren Gesichtspunkte sprechen für Dachbegrünung?',
        [
          'Energieeffizienz und städtische Katastrophenvorsorge',
          'Zusätzliche Dachparkplätze für Berufspendler im Gebäude',
          'Höhere Einnahmen aus kommerzieller Außenwerbung für Eigentümer',
        ],
        '省エネや防災の観点からも普及が期待される führt diese beiden Aspekte an.',
      ],
    ],
  ],
  [
    'read-b21-ex04',
    'Keramikkunst jenseits von Kyoto',
    'Ein Kulturmagazin-Artikel, der 〜に限らず, 〜ばかりか und 〜どころか hervorhebt.',
    [
      'Als traditionelles Kunsthandwerk lebt die Keramik nicht nur in Kyoto und Arita, sondern in eigenständigen Werkstätten quer durch ganz Japan.',
      'In den letzten Jahren richten nicht nur ältere Sammler, sondern auch junge Designer und Köche aus dem Ausland ihr begeistertes Augenmerk darauf.',
      'Weit entfernt davon, aus der Zeit gefallen zu sein, wirken Gefäße, die die natürliche Textur des Tons betonen, gerade auf modernen Esstischen erfrischend zeitgemäß.',
      'Eine Reise in die Herkunftsregionen und das Gespräch mit den Handwerkern schenken die bereichernde Erfahrung, die Geschichte hinter den Dingen kennenzulernen.',
    ],
    [
      [
        'Wie charakterisiert der Artikel handgefertigte Tonkeramik heute?',
        [
          'Als veraltete Handwerksrelikte, die kaum in moderne Wohnungen passen',
          'Als erfrischende, vielseitige Stücke, die hervorragend zu modernen Esstischen passen',
          'Als empfindliche Schaustücke, die ausschließlich in Museen aufbewahrt werden',
        ],
        '時代遅れどころか、現代の食卓にこそ新鮮に映る bringt diese Einschätzung auf den Punkt.',
      ],
      [
        'Wer zeigt neben älteren Sammlern großes Interesse?',
        [
          'Junge Designer und Köche aus dem Ausland',
          'Ausschließlich große Hotelketten',
          'Nur Kunsthistoriker',
        ],
        '海外の若手デザイナーや料理人からも熱い視線が注がれている nennt diese Gruppen ausdrücklich.',
      ],
    ],
  ],
  [
    'read-b21-ex05',
    'Diplomatische Absage in einer Kundenverhandlung',
    'Ein höflicher Arbeitsplatzdialog über indirektes Zögern und die Verwendung von 〜かねる.',
    [
      'Mir ist bewusst, dass es eine anspruchsvolle Bitte ist, aber wäre es eventuell möglich, den Liefertermin um eine Woche vorzuverlegen?',
      'Wir wissen Ihr Anliegen sehr zu schätzen, doch eine Verkürzung der Frist um eine ganze Woche für sämtliche Posten können wir leider nicht zusagen.',
      'Denn wenn wir die Prüfphase überspringen, besteht die Gefahr, dass stattdessen Qualitätsprobleme auftreten.',
      'Denkbar wäre jedoch eine Lösung, bei der wir lediglich den besonders dringlichen ersten Teil vorab liefern.',
    ],
    [
      [
        'Warum lehnt die Kundenbetreuung eine Verkürzung des gesamten Zeitplans ab?',
        [
          'Das Team befindet sich im Urlaub',
          'Das Überspringen der Prüfphase könnte Qualitätsprobleme nach sich ziehen',
          'Das Budget wurde noch nicht bezahlt',
        ],
        '検証工程を省くと、かえって品質に問題が生じかねないためです begründet die Ablehnung.',
      ],
      [
        'Welche konstruktive Alternative wird vorgeschlagen?',
        [
          'Den Vertrag zu kündigen',
          'Den besonders dringlichen ersten Teil vorab zu liefern',
          'Eine externe Firma zu beauftragen',
        ],
        '優先度の高い前半部分のみ先に納品する形であれば検討できます zeigt den Kompromiss.',
      ],
    ],
  ],
  [
    'read-b21-ex06',
    'Dichte Schlagzeilen und Verwaltungsberichte lesen',
    'Ein kommunaler Forschungsauszug mit komplexen Nominalattributen (における, に関する, をめぐる).',
    [
      'Allerorts schreiten Diskussionen darüber voran, wie Kommunen im Katastrophenfall Informationen verbreiten sollten.',
      'Präzise Hinweise zu Evakuierungswegen rasch bereitzustellen, ist zum Schutz von Menschenleben unverzichtbar.',
      'Zugleich wird jedoch als Problem benannt, dass die Informationswege für ältere und ausländische Bewohner allzu einseitig auf digitale Medien ausgerichtet sind.',
      'Auf Grundlage von Umfrageergebnissen werden daher zunehmend Systeme eingeführt, die Lautsprecherdurchsagen und leicht verständliches Japanisch kombinieren.',
    ],
    [
      [
        'Welche Schwäche aktueller kommunaler Katastrophenwarnungen wird benannt?',
        [
          'Zu starke Abhängigkeit von rein digitalen Kanälen für ältere und ausländische Bewohner',
          'Zu viele gedruckte Flugblätter',
          'Das Fehlen von Warnsirenen',
        ],
        '伝達手段がデジタル媒体だけに偏る課題も指摘されている benennt dieses Defizit.',
      ],
      [
        'Welcher kombinierte Ansatz wird zunehmend eingeführt?',
        [
          'Lautsprecherdurchsagen in Verbindung mit leicht verständlichem Japanisch',
          'Ausschließlich soziale Netzwerke',
          'Kostenpflichtige SMS-Abonnements',
        ],
        '音声放送とやさしい日本語を併用する仕組みが導入されつつある beschreibt die neue Lösung.',
      ],
    ],
  ],
  [
    'read-b21-b24-01',
    'Homeoffice ist nicht für alle gleichermaßen befreiend',
    'Ein arbeitskultureller Kommentar darüber, warum flexible Arbeitsmodelle unterschiedliche Lebensbedingungen berücksichtigen müssen.',
    [
      'Das Homeoffice, das die Belastung durch das Pendeln verringert, wird von vielen Angestellten begrüßt, ist jedoch keineswegs zwangsläufig für jeden Beschäftigten angenehm.',
      'Nicht jeder hat die Möglichkeit, zu Hause ein eigenes Arbeitszimmer einzurichten, und nicht wenige erschöpft es, inmitten familiärer Alltagsgeräusche die Konzentration zu halten.',
      'Andererseits verbessert sich die Zusammenarbeit im Betrieb auch nicht automatisch dadurch, dass man jeden Tag ins Büro fährt.',
      'Von neuen Mitarbeitenden hört man häufig Stimmen wie: „Es ist nicht so, dass man sich nicht über den Bildschirm absprechen könnte, aber kleine Rückfragen lassen sich schwerer stellen.“',
      'Entscheidend dürfte sein, kein starres Modell für alle durchzusetzen, sondern Spielraum für eine Wahl je nach Art der Aufgabe und persönlicher Lebenslage zu bewahren.',
    ],
    [
      [
        'Warum empfinden manche Beschäftigte das Homeoffice laut dem Essay als ermüdend?',
        [
          'Unternehmen verlangen von Homeoffice-Kräften den Kauf teurer Firmenserver',
          'Nicht jeder besitzt ein eigenes Arbeitszimmer, und die Konzentration inmitten von Haushaltsgeräuschen kostet viel Kraft',
          'Bei Arbeitstagen zu Hause wird das Gehalt automatisch gekürzt',
        ],
        '自宅に仕事専用の部屋を確保できる人ばかりではなく、家族の生活音のなかで集中を保つことに疲れる例も少なくない.',
      ],
      [
        'Welche Schwierigkeit berichten Berufseinsteiger bei der Online-Kommunikation?',
        [
          'Videokonferenzen sind für junge Mitarbeitende im ersten Jahr untersagt',
          'Obwohl Absprachen möglich sind, fällt es schwerer, kleine alltägliche Fragen über den Bildschirm zu stellen',
          'Vorgesetzte bestehen für jede Rückfrage auf förmlichen Papierbriefen',
        ],
        '画面越しに相談できないわけでもないが、ちょっとした疑問を尋ねにくい beschreibt diesen Zwiespalt.',
      ],
      [
        'Welchen politischen Ansatz befürwortet der Autor im Fazit?',
        [
          'Einheitliche volle Büroanwesenheit für jedes Team zur Stärkung des Zusammenhalts',
          'Verpflichtendes Homeoffice für alle Abteilungen unabhängig von der Tätigkeit',
          'Wahlspielraum entsprechend der Art der Aufgaben und der persönlichen Umstände zu erhalten',
        ],
        '業務の性質と個人の状況に応じて選べる余地を残すことだろう fasst das Plädoyer zusammen.',
      ],
    ],
  ],
  [
    'read-b21-b24-02',
    'Läden mit reiner Barzahlung in Touristenvierteln neu betrachtet',
    'Eine Verbraucherkolumne über die Gründe, weshalb manche alteingesessenen Familienbetriebe weiterhin nur Bargeld annehmen.',
    [
      'Spaziert man durch die Einkaufsstraßen von Touristenvierteln, trifft man noch heute auf traditionelle Süßwarenläden und kleine Gasthäuser mit dem Aushang „Nur Barzahlung“.',
      'Von außen mag das wirken, als hätten sie den Anschluss an die Zeit verpasst, doch es ist keineswegs so, dass die Inhaber neue Technik pauschal ablehnen.',
      'Für kleine Betriebe, die mit wenigen Kräften günstige Waren verkaufen, stellen Transaktionsgebühren und Wartungskosten der Zahlungsgeräte durchaus eine spürbare Belastung dar.',
      'Zwar besteht durchaus die Möglichkeit, dass elektronische Zahlungen den Umsatz steigern könnten, doch manche Läden möchten auch das kurze Gespräch bewahren, das beim Reichen von Bargeld über die Theke entsteht.',
      'Bequemlichkeit ist nur eine Facette des Alltags; wer die Hintergründe eines Ladens kennt, gewinnt auch auf Reisen einen reicheren Blick.',
    ],
    [
      [
        'Welcher praktische geschäftliche Grund hält manche kleinen Läden bei der Barzahlung?',
        [
          'In Touristenvierteln gibt es keinen Stromanschluss',
          'Transaktionsgebühren und Gerätewartung fallen bei günstigen Waren stark ins Gewicht',
          'Touristen lehnen Kreditkarten grundsätzlich ab',
        ],
        '単価の低い商品を少人数で売る店にとって、決済手数料や機器の維持費は決して小さな負担ではない.',
      ],
      [
        'Welchen menschlichen Faktor schätzen manche Ladenbesitzer neben den Kosten?',
        [
          'Das kurze persönliche Gespräch, das mit dem Austausch von Bargeld einhergeht',
          'Jeden Nachmittag früher schließen zu können',
          'Überhaupt keine Quittungen ausstellen zu müssen',
        ],
        '現金のやり取りを通じた会話を大切にしたいという店もある erklärt dieses Motiv.',
      ],
      [
        'Wie steht der Verfasser insgesamt zu Läden mit reiner Barzahlung?',
        [
          'Sie sollten von den Gemeinden mit Bußgeldern belegt werden',
          'Ihre Umstände zu verstehen bereichert den Blick über bloße Bequemlichkeit hinaus',
          'Bargeld wird im nächsten Jahr vollständig verschwinden',
        ],
        '便利さは暮らしの一面にすぎず、利用者も店の事情を知ることで旅の見方が少し豊かになる.',
      ],
    ],
  ],
  [
    'read-b21-b24-03',
    'Anpassung eines Bauentwurfs nach gestiegenen Holzpreisen',
    'Die Mitteilung eines Architekturbüros, weshalb das Materialbudget für ein öffentliches Bürgerhaus überprüft werden muss.',
    [
      'Infolge des seit vergangenem Herbst anhaltenden Preisanstiegs bei Importholz sehen wir uns gezwungen, Teile der Ausführungsplanung für das Bürgerbegegnungszentrum einer Überprüfung zu unterziehen.',
      'Da ein Baubeginn nach den ursprünglichen Spezifikationen das Gesamtbudget erheblich zu überschreiten droht, vergleichen wir derzeit alternative Baustoffe.',
      'Allerdings hängen Erdbebensicherheit und Wärmedämmstandards unmittelbar mit der Sicherheit der Nutzer zusammen, sodass wir bei diesen Maßstäben keinesfalls Abstriche machen dürfen.',
      'Derzeit führen wir auf Grundlage des Vorschlags, für den Innenausbau Zedernholz aus der eigenen Präfektur zu verwenden, intensive Gespräche mit der Forstgenossenschaft zu Lieferfristen und Haltbarkeit.',
      'In der regulären Sitzung nächste Woche werden wir die überarbeitete Kostenschätzung und den Bauzeitplan vorlegen und bitten weiterhin um Ihre geschätzte fachliche Begleitung.',
    ],
    [
      [
        'Was zwang das Architekturbüro dazu, Teile der Planung für das Bürgerhaus zu überarbeiten?',
        [
          'Ein Mangel an Baukränen',
          'Der seit dem vergangenen Herbst anhaltende starke Anstieg der Preise für Importholz',
          'Der Wunsch nach einem zweiten Untergeschoss',
        ],
        '昨年秋から続く輸入木材の価格高騰により、実施設計について一部見直しを検討せざるを得ない状況となりました.',
      ],
      [
        'Bei welchen beiden Standards betont das Büro, dass keine Kompromisse möglich sind?',
        [
          'Parkplatzbreite und Fassadenfarbe',
          'Erdbebensicherheit und Wärmedämmstandards',
          'Sitzplatzzahl im Café und Deckenhöhe',
        ],
        '耐震性能と断熱基準だけは利用者の安全に直結するため、決して水準を落とすわけにはいきません.',
      ],
      [
        'Über welches Alternativmaterial verhandelt das Büro mit der Forstgenossenschaft?',
        [
          'Recycelte Stahlpaneele',
          'Zedernholz aus der eigenen Präfektur für den Innenausbau',
          'Importierten Bambusparkettboden',
        ],
        '県内産の杉材を内装に活用する案を軸に…林業組合と協議を重ねております.',
      ],
    ],
  ],
  [
    'read-b21-b24-04',
    'Warum Katastrophenübungen auch bei Regen geübt werden sollten',
    'Ein Beitrag zur Katastrophenvorsorge darüber, warum Gemeinden Evakuierungsübungen bei Regen nicht reflexartig absagen sollten.',
    [
      'Örtliche Katastrophenübungen werden bei Regen häufig abgesagt, doch wirkliche Katastrophen ereignen sich nicht unbedingt an klaren Nachmittagen.',
      'Wenn man bei Starkregen oder in der Dunkelheit evakuieren muss, verändern schon die Sicht auf den Boden und der Umgang mit einem Regenschirm die Gehgeschwindigkeit erheblich.',
      'In einem Bezirk, der im vergangenen Jahr bewusst bei leichtem Regen übte, wurden erstmals Stellen entdeckt, an denen Pfützen Rollstühle behinderten.',
      'Selbstverständlich darf man mit Rücksicht auf die Gesundheit der Teilnehmenden niemanden überfordern, doch man kann es sich nicht leisten, Verhalten bei Schlechtwetter völlig ungeprüft zu lassen.',
      'Werden Planübungen in der Turnhalle mit Erkundungen im Freien kombiniert, entsteht eine wetterunabhängige, praxisnahe Vorsorge.',
    ],
    [
      [
        'Welche zuvor unbemerkte Gefahr entdeckte ein Bezirk durch eine Übung im leichten Regen?',
        [
          'Einen verschlossenen Notausgang an der Schule',
          'Stellen, an denen Pfützen das Durchkommen mit Rollstühlen erschwerten',
          'Leere Batterien in der Ortslautsprecheranlage',
        ],
        '水たまりで車椅子が通りにくい箇所が初めて発見された schildert diese Erkenntnis.',
      ],
      [
        'Warum dürfen Gemeinden Schlechtwetter-Szenarien laut Autor nicht außer Acht lassen?',
        [
          'Weil echte Katastrophen nicht auf sonnige Nachmittage warten und Regen sowie Dunkelheit die Fortbewegung drastisch verändern',
          'Weil Regenübungen monatlich gesetzlich vorgeschrieben sind',
          'Weil Außenausrüstung für die Garantie bei Regen getestet werden muss',
        ],
        '実際の災害は晴れた昼間に起きるとは限らない und 視界や傘の扱い方ひとつで移動速度は大きく変わる.',
      ],
      [
        'Welche sinnvolle Kombination schlägt der Beitrag für sichere Vorbereitung auf Schlechtwetter vor?',
        [
          'Alle Übungen im Freien durch Videovorträge zu ersetzen',
          'Planübungen in der Turnhalle mit Streckenbegehungen im Freien zu verbinden',
          'Übungen ausschließlich in winterlichen Schneestürmen abzuhalten',
        ],
        '体育館での図上訓練と屋外点検を組み合わせることで nennt die empfohlene Verbindung.',
      ],
    ],
  ],
  [
    'read-b21-b24-05',
    'Erläuterung einer Verzögerung bei der Sanierung einer regionalen Eisenbahnbrücke',
    'Eine öffentliche Mitteilung einer Regionalbahn, warum die Verstärkung einer Flussbrücke drei Wochen länger dauert.',
    [
      'Vielen Dank, dass Sie die Yamakawa-Bahn regelmäßig nutzen. Hiermit möchten wir Sie über die laufenden Instandsetzungsarbeiten an der Eisenbrücke Nr. 1 informieren.',
      'Eine eingehende Prüfung der Brückenpfeiler hat ergeben, dass die Korrosion im Inneren weiter fortgeschritten ist als ursprünglich angenommen.',
      'Da eine Wiederaufnahme des Betriebs nach bloßen Notmaßnahmen die Gefahr birgt, dass die Sicherheit während der Regenzeit bei Hochwasser beeinträchtigt wird, haben wir uns entschlossen, das Bauwerk von Grund auf zu verstärken.',
      'Infolgedessen verzögert sich die vollständige Wiedereröffnung der Strecke voraussichtlich um drei Wochen auf den 20. Juni. Für die Unannehmlichkeiten für Schülerinnen, Schüler und Berufspendler bitten wir aufrichtig um Entschuldigung.',
      'Während der Bauzeit erhöhen wir die Taktung der Ersatzbusse zu den Hauptverkehrszeiten morgens und abends und verlängern die Gültigkeit von Zeitkarten kostenfrei; wenden Sie sich dazu bitte an die Bahnhofsschalter.',
    ],
    [
      [
        'Warum beschloss die Bahngesellschaft, die Brückensanierung um drei Wochen zu verlängern?',
        [
          'Starker Schneefall hatte die Baukräne beschädigt',
          'Die Inspektion zeigte tiefere innere Korrosion an den Pfeilern, sodass vor dem Regenzeit-Hochwasser das Fundament verstärkt werden muss',
          'Die Stadtverwaltung wünschte einen neuen Bahnsteig',
        ],
        '内部の腐食が進んでいることが判明 und 梅雨の増水期に安全性が損なわれるおそれがあるため、基礎部分から補強を行う判断に至りました.',
      ],
      [
        'Wann soll der Gesamtbetrieb nun voraussichtlich wieder aufgenommen werden?',
        ['Am 30. Mai', 'Am 20. Juni', 'Am 15. Juli'],
        '六月二十日となる見込みです nennt das neue Datum.',
      ],
      [
        'Welche Ausgleichs- und Hilfsmaßnahmen werden für Pendler angeboten?',
        [
          'Mehr Ersatzbusse zu den Hauptverkehrszeiten und kostenlose Verlängerung von Zeitkarten',
          'Halbpreis-Taxigutscheine für alle Anwohner',
          'Kostenloser Fahrradverleih an jeder Brücke',
        ],
        '代行バスの本数を朝夕に増便し、定期券の有効期間も無料で延長いたします.',
      ],
    ],
  ],
  [
    'read-b21-b24-06',
    'Ein ruhiges Gespräch vor der Entscheidung für das Masterstudium',
    'Eine Studentin im letzten Bachelorjahr bittet ihre Seminarprofessorin um offenen Rat zwischen Jobzusage und Forschung.',
    [
      'Frau Professor, ich hätte gern Ihren Rat zu meinem weiteren Weg. Ich habe zwar eine Stellenzusage von einem Privatunternehmen erhalten, aber beim Schreiben meiner Abschlussarbeit ist mein Wunsch, weiter zu forschen, sehr stark geworden.',
      'Verstehe. Wenn man sich tatsächlich mit Primärquellen auseinandersetzt, tauchen eben immer wieder Fragen auf, die man am Anfang gar nicht gesehen hat.',
      'Ja. Wenn ich allerdings an zwei Jahre Studiengebühren und Lebenshaltungskosten denke, bin ich unsicher, ob ich so etwas allein aus dem Bauch heraus entscheiden sollte.',
      'Sie denken also schon sehr realistisch darüber nach. Da es auch Stipendien und Zugangswege für Berufstätige gibt, müssen Sie sich vielleicht gar nicht sofort auf ein Entweder-oder festlegen.',
      'An die Möglichkeit, erst ein paar Jahre Praxiserfahrung zu sammeln und dann in die Forschung zurückzukehren, hatte ich gar nicht gedacht. Ich sehe mir die Zulassungsrichtlinien an und überdenke meinen Plan noch einmal in Ruhe.',
    ],
    [
      [
        'Vor welchem Dilemma steht die Studentin im Abschlussjahr?',
        [
          'Sie hat ihre Abschlussarbeit nicht rechtzeitig fertiggestellt',
          'Sie hat bereits eine Jobzusage, doch das Schreiben der Arbeit hat ihren starken Wunsch nach weiterer Forschung geweckt',
          'Sie muss sich zwischen zwei verschiedenen Unternehmen entscheiden',
        ],
        '民間企業から内定をいただいたのですが、卒業論文を書くうちに研究を続けたい気持ちが強くなってしまいました.',
      ],
      [
        'Welche praktische Sorge lässt die Studentin vor einem sofortigen Masterstudium zögern?',
        [
          'Zwei Jahre Studiengebühren und Lebenshaltungskosten',
          'Ein Umzug zum Studium ins Ausland',
          'Das Fehlen einer Betreuerin für die Arbeit',
        ],
        '二年間の学費や生活費を考えると、勢いだけで決めてよいものかどうか迷っています.',
      ],
      [
        'Auf welche neue Möglichkeit macht die Professorin die Studentin aufmerksam?',
        [
          'Stipendien und einen späteren Einstieg ins Aufbaustudium als Berufstätige',
          'Den Verzicht auf die Pflicht zur Abschlussarbeit',
          'Ein unbezahltes Urlaubssemester',
        ],
        '奨学金や社会人入試という道もありますから und 数年実務を経験してから研究に戻るという選択肢.',
      ],
    ],
  ],
  [
    'read-b21-b24-07',
    'Voraussetzungen für die Wiederbelebung brachliegender Reisterrassen',
    'Ein landwirtschaftlicher Bericht darüber, wie Bergdörfer mit städtischen Helfern zusammenarbeiten, um Reisterrassen zu erhalten.',
    [
      'Reisterrassen an Berghängen bieten nicht nur ein eindrucksvolles Landschaftsbild, sondern speichern auch Regenwasser und tragen dazu bei, Erdrutsche zu verhindern.',
      'Da große Landmaschinen die schmalen Parzellen jedoch kaum befahren können, stoßen die örtlichen Bauern bei Mahd und Kanalpflege allein an ihre Grenzen.',
      'Zwar nehmen Initiativen zu, die Mitmach-Gäste aus Städten gewinnen, doch solange es bei einmaligen Veranstaltungen bleibt, entsteht daraus keine nachhaltige Erhaltung.',
      'Manche weisen zudem darauf hin, dass bereits eine verlässliche Abnahme der Reisernte zu fairen Preisen die Grundlage dafür schaffe, dass jüngere Landwirte einsteigen.',
      'Wenn Menschen von außerhalb einem Patenschaftsmodell beitreten, wächst die Erwartung, dass sie nicht nur zur Pflanzzeit erscheinen, sondern eine Beziehung zum Dorfleben über das ganze Jahr hinweg aufbauen.',
    ],
    [
      [
        'Welche ökologische Funktion erfüllen Reisterrassen neben ihrer landschaftlichen Schönheit?',
        [
          'Sie erzeugen Windstrom',
          'Sie speichern Regenwasser und helfen, Erdrutsche zu verhindern',
          'Sie filtern Meersalz aus Küstenwinden',
        ],
        '雨水を蓄えて土砂災害を防ぐ役割も担っている benennt diese Schutzfunktion.',
      ],
      [
        'Warum fällt es den örtlichen Bauern schwer, die Terrassen allein instand zu halten?',
        [
          'Große Landmaschinen kommen kaum in die schmalen Parzellen',
          'Reis wächst in Berglagen nicht mehr',
          'Die Bewässerungskanäle wurden gesetzlich geschlossen',
        ],
        '大型の農業機械が入りにくいため、地元の農家だけで草刈りや水路の管理を続けるのは限界に近い.',
      ],
      [
        'Welche wirtschaftliche Bedingung könnte junge Landwirte zur Pflege der Terrassen bewegen?',
        [
          'Das Land an Ferienhotels zu verkaufen',
          'Den geernteten Reis dauerhaft zu angemessenen Preisen abzunehmen',
          'Reis durch importierte Obstbäume zu ersetzen',
        ],
        '収穫した米が適正な価格で継続的に買い取られさえすれば、若手の担い手が参入する基盤が生まれる.',
      ],
    ],
  ],
  [
    'read-b21-b24-08',
    'Prüfung der Nutzungsbedingungen für ein Benefizkonzert',
    'Eine E-Mail aus dem Organisationsteam mit den wichtigsten Punkten aus dem Mietvertrag eines städtischen Konzertsaals.',
    [
      'Liebe Mitglieder des Organisationskomitees, ich habe die Nutzungsbedingungen des Musiksaals für unser Benefizkonzert im kommenden Monat geprüft und teile hier die wichtigsten Punkte mit.',
      'Gemäß den Vorschriften dürfen Fahrzeuge zur Instrumentenanlieferung nur dann in die Tiefgarage einfahren, wenn ihre Kennzeichen vorab gemeldet wurden.',
      'Darüber hinaus sind Foto- und Tonaufnahmen im Zuschauerraum ausschließlich der vom Veranstalter benannten Dokumentationskraft gestattet; je nach Situation kann das Saalpersonal auch während des Konzerts eingreifen.',
      'Da wir eine öffentliche Einrichtung anmieten, tragen wir die Verantwortung, Bühne und Künstlergarderoben bis zum Räumungszeitpunkt um 21:00 Uhr in den ursprünglichen Zustand zurückzuversetzen und zu übergeben.',
      'Ich möchte die Fahrzeugdaten der Auftretenden bis diesen Donnerstag zusammentragen und bitte daher alle Bereichsverantwortlichen um Rückmeldung.',
    ],
    [
      [
        'Was ist erforderlich, damit Lieferfahrzeuge für Instrumente in die Tiefgarage einfahren dürfen?',
        [
          'Eine Barzahlung an der Schranke',
          'Die vorherige Anmeldung ihrer Fahrzeugkennzeichen',
          'Eine Ankunft vor 6:00 Uhr morgens',
        ],
        '事前に車両番号を届け出ない限り、地下駐車場へ進入できない規定になっております.',
      ],
      [
        'Wer darf im Konzertsaal fotografieren oder Tonaufnahmen machen?',
        [
          'Jeder Zuschauer in der letzten Reihe',
          'Ausschließlich die vom Veranstalter benannte offizielle Dokumentationskraft',
          'Angehörige der Musiker ohne Blitzlicht',
        ],
        '主催者が指定した記録係に限られ legt die Einschränkung fest.',
      ],
      [
        'Was muss das Komitee bis 21:00 Uhr abgeschlossen haben?',
        [
          'Den Versand von Spendenquittungen per Post',
          'Die Wiederherstellung des ursprünglichen Zustands von Bühne und Garderoben sowie die Übergabe',
          'Die Vorspiele für das Konzert im nächsten Jahr',
        ],
        '退館時刻の午後九時までに舞台と楽屋を原状回復して引き渡す責任があります.',
      ],
    ],
  ],
  [
    'read-b21-b24-09',
    'Auch nach der Sanierung behielt das öffentliche Badehaus sein Wandbild',
    'Ein Stadtteilbericht über ein Tokioter Sentō aus den 1960er Jahren, das modernisiert wurde, ohne sein gemaltes Fuji-Wandbild aufzugeben.',
    [
      'Obwohl heute die große Mehrheit der Haushalte ein eigenes Bad besitzt, herrscht im „Matsu-no-Yu“ in einer Ecke der Altstadt jeden Abend reges Treiben aus Stammgästen und jungen Besuchern.',
      'Zwar wurden vor drei Jahren die veralteten Leitungen und der Umkleidebereich vollständig erneuert, doch das Fuji-Wandbild an der Stirnseite der Badehalle ließ man eigens von einem Malermeister neu ausführen.',
      'Selbst mit einer modisch schicken Inneneinrichtung, so meinte der Inhaber in dritter Generation, würde das Sentō seine Seele verlieren, wenn jene Landschaft verschwände, die sechzig Jahre lang die Erinnerungen des Viertels begleitet hat.',
      'Zugleich vergaß man nicht die Rücksicht auf Erstbesucher: Man brachte Badeanleitungen auf Englisch und Koreanisch an und richtete eine kleine Leseecke zum Ausruhen nach dem Bad ein.',
      'Die Haltung, überholte Technik beherzt zu modernisieren und bewahrenswerte Anblicke liebevoll zu schützen, schafft Verbundenheit über Generationen hinweg.',
    ],
    [
      [
        'Welches Element wollte der Inhaber in dritter Generation während der Vollsanierung unbedingt erhalten?',
        [
          'Die ursprünglichen Wasserrohre aus den 1960er Jahren',
          'Das handgemalte Fuji-Wandbild an der Rückwand der Badehalle',
          'Das hölzerne Kassenhäuschen im Außenbereich',
        ],
        '浴室奥の富士山のペンキ絵だけは職人に依頼して描き直してもらった.',
      ],
      [
        'Welche Neuerungen wurden eingeführt, um Erstbesucher und internationale Gäste willkommen zu heißen?',
        [
          'Ein privates Schwimmbecken und eine Sauna-Mitgliedschaft',
          'Badeanleitungen auf Englisch und Koreanisch sowie eine kleine Leseecke nach dem Bad',
          'Einen automatisierten 24-Stunden-Einlass',
        ],
        '英語や韓国語の入浴案内を設けたり、湯上がりに休める小さな図書コーナーを併設したり.',
      ],
      [
        'Welche Lehre zieht der Autor aus dem Erfolg des „Matsu-no-Yu“?',
        [
          'Praktische Anlagen zu modernisieren und zugleich geschätztes visuelles Erbe zu bewahren, fördert generationenübergreifende Stammkundschaft',
          'Traditionelle Nachbarschaftsbäder sollten niemals Leitungen oder Innenräume sanieren, um authentisch zu bleiben',
          'Traditionelle Bauelemente vollständig durch angesagte minimalistische Einrichtung zu ersetzen, garantiert verlässlich höhere Tourismuseinnahmen',
        ],
        '変えるべき設備は大胆に更新し、残すべき景色を丁寧に守る姿勢が、世代を越えた愛着を生んでいる.',
      ],
    ],
  ],
  [
    'read-b21-b24-10',
    'Warum Schnelligkeit allein beim medizinischen Dolmetschen nicht reicht',
    'Ein Fachbeitrag über die oft übersehenen ethischen Anforderungen an Krankenhausdolmetscher.',
    [
      'Selbst wenn jemand zwei Sprachen fließend spricht, befähigt das allein noch längst nicht dazu, als medizinischer Dolmetscher zu arbeiten.',
      'Im Behandlungszimmer müssen Art der Schmerzen und Medikamentenhistorie exakt wiedergegeben werden; schon ein einziger falsch übersetzter Fachbegriff kann den Behandlungsplan beeinträchtigen.',
      'Ein verunsicherter Patient ist gar nicht in der Verfassung, medizinische Begriffe ruhig zu ordnen, und nicht selten stockt er oder springt in seiner Schilderung zeitlich hin und her.',
      'Deshalb übersetzen erfahrene Dolmetscher die Erläuterungen der Ärztin nicht bloß zügig, sondern achten ebenso auf das richtige Timing und kleine Pausen, um zu prüfen, ob der Patient wirklich alles verstanden hat.',
      'In einer zunehmend multikulturellen Gesellschaft darf man die Ausbildung medizinischer Dolmetscher und den Aufbau fairer Vergütungsstrukturen als dringende Aufgabe bezeichnen.',
    ],
    [
      [
        'Warum reicht gewöhnliche Zweisprachigkeit für medizinisches Dolmetschen nicht aus?',
        [
          'Krankenhäuser erlauben ausschließlich Ärzten das Übersetzen',
          'Schon ein falsch übersetzter Begriff zu Schmerzen oder Medikamenten kann Behandlungsentscheidungen beeinflussen',
          'Medizinisches Dolmetschen findet nur schriftlich statt',
        ],
        '訳語を一つ誤るだけで治療方針に影響が及びかねない verdeutlicht das Risiko.',
      ],
      [
        'Worauf achten erfahrene medizinische Dolmetscher neben Schnelligkeit besonders?',
        [
          'Auf angemessene Pausen, um sicherzustellen, dass der Patient die Erklärung tatsächlich verstanden hat',
          'Auf persönliche Tipps zu Hausmitteln',
          'Darauf, den gesamten Termin in zwei Sätzen zusammenzufassen',
        ],
        '患者が理解できたか確認する間合いを大切にする beschreibt diese Kompetenz.',
      ],
      [
        'Welche strukturellen Aufgaben nennt der Artikel als dringend?',
        [
          'Menschliche Dolmetscher durch Taschenwörterbücher zu ersetzen',
          'Die Ausbildung medizinischer Dolmetscher und den Aufbau angemessener Vergütungsmodelle',
          'Von jedem Patienten Kenntnisse in medizinischem Latein zu verlangen',
        ],
        '医療通訳の養成と適正な報酬体系の整備は急務と言える.',
      ],
    ],
  ],
  [
    'read-b21-b24-11',
    'Wie ein einziger Sturm die Evakuierungskarte einer Küstenstadt veränderte',
    'Eine kommunale Fallstudie darüber, wie eine unerwartete Sturmflut eine Stadt zur Neugestaltung ihrer Gefahrenkarten bewegte.',
    [
      'Als vor fünf Jahren während eines Taifuns Flut und Sturm zusammenfielen und eine unerwartete Sturmflut Teile der Innenstadt erreichte, entschloss sich die Stadt zu einer grundlegenden Überarbeitung ihres Katastrophenschutzplans.',
      'Damals fuhren manche Einwohner in übergroßer Hast, schnell zu fliehen, mit dem Auto in überflutungsgefährdete Unterführungen und blieben stecken.',
      'Wiederholte Befragungen der Bürgerschaft brachten zutage, dass die bisherige Karte zu kleinteilig bedruckt war und Höhenunterschiede nicht intuitiv erkennen ließ.',
      'Auf der neu erstellten Karte sind Gefahrenzonen nun nicht nur farblich markiert; auch an Strommasten wurden Schilder angebracht, die die Höhe über dem Meeresspiegel und die Fluchtrichtung anzeigen.',
      'Statt es beim Verteilen von Papierbroschüren zu belassen, die Informationen direkt in das Stadtbild einzubinden – dieser Ansatz verändert das Bewusstsein der Bevölkerung spürbar.',
    ],
    [
      [
        'Welcher gefährliche Fehler unterlief einigen Bewohnern bei der eiligen Flucht vor fünf Jahren?',
        [
          'Sie vergaßen ihre Hausschlüssel',
          'Sie fuhren in überflutungsgefährdete Unterführungen und blieben stecken',
          'Sie kletterten auf instabile Holzdächer',
        ],
        '早く逃げようと焦るあまり、浸水しやすい地下道へ車で進入して動けなくなった住民もいた.',
      ],
      [
        'Welche Schwäche deckten die Bürgerbefragungen bei der alten Gefahrenkarte auf?',
        [
          'Sie war nur auf Englisch erhältlich',
          'Die Schrift war zu klein und Höhenunterschiede ließen sich nicht intuitiv erfassen',
          'Sie verzeichnete Notunterkünfte in der falschen Präfektur',
        ],
        '従来の地図は文字が細かく、標高の違いが直感的に分かりにくいという課題が浮かび上がった.',
      ],
      [
        'Wie integrierte die Stadt Evakuierungsinformationen unmittelbar ins Straßenbild?',
        [
          'Durch Schilder mit Höhenangaben und Fluchtrichtung an Strommasten',
          'Durch gelbe Fahrbahnmarkierungen auf sämtlichen Straßen',
          'Durch Lautsprecher in privaten Wohnhäusern',
        ],
        '電柱にも海面からの高さと避難方向を示す標識が設置された nennt diese Maßnahme.',
      ],
    ],
  ],
  [
    'read-b21-b24-12',
    'Von Grundschulkindern bis zu Ruheständlern: Die Strahlkraft eines Bürgerchors',
    'Ein Porträt aus einem Gemeindebrief über einen generationenübergreifenden Chor, der wöchentlich im Bürgerhaus probt.',
    [
      'Jeden Samstagnachmittag hallen kraftvolle Gesangsstimmen aus dem Musikraum des Bürgerhauses.',
      'In diesem Chor singen sechzig Mitglieder aller Altersgruppen mit – angefangen bei Grundschulkindern über Berufstätige bis hin zu Seniorinnen und Senioren im Ruhestand.',
      'Das Repertoire beschränkt sich nicht auf japanische Schullieder, sondern reicht abwechslungsreich von Filmmusik bis zu Volksliedern in fremden Sprachen.',
      'Dirigent Okada, der die Gruppe seit ihrer Gründung vor fünfzehn Jahren leitet, lächelt und sagt: „Wichtiger als Perfektion ist es, aufeinander zu hören.“',
      'Das regelmäßige Jahresendkonzert ist zugleich zu einem geschätzten Treffpunkt geworden, an dem Nachbarn einander begegnen und im Gespräch bleiben.',
    ],
    [
      [
        'Wer singt in diesem Bürgerchor mit?',
        [
          'Ausschließlich Absolventen von Musikhochschulen',
          'Sechzig Mitglieder von Grundschulkindern über Berufstätige bis zu Ruheständlern',
          'Nur Lehrkräfte örtlicher Schulen',
        ],
        '小学生をはじめ会社員や退職後の高齢者まで、幅広い世代の六十名が参加しています.',
      ],
      [
        'Welche Arten von Liedern führt der Chor auf?',
        [
          'Japanische Schullieder, Filmmusik und fremdsprachige Volkslieder',
          'Ausschließlich klassische geistliche Chormusik',
          'Nur Eigenkompositionen des Bürgermeisters',
        ],
        '日本の唱歌に限らず、映画音楽や外国語の民謡まで多彩に取り上げられています.',
      ],
      [
        'Worauf legt Dirigent Okada im Chor den größten Wert?',
        [
          'Landesweite Wettbewerbe zu gewinnen',
          'Aufmerksam auf die Stimmen der anderen zu hören',
          'Jede Partitur ohne Noten auswendig zu singen',
        ],
        '上手さより互いの声を聴き合うことが一番 drückt seine Haltung aus.',
      ],
    ],
  ],
  [
    'read-b21-b24-13',
    'Warum das Hausmeister- und Reinigungsteam beim Bibliotheksumbau mit am Tisch saß',
    'Ein kommunaler Projektbericht darüber, wie die Einbindung von Betriebs- und Reinigungspersonal kostspielige Planungsfehler verhinderte.',
    [
      'Bei der Sanierungsplanung der Zentralbibliothek saßen nicht nur Architekten und Bibliothekare, sondern von den ersten Sitzungen an auch die Reinigungs- und Haustechnikteams mit am Tisch, die das Gebäude täglich am Laufen halten.',
      'Die ersten Baupläne sahen vor, große Leuchten in ein hohes Atrium zu hängen; das Personal wies jedoch darauf hin, dass schon für einen Lampenwechsel ein Gerüst nötig würde und die Unterhaltskosten stark stiegen.',
      'Weil man die Hinweise aus der Praxis aufgriff, verkürzte sich nicht nur die tägliche Reinigungszeit, sondern auch die Wegeführung wurde für die Bibliotheksgäste erheblich übersichtlicher.',
      'Im Laufe eines Jahres des Austauschs zeigte sich, dass ansprechende Architektur und dauerhafte Pflegeleichtigkeit keine Gegensätze sind, sondern sehr wohl miteinander vereinbar sind.',
      'Die Stadt plant daher, die frühzeitige Einbindung des Betriebspersonals künftig als festen Schritt bei Sanierungen weiterer öffentlicher Gebäude zu verankern.',
    ],
    [
      [
        'Welchen versteckten Kostentreiber entdeckte das Hauspersonal in den ersten Bauplänen?',
        [
          'Die Bücherregale waren für Bilderbücher zu schmal',
          'Große Hängeleuchten im hohen Atrium hätten für jeden Lampenwechsel ein Gerüst erfordert und die Unterhaltskosten erhöht',
          'Das Dach war für Solarmodule nicht tragfähig',
        ],
        '電球交換に足場が必要になり維持費が膨らむことが指摘された.',
      ],
      [
        'Welcher doppelte Nutzen ergab sich aus der Berücksichtigung der Praxishinweise?',
        [
          'Kürzere Reinigungszeiten und eine deutlich klarere Wegeführung für die Besucher',
          'Längere Abendöffnungszeiten und kostenlose Getränke im Café',
          'Niedrigere Buchanschaffungskosten und mehr Parkplätze',
        ],
        '清掃の作業時間が短縮されたばかりか、利用者にとっての動線も格段に分かりやすくなった.',
      ],
      [
        'Was plant die Stadt aufgrund dieser Erfahrung für die Zukunft?',
        [
          'Alle öffentlichen Bauprojekte ins Ausland zu vergeben',
          'Die Perspektive des Betriebspersonals künftig standardmäßig in Sanierungen öffentlicher Gebäude einzubeziehen',
          'In Schulen grundsätzlich auf Atrien zu verzichten',
        ],
        '他の公共施設の改修でも管理現場の視点を組み込む手順を標準化する方針である.',
      ],
    ],
  ],
  [
    'read-b21-b24-14',
    'Sanierungskosten und historischer Wert alter Bahnhöfe im Vergleich',
    'Ein Regionalzeitungs-Kommentar zur Frage, ob ein neunzig Jahre alter Holzbahnhof instand gesetzt oder neu gebaut werden soll.',
    [
      'Über die Zukunft des neunzig Jahre alten Holzbahnhofs wird weiterhin gerungen: Soll man ihn erdbebensicher ertüchtigen und erhalten oder durch einen funktionalen Neubau ersetzen?',
      'Gegenüber einem Neubau fallen bei Erhalt und Restaurierung zwar meist höhere laufende Unterhaltskosten an; ist das Gebäude jedoch erst einmal abgerissen, kehrt dieses vertraute Gesicht der Stadt nie wieder zurück.',
      'Die Stimmen für den Erhalt entspringen weniger bloßer Nostalgie als vielmehr einer Überzeugung, die den Stolz der Gemeinde und das Potenzial als Kultur- und Tourismusgut im Blick hat.',
      'Selbstverständlich ist es für ältere Menschen und Rollstuhlnutzende allemal besser, schwellenlose Durchgänge und einen gepflegten Warteraum bereitzustellen.',
      'Ein Mittelweg, der alte Dachbalken und Fassade bewahrt und zugleich das Innere barrierefrei gestaltet, dürfte die Lösung sein, die bei den meisten Bürgern auf Zustimmung stößt.',
    ],
    [
      [
        'Wie ordnet der Kommentar jene Bürger ein, die sich für den Erhalt des Holzbahnhofs einsetzen?',
        [
          'Als Gegner moderner Bahnreisen',
          'Als Befürworter, die über Nostalgie hinaus den Stolz des Ortes und das touristische Potenzial im Blick haben',
          'Als Kritiker, die Barrierefreiheit aus Kostengründen ablehnen',
        ],
        '単なる懐古趣味というより、町の誇りや観光資源としての可能性を見据えた主張である.',
      ],
      [
        'Welche praktischen Verbesserungen erkennt der Kommentar als notwendig an?',
        [
          'Schwellenlose Wege und einen sauberen Warteraum für Ältere und Rollstuhlnutzende',
          'Ein größeres Einkaufszentrum im Obergeschoss',
          'Schnellere Hochgeschwindigkeitsgleise mitten durch den Ort',
        ],
        '高齢者や車椅子利用者のために、段差のない通路や清潔な待合室を整えるに越したことはない.',
      ],
      [
        'Welchen Kompromiss empfiehlt der Beitrag?',
        [
          'Den Bahnhof in ein Museum einer anderen Stadt zu versetzen',
          'Historische Balken und Außenansicht zu bewahren und das Innere barrierefrei umzubauen',
          'Zwei Bahnhöfe direkt nebeneinander zu errichten',
        ],
        '古い梁や外観を活かしながら内部をバリアフリー化する折衷案.',
      ],
    ],
  ],
  [
    'read-b21-b24-15',
    'Gedruckte Fahrpläne und Verbindungs-Apps auf Gebirgsstrecken im Vergleich',
    'Ein Reisebericht nach einer Fahrt mit Regionalzügen durch das nördliche Tōhoku-Gebirge.',
    [
      'Auf meinem täglichen Arbeitsweg verlasse ich mich vollkommen auf Verbindungs-Apps, doch bei meiner jüngsten Alleinreise durch Tōhoku habe ich mir nach vielen Jahren wieder einen gedruckten Taschenfahrplan gekauft.',
      'Während eine App augenblicklich die kürzeste Route anzeigt, liegt der Reiz des gedruckten Fahrplans darin, den Takt der gesamten Strecke auf einen Blick zu erfassen.',
      'Auf Bergabschnitten ist der Mobilfunkempfang mitunter schwach – und es gibt kaum etwas Schöneres, als beim Umblättern der Seiten Abstecher zu ersinnen und sich zu denken: „Steigen wir an diesem Bahnhof doch einfach für eine Stunde aus.“',
      'Obwohl die Züge eher selten fahren, waren Anschlussbusse und Ausflugszüge bis ins Detail verzeichnet, sodass sogar der Lebensrhythmus der Region spürbar wurde.',
      'Ich habe die Freude daran entdeckt, je nach Anlass das passende Werkzeug zu wählen: die App für den effizienten Alltag und Papier für Reisen voller unerwarteter Begegnungen.',
    ],
    [
      [
        'Welchen Vorteil des gedruckten Fahrplans hebt der Reisende gegenüber der App hervor?',
        [
          'Er bucht Fahrkarten automatisch online',
          'Er zeigt den Verlauf der gesamten Strecke auf einen Blick und regt zu spontanen Abstechern an',
          'Er sagt Wetterverspätungen in Echtzeit voraus',
        ],
        '紙の時刻表は路線全体の流れを一覧できるのが魅力です und 寄り道を考える時間ほど楽しいものはありません.',
      ],
      [
        'Welches praktische Problem trat auf den Bergabschnitten auf?',
        [
          'Der Mobilfunkempfang war stellenweise schwach',
          'Die Bahnhöfe verkauften keine Papierfahrkarten',
          'Die Züge fuhren zu schnell, um Bahnhofsschilder zu lesen',
        ],
        '山間部の区間では電波が届きにくいこともあります benennt dieses Problem.',
      ],
      [
        'Zu welchem Fazit gelangt der Verfasser über Apps und gedruckte Fahrpläne?',
        [
          'Verbindungs-Apps sollten vor Reisen gelöscht werden',
          'Jedes Werkzeug hat seine Stärke – Apps für effiziente Werktage, Papier für entspanntes Reisen',
          'Gedruckte Fahrpläne nützen nur Zugbegleitern',
        ],
        '効率よく移動したい平日と、偶然の出会いを味わいたい旅とで、道具を使い分ける楽しみを知りました.',
      ],
    ],
  ],
  [
    'read-b21-b24-16',
    'Ein erweitertes Sponsoring-Angebot höflich ablehnen',
    'Die Leitung einer Kulturstiftung lehnt den Vorschlag einer Eventagentur zur Verdreifachung des Sponsoring-Budgets diplomatisch ab.',
    [
      'Für das diesjährige Musikfestival könnten wir, sofern Sie das Sonder-Sponsoringpaket buchen, am Haupteingang ein großes Banner Ihrer Stiftung anbringen. Dürften wir Ihnen das ans Herz legen?',
      'Vielen Dank für dieses ausgesprochen reizvolle Angebot. So verlockend Ihr Vorschlag ist, unser diesjähriges Öffentlichkeitsbudget ist bereits vollständig verplant, sodass wir einer Aufstockung leider nicht entsprechen können.',
      'Ich verstehe. Gäbe es denn Spielraum für eine interne Abstimmung, falls wir eine Partnerstufe zum halben Betrag anbieten würden?',
      'Vielen Dank für Ihr Entgegenkommen. Allerdings können wir die Fördermittel für andere örtliche Initiativen nicht kürzen; daher wären wir dankbar, wenn wir es in diesem Jahr wie bisher bei der Anzeige im Programmheft belassen könnten.',
      'Sehr gern, ich habe verstanden. Da Sie uns bereits seit vielen Jahren unterstützen, verfahren wir für diesmal im gewohnten Rahmen. Sobald die Pläne für das kommende Jahr stehen, melden wir uns rechtzeitig wieder bei Ihnen.',
    ],
    [
      [
        'Warum lehnt die Stiftungsleitung das Sonder-Sponsoringpaket ab?',
        [
          'Die Musikrichtung des Festivals sagt der Stiftung nicht zu',
          'Das diesjährige Öffentlichkeitsbudget ist bereits vollständig vergeben',
          'Die Stiftung wird im kommenden Monat aufgelöst',
        ],
        '今年度の広報予算はすでに配分が決まっておりまして、増額にはお応えしかねます.',
      ],
      [
        'Warum lehnt sie auch die halb so teure Partnerstufe ab?',
        [
          'Weil sie die zugesagten Fördermittel für andere regionale Initiativen nicht kürzen kann',
          'Weil das Banner zu klein wäre',
          'Weil die Agentur eine gesetzliche Frist versäumt hat',
        ],
        '他の地域団体への助成を削るわけにはまいりませんので zieht die klare Grenze.',
      ],
      [
        'Worauf einigen sich beide Seiten für dieses Jahr?',
        [
          'Die Zusammenarbeit vollständig zu beenden',
          'Wie gewohnt per Programmheftanzeige zu unterstützen und im nächsten Jahr früher zu sprechen',
          'Ein Banner mit einem anderen Sponsor zu teilen',
        ],
        '従来通りのプログラム広告での協力 und 来年度の企画がまとまり次第、またお早めにご案内いたします.',
      ],
    ],
  ],
  [
    'read-b21-b24-17',
    'Behutsames Feedback zum Berichtsentwurf einer Kollegin',
    'Ein erfahrener Analyst schickt vor einer Kundenpräsentation konstruktive Änderungsvorschläge per E-Mail.',
    [
      'Liebe Frau Kimura, ich habe Ihren Entwurf des Berichts zur Kundenzufriedenheit durchgesehen. Herzlichen Dank, dass Sie eine so große Zahl an Rückmeldungen in kurzer Zeit so sorgfältig ausgewertet haben.',
      'Der Gesamtaufbau ist ausgesprochen klar; lediglich bei der Formulierung der Schlussfolgerung auf Seite drei fragte ich mich, ob sie nicht ein wenig zu pauschal klingen könnte.',
      'Da die Anzahl der Antworten je nach Region stark schwankt, könnte der Satz „Insgesamt nimmt die Unzufriedenheit zu“ beim Auftraggeber leicht zu Missverständnissen führen.',
      'Wie wäre es, die Aussage etwa so umzuformulieren: „In einzelnen Regionen fallen Wünsche nach schnellerer Zustellung besonders ins Gewicht“?',
      'Die Übersichtlichkeit der Diagramme ist hervorragend; wenn wir noch diesen einen Punkt nachjustieren, schaffen wir die morgige Abgabe problemlos. Sollen wir heute Nachmittag zehn Minuten gemeinsam darüberschauen?',
    ],
    [
      [
        'Welchen konkreten Vorbehalt äußert der Analyst zu Seite drei?',
        [
          'Die Diagramme enthalten Rechenfehler',
          'Die Formulierung der Schlussfolgerung wirkt angesichts ungleich verteilter regionaler Antworten zu pauschal',
          'Auf Seite drei fehlt die Überschrift',
        ],
        '回答数が地域によって偏っているため…断定的に響くのではないか…誤解を与えかねません.',
      ],
      [
        'Wie schlägt der Analyst vor, die Aussage zu überarbeiten?',
        [
          'Den Schlussteil komplett zu streichen',
          'Genauer darzustellen, dass Wünsche nach schnellerer Lieferung in bestimmten Regionen hervorstechen',
          'Fünf weitere Seiten mit Rohtabellen anzufügen',
        ],
        '「一部の地域で配送速度への改善要望が目立つ」といった形に言い換えてはどうでしょうか.',
      ],
      [
        'Was lobt der Analyst ausdrücklich an Kimuras Entwurf?',
        [
          'Den klaren Gesamtaufbau und die gut lesbaren Diagramme',
          'Die humorvolle Einstiegsanekdote',
          'Das gedruckte Deckblatt',
        ],
        '全体の構成はとても明快 und グラフの見やすさは素晴らしい.',
      ],
    ],
  ],
  [
    'read-b21-b24-18',
    'Den richtigen Ton zwischen Zentrale und Werkshalle treffen',
    'Ein junger Verbindungsingenieur lernt von einem erfahrenen Werksleiter, wie die Sprachebene das Vertrauen in der Fertigung prägt.',
    [
      'Herr Werksleiter, bei der gestrigen Informationsrunde zu den Ablaufverbesserungen habe ich mich um einen höflichen Ton bemüht, aber die Reaktionen aus der Fertigung schienen mir dennoch etwas steif.',
      'Deine Wortwahl war keineswegs unhöflich. Nur klingt es eben leicht wie eine Anweisung von oben, wenn man Fachbegriffe aus dem Konzept der Zentrale eins zu eins vorliest.',
      'Verstehe… Gerade weil ich besonders formell wirken wollte, habe ich am Ende wohl eher Distanz geschaffen.',
      'Weniger die perfekte Höflichkeitsform als vielmehr die Haltung, auf Augenhöhe zu fragen „Welcher Arbeitsschritt belastet Sie am meisten?“, schafft Vertrauen. Ob eine Verbesserung vorankommt, hängt ganz davon ab, wie man zuerst zuhört.',
      'Das leuchtet mir völlig ein. Beim nächsten Termin lasse ich mir zuerst die Fertigungslinie zeigen und frage dort nach, wo im Alltag der Schuh drückt.',
    ],
    [
      [
        'Warum reagierte die Belegschaft in der Werkshalle steif auf den Vortrag des jungen Mitarbeiters?',
        [
          'Er hatte unhöfliche Umgangssprache verwendet',
          'Das direkte Vorlesen von Zentrale-Jargon klang wie eine Anordnung von oben und schuf Distanz',
          'Die Veranstaltung dauerte drei Stunden über Feierabend hinaus',
        ],
        '本社の企画書の専門用語をそのまま読み上げると、命令されているように聞こえてしまうものなんだ.',
      ],
      [
        'Was schafft laut dem Werksleiter echtes Vertrauen in der Produktion?',
        [
          'Längere gedruckte Handbücher zu verteilen',
          'Aus Sicht der Mitarbeitenden nachzufragen, welcher Arbeitsschritt sie am stärksten belastet',
          'Nur mit leitenden Angestellten zu sprechen',
        ],
        '「この作業、どこが一番負担ですか」と相手の目線で聞く姿勢が信頼を生む.',
      ],
      [
        'Wie will der junge Ingenieur das nächste Treffen beginnen?',
        [
          'Sich die Produktionslinie zeigen lassen und zunächst nach den konkreten Schwierigkeiten fragen',
          'Eine überarbeitete Präsentation aus der Zentrale per E-Mail schicken',
          'Den Werksleiter bitten, an seiner Stelle zu sprechen',
        ],
        'まず現場のラインを見せていただきながら、困っている点を伺うところから始めてみます.',
      ],
    ],
  ],
  [
    'read-b21-b24-19',
    'Dichte kommunale Hochwasserwarnungen richtig entschlüsseln',
    'Ein Ratgeber zur Alltagslesekompetenz, der beim Verstehen langer Attributketten in amtlichen Unwetterwarnungen hilft.',
    [
      'Evakuierungsmeldungen, die das Rathaus bei herannahenden Taifunen herausgibt, legen großen Wert auf Genauigkeit und neigen daher zu sehr langen Sätzen.',
      'So tauchen mitunter lange Attributketten auf wie „ältere Bürgerinnen und Bürger, die in dem durch steigende Flusspegel zunehmend überflutungsgefährdeten östlichen Tiefland wohnen“.',
      'Um solche Sätze rasch zu erfassen, hilft es, zuerst die zentralen Substantive und Verben herauszufiltern: wer, in welchem Gebiet, was tun muss.',
      'In den letzten Jahren ergänzen immer mehr Kommunen ihre Katastrophenmeldungen durch „leichtes Japanisch“, damit auch ausländische Bewohner die Hinweise problemlos verstehen.',
      'Wer bereits in ruhigen Zeiten die eigene Gefährdungszone und die vorgesehene Notunterkunft prüft, kann amtliche Warnungen im Ernstfall gelassen einordnen.',
    ],
    [
      [
        'Warum enthalten amtliche Evakuierungshinweise oft besonders lange Sätze?',
        [
          'Weil rechtliche und geografische Genauigkeit im Vordergrund steht',
          'Weil sie automatisch aus dem Englischen übersetzt werden',
          'Weil sie Wetterberichte mit Lokalnachrichten vermischen',
        ],
        '正確さを重視するため一文が長くなりやすい nennt die Ursache.',
      ],
      [
        'Welche Lesestrategie hilft beim schnellen Entschlüsseln dichter Attributsätze?',
        [
          'Den Satz ausschließlich vom letzten Wort rückwärts zu lesen',
          'Zuerst die zentralen Substantive und Verben herauszufiltern: wer, welches Gebiet, welche Handlung',
          'Alle Ortsnamen zu überspringen',
        ],
        '最初に「誰が」「どの区域で」「何をするか」という中心の名詞と動詞を拾うのが有効である.',
      ],
      [
        'Welche Maßnahme ergreifen immer mehr Kommunen für bessere Verständlichkeit?',
        [
          'Warnungen nur noch per Briefpost zu verschicken',
          'Amtliche Katastrophenhinweise zusätzlich in „leichtem Japanisch“ auszugeben',
          'Textwarnungen vollständig durch Sirenen zu ersetzen',
        ],
        '「やさしい日本語」を併記する自治体が増えている beschreibt diese Entwicklung.',
      ],
    ],
  ],
  [
    'read-b21-b24-20',
    'Der Geigenbauer, der zuhört, bevor er das Holz berührt',
    'Ein ruhiges literarisches Porträt eines betagten Geigenbauers in Matsumoto, der hundertjährige Instrumente restauriert.',
    [
      'Herr Sakuma, der seine Werkstatt in einem ruhigen Wohnviertel von Matsumoto betreibt, repariert seit vierzig Jahren alte Geigen, die aus dem ganzen Land zu ihm geschickt werden.',
      'Selbst wenn ein Instrument eintrifft, greift er nicht sofort zum Werkzeug; er hält es ins Licht und betrachtet den vom jahrzehntelangen Spiel polierten Glanz des Halses und die feinen Gebrauchsspuren.',
      'Wenn er die dünne Decke sacht mit den Fingerspitzen anklopft, wirkt es beinahe so, als lausche er einer tief im Holz schlummernden Stimme.',
      'Während er winzige, durch Luftfeuchtigkeit und Jahreszeiten entstandene Verformungen erkennt, nicht mehr Holz als unbedingt nötig abzutragen – genau darin liege das Geheimnis, einen Klang hundert Jahre weiterzutragen.',
      'In dem Augenblick, da eine restaurierte Geige auf die Schulter ihres Besitzers zurückkehrt und der erste Ton durch die Werkstatt klingt, entspannen sich seine Augenwinkel um eine Spur.',
    ],
    [
      [
        'Was tut Herr Sakuma zuerst, wenn eine Geige zur Reparatur eintrifft?',
        [
          'Er zieht sofort vier neue Saiten auf',
          'Er hält sie ins Licht und prüft Glanz und feine Spuren, bevor er zum Werkzeug greift',
          'Er schleift die gesamte Oberfläche ab',
        ],
        'すぐには工具を手に取らず、弾き手が長年触れてきた首の艶や細かな傷を光にかざして眺める.',
      ],
      [
        'Worin liegt laut Herrn Sakuma das Geheimnis, den Klang eines Instruments über ein Jahrhundert zu bewahren?',
        [
          'Das Holz mit einer dicken Schicht Kunstlack zu überziehen',
          'Feine jahreszeitliche Veränderungen zu erkennen und niemals mehr Holz abzutragen als nötig',
          'Die Geige in einer gläsernen Museumsvitrine aufzubewahren',
        ],
        '必要以上に削らないことこそが、百年先へ音色を繋ぐ秘訣だという.',
      ],
      [
        'Wann zeigt Herr Sakuma stille Zufriedenheit?',
        [
          'Wenn die reparierte Geige zu ihrem Besitzer zurückkehrt und in der Werkstatt ihren ersten Ton erklingen lässt',
          'Wenn er die Rechnung fertigstellt',
          'Wenn Journalisten seine Werkstatt besuchen',
        ],
        '修理を終えた楽器が持ち主の肩に戻り、初めての一音が工房に響く瞬間、彼の目元がわずかに緩む.',
      ],
    ],
  ],
  [
    'read-b21-b24-21',
    'Sollten Städte nächtliche Kinderbetreuung öffentlich fördern?',
    'Ein abwägender Meinungsbeitrag zu Für und Wider kommunaler Zuschüsse für Nacht-Kitas.',
    [
      'Während Berufe, die die Gesellschaft auch nachts tragen – etwa in Gesundheit, Logistik und Pflege –, zunehmen, wird weiter darüber diskutiert, ob die öffentliche Förderung nächtlicher Kinderbetreuung ausgebaut werden sollte.',
      'Befürworter eines Ausbaus geben zu bedenken, dass Eltern in Fachberufen ohne verlässliche Betreuung zur Aufgabe ihrer Arbeit gezwungen seien, was den gesellschaftlichen Arbeitskräftemangel weiter verschärfe.',
      'Andererseits gibt es auch die Einschätzung, dass eine einseitige Ausweitung von Nacht-Kitas Arbeitsformen festschreiben könnte, die lange Arbeitszeiten als selbstverständlich voraussetzen.',
      'Um den Tagesrhythmus der Kinder und die Arbeitsbedingungen der Erziehenden zu schützen, bedarf es nicht bloß längerer Öffnungszeiten, sondern einer Personalausstattung, die kleinen Gruppen ruhige Erholung ermöglicht.',
      'Parallel zu Verbesserungen der betrieblichen Schichtmodelle sollte eine zweigleisige Politik verfolgt werden, die Familien mit echtem Bedarf qualitativ hochwertige Nachtbetreuung bietet.',
    ],
    [
      [
        'Welches gesellschaftliche Risiko betonen Befürworter geförderter Nachtbetreuung?',
        [
          'Den Schulen werden die Klassenräume ausgehen',
          'Eltern in wichtigen Nachtschichtberufen könnten zur Kündigung gezwungen sein, was den Fachkräftemangel verschärft',
          'Tag-Kindergärten müssen schließen',
        ],
        '預け先がなければ専門職の親が離職せざるを得ず、社会全体の人手不足がさらに深刻化する.',
      ],
      [
        'Welchen Einwand erheben Kritiker gegen einen zu starken Fokus auf Nacht-Kitas?',
        [
          'Er könnte lange Arbeitszeiten normalisieren und dauerhaft verfestigen',
          'Kinder weigern sich, tagsüber die Schule zu besuchen',
          'Städte verfügen nachts über keine freien Gebäude',
        ],
        '長時間労働を前提とした働き方が固定化しかねないという見方もある.',
      ],
      [
        'Welchen ausgewogenen politischen Kurs empfiehlt das Fazit?',
        [
          'Reguläre Kita-Öffnungszeiten ohne zusätzliches Personal auszuweiten',
          'Betriebliche Schichtreformen mit personell gut ausgestatteter, hochwertiger Nachtbetreuung für wirklich bedürftige Familien zu verbinden',
          'Nachtschichten für alle Eltern zu verbieten',
        ],
        '企業の勤務体制改善と並行しながら、真に必要な家庭へ質の高い夜間保育を届ける二重の支援策を進めるべきである.',
      ],
    ],
  ],
];

export function registerReadingsGermanOverlayB2Part1(): void {
  registerReadingDeBand(B21_READINGS_DE);
}
