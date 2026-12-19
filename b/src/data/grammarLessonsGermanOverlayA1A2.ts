export interface GrammarLessonGermanOverlay {
  titleDe: string;
  formationRuleDe: string;
  coreExplanationDe: string;
  keyTipDe: string;
  registerNoteDe: string;
  germanBridgeDe: {
    pattern: string;
    comparisonDe: string;
    warningDe?: string;
  };
  englishBridgeEn: {
    pattern: string;
    comparisonEn: string;
    warningEn?: string;
  };
  examplesDe: Record<number, string>;
}

// A1.1 (10) + A1.2 (10) + A2.1 (12) + A2.2 (12) = 44 grammar lessons
export const GRAMMAR_LESSONS_DE_A1_A2: Record<string, GrammarLessonGermanOverlay> = {
  // ==================== A1.1 ====================
  'gram-a11-u01': {
    titleDe: 'Vorstellung, Themapartikel は und höfliche Kopula です',
    formationRuleDe: '[Thema] は [Nomen] です / ではありません / ですか',
    coreExplanationDe: 'Im Japanischen steht das Prädikat immer am Satzende. は kennzeichnet das Gesprächsthema („was … betrifft“), です bejaht höflich („ist/bin“), ではありません verneint („ist/bin nicht“) und das satzfinale か macht jede Aussage ohne Umstellung zur Frage.',
    keyTipDe: 'Die Partikel は wird als Hiragana 「は」 geschrieben, aber stets „wa“ ausgesprochen. Bei höflichen Fragen steht im Standardjapanisch nach か ein normaler Punkt 「。」.',
    registerNoteDe: 'Höfliche Standardsprache (丁寧語 — です・ます-Stil), ideal für Erstkontakte und Alltag.',
    germanBridgeDe: {
      pattern: 'Thema + は + Prädikatsnomen + です (Verbletztstellung)',
      comparisonDe: 'Anders als im deutschen Hauptsatz mit Verb-Zweit-Stellung („Ich bin Student“) steht die Kopula です wie im deutschen Nebensatz („…, dass ich Student bin“) stets ganz am Ende.',
      warningDe: 'Verwenden Sie für Fragen keine Verb-Erst-Stellung wie im Deutschen („Sind Sie Student?“), sondern hängen Sie einfach か an das unveränderte Satzende.',
    },
    englishBridgeEn: {
      pattern: 'Topic + は + Noun + です / ではありません / ですか',
      comparisonEn: 'Unlike English SVO word order and question inversion ("Are you...?"), Japanese keeps the predicate at the very end and simply appends か to form a question.',
      warningEn: 'The topic particle は is written ha but pronounced wa; do not confuse it with the syllable ha inside words.',
    },
    examplesDe: {
      0: 'Ich bin Student.',
      1: 'Herr Tanaka ist kein Lehrer.',
    },
  },
  'gram-a11-u02': {
    titleDe: 'Demonstrative (これ・それ・あれ) und die Partikel の',
    formationRuleDe: 'これ/それ/あれ は [Besitzer] の [Nomen] です',
    coreExplanationDe: 'Je nach Abstand zu Sprecher und Hörer unterscheidet das Japanische これ (dieses hier), それ (das bei Ihnen) und あれ (jenes dort). Direkt vor einem Nomen wechseln sie zu この・その・あの. Die Partikel の verknüpft Nomen für Besitz und Zugehörigkeit.',
    keyTipDe: 'Vor einem Nomen steht zwingend この・その・あの (この本), niemals これ本. Alleinstehend vor Partikeln stehen これ・それ・あれ.',
    registerNoteDe: 'Höfliche Alltagssprache (です・ます-Stil), universell im Alltag und Beruf.',
    germanBridgeDe: {
      pattern: 'dieses/das/jenes (3-stufig) + Genitiv-Ersatz の',
      comparisonDe: 'Die Partikel の übernimmt die Rolle des deutschen Genitivs („das Buch des Lehrers“) und zusammengesetzter Nomen („Japanischbuch“ = 日本語の本) — dabei steht das Bestimmende immer vor の.',
      warningDe: 'Während das Deutsche Komposita direkt zusammensetzt, verlangt das Japanische zwischen zwei eigenständigen Nomen fast immer の (先生の辞書).',
    },
    englishBridgeEn: {
      pattern: 'this / that (near you) / that (over there) + A の B',
      comparisonEn: 'Japanese splits demonstratives into three spatial zones and links nouns with の in modifier-first order ("teacher’s dictionary" = 先生の辞書).',
      warningEn: 'Never place これ/それ/あれ directly before a noun; switch to この/その/あの before nouns.',
    },
    examplesDe: {
      0: 'Das hier ist ein Japanischbuch.',
      1: 'Diese Tasche dort bei Ihnen gehört mir.',
    },
  },
  'gram-a11-u03': {
    titleDe: 'Ortsdemonstrative (ここ・そこ・あそこ・どこ)',
    formationRuleDe: '[Ort/Einrichtung] は ここ/そこ/あそこ です',
    coreExplanationDe: 'ここ bezeichnet den Ort beim Sprecher („hier“), そこ den Ort beim Hörer („dort bei Ihnen“), あそこ einen von beiden entfernten Ort („dort drüben“) und どこ fragt nach dem Ort („wo“). Die höflichere Reihe lautet こちら・そちら・あちら・どちら.',
    keyTipDe: 'Im Dienstleistungs- und Geschäftskontext klingt 「お手洗いはどちらですか」 deutlich kultivierter als 「トイレはどこですか」.',
    registerNoteDe: 'Höfliche Alltagssprache; die こちら-Reihe ist gehoben höflich.',
    germanBridgeDe: {
      pattern: 'hier (ここ) / dort bei Ihnen (そこ) / dort drüben (あそこ) / wo (どこ)',
      comparisonDe: 'Das Deutsche unterscheidet meist zweistufig („hier“ vs. „dort“), während das Japanische „dort beim Gesprächspartner“ (そこ) und „dort fern von uns beiden“ (あそこ) konsequent trennt.',
    },
    englishBridgeEn: {
      pattern: 'here (ここ) / there by you (そこ) / over there (あそこ) / where (どこ)',
      comparisonEn: 'Matches the same three-way spatial system as これ/それ/あれ, with polite directional equivalents こちら/そちら/あちら/どちら.',
    },
    examplesDe: {
      0: 'Der Bahnhof ist dort drüben.',
      1: 'Wo ist der Empfang?',
    },
  },
  'gram-a11-u04': {
    titleDe: 'Uhrzeit, Alter und Zeitspannen (から・まで)',
    formationRuleDe: '[Beginn] から [Ende] まで です / [Uhrzeit] に',
    coreExplanationDe: 'Genaue Zeitpunkte wie Uhrzeiten und Wochentage erhalten die Partikel に. Zeitliche oder räumliche Spannen werden mit から („von/ab“) und まで („bis“) eingegrenzt.',
    keyTipDe: 'Relative Zeitangaben wie 今日 (heute), 明日 (morgen), 昨日 (gestern) und 毎日 (jeden Tag) stehen niemals mit に.',
    registerNoteDe: 'Höfliche Alltagssprache, unverzichtbar für Öffnungszeiten, Fahrpläne und Termine.',
    germanBridgeDe: {
      pattern: 'um [Uhrzeit] (に) / von [Start] bis [Ende] (から〜まで)',
      comparisonDe: 'に entspricht dem deutschen „um / am“ bei konkreten Zeitpunkten, から〜まで genau „von … bis …“ — wie im Deutschen („heute“, nicht „am heute“) fällt に bei 今日・明日・昨日 weg.',
    },
    englishBridgeEn: {
      pattern: 'at [time] (に) / from [start] until [end] (から〜まで)',
      comparisonEn: 'Use に for specific clock times and days of the week, and omit に for relative time words like 今日, 明日, 昨日, and 毎日.',
    },
    examplesDe: {
      0: 'Es ist jetzt halb zehn morgens.',
      1: 'Die Bank hat von 9 bis 15 Uhr geöffnet.',
    },
  },
  'gram-a11-u05': {
    titleDe: 'Existenzverben (あります・います) und Ortsnomen',
    formationRuleDe: '[Ort] に [Sache/Person] が あります / います',
    coreExplanationDe: 'Für Gegenstände, Pflanzen, Gebäude und Veranstaltungen steht あります; für Menschen und Tiere steht います. Der Ort steht mit に, das Vorhandene mit が; Lagebeziehungen (上・下・中・前・隣) werden über の angeschlossen.',
    keyTipDe: '「机の上に本があります」 nennt eine neue Sache am Ort („Auf dem Tisch liegt ein Buch“); 「本は机の上にあります」 erklärt, wo das bekannte Buch liegt („Das Buch liegt auf dem Tisch“).',
    registerNoteDe: 'Höfliche Alltagssprache, zentral für Raumbeschreibungen und Wegauskünfte.',
    germanBridgeDe: {
      pattern: '[Ort] に [Subjekt] が あります (unbelebt) / います (belebt)',
      comparisonDe: 'Während das Deutsche „es gibt“ oder Positionsverben („stehen/liegen/sitzen“) nutzt, unterscheidet das Japanische primär zwischen unbelebt (あります) und belebt (います).',
      warningDe: 'Pflanzen und Bäume gelten grammatisch als unbeweglich und verlangen daher あります, nicht います.',
    },
    englishBridgeEn: {
      pattern: 'There is/are [thing] (あります) vs. [person/animal] (います)',
      comparisonEn: 'Japanese splits English "there is/are" into inanimate あります and animate います, placing the location with に before the item marked by が.',
    },
    examplesDe: {
      0: 'Auf dem Schreibtisch liegt ein Notizbuch.',
      1: 'Im Park sind Kinder.',
    },
  },
  'gram-a11-u06': {
    titleDe: 'Höfliche Gegenwartsverben und Objektpartikel を',
    formationRuleDe: '[direktes Objekt] を [Verb 〜ます / 〜ません]',
    coreExplanationDe: 'Die höfliche Nicht-Vergangenheitsform (〜ます / 〜ません) drückt sowohl tägliche Gewohnheiten als auch nahe Zukunft aus. Das direkte Objekt transitiver Handlungen wird durch die Partikel を markiert.',
    keyTipDe: 'Die Partikel を wird genau wie „o“ ausgesprochen. Die natürliche Satzstellung lautet [Zeit] + [Ort] + [Objekt を] + [Verb].',
    registerNoteDe: 'Höflicher ます-Stil, Grundgerüst jeder alltäglichen Handlungsbeschreibung.',
    germanBridgeDe: {
      pattern: 'Akkusativobjekt + を + Verb am Satzende (SOV)',
      comparisonDe: 'を markiert das direkte Objekt ähnlich wie der deutsche Akkusativ („ich trinke Wasser“ → 水を飲みます), steht aber stets hinter dem Nomen, und das Verb schließt den Satz ab.',
    },
    englishBridgeEn: {
      pattern: '[Object] を [Verb-ます / Verb-ません]',
      comparisonEn: 'Japanese places the direct object marked with を before the verb, and polite non-past 〜ます covers both habitual present and future actions.',
    },
    examplesDe: {
      0: 'Ich trinke jeden Morgen Wasser.',
      1: 'Abends trinke ich keinen Kaffee.',
    },
  },
  'gram-a11-u07': {
    titleDe: 'Bewegungsziel (に/へ), Verkehrsmittel (で) und Begleitung (と)',
    formationRuleDe: '[Begleitung] と [Verkehrsmittel] で [Ziel] へ/に 行きます',
    coreExplanationDe: 'Zusammen mit 行きます (gehen/fahren), 来ます (kommen) und 帰ります (heimkehren) markiert に oder へ das Ziel, で das Verkehrsmittel und と die Begleitperson.',
    keyTipDe: '„Zu Fuß“ bildet man ohne で direkt mit der て-Form 「歩いて」 (歩いて駅へ行きます).',
    registerNoteDe: 'Höfliche Alltagssprache, unverzichtbar für Arbeitsweg und Reisebeschreibungen.',
    germanBridgeDe: {
      pattern: 'mit [Person] (と) + mit [Verkehrsmittel] (で) + nach [Ziel] (へ/に)',
      comparisonDe: 'Das Deutsche verwendet für Begleitung und Verkehrsmittel dieselbe Präposition „mit“ („mit einem Freund mit dem Zug“). Das Japanische trennt strikt: Begleitung = と, Verkehrsmittel = で.',
    },
    englishBridgeEn: {
      pattern: 'with [person] (と) + by [transport] (で) + to [destination] (に/へ)',
      comparisonEn: 'Japanese assigns distinct postpositions to companion (と), means of transport (で), and destination (に/へ) before the final movement verb.',
    },
    examplesDe: {
      0: 'Ich fahre mit dem Zug zur Arbeit.',
      1: 'Ich fahre mit einem Freund nach Kyoto.',
    },
  },
  'gram-a11-u08': {
    titleDe: 'Handlungsort (で) und Häufigkeitsadverbien',
    formationRuleDe: '[Häufigkeitsadverb] + [Ort] で [Objekt] を [Verb 〜ます]',
    coreExplanationDe: 'Der Ort, an dem eine aktive Tätigkeit stattfindet, trägt で. 毎日 (täglich), よく (oft) und ときどき (manchmal) verbinden sich mit bejahten Verben; あまり (nicht sehr) und 全然 (überhaupt nicht) verlangen zwingend eine Verneinung.',
    keyTipDe: 'Nach あまり und 全然 muss das Prädikat verneint sein (〜ません / 〜くないです).',
    registerNoteDe: 'Höfliche Alltagssprache zur Beschreibung von Gewohnheiten und Lernroutinen.',
    germanBridgeDe: {
      pattern: 'in/an [Handlungsort] (で) + negative Polarität bei あまり/全然',
      comparisonDe: 'Während „in der Bibliothek“ im Deutschen nicht zwischen Existenz und Handlung trennt, fordert das Japanische für aktive Verben zwingend で statt に. あまり〜ません entspricht „nicht besonders oft“.',
    },
    englishBridgeEn: {
      pattern: 'at [action venue] (で) + frequency adverbs',
      comparisonEn: 'Use で whenever an action takes place at a location, and always pair あまり ("not very") and 全然 ("not at all") with a negative verb.',
    },
    examplesDe: {
      0: 'Ich lerne in der Bibliothek Japanisch.',
      1: 'Ich schaue nicht besonders viel fern.',
    },
  },
  'gram-a11-u09': {
    titleDe: 'い-Adjektive im Präsens (Bejahung und Verneinung)',
    formationRuleDe: '[Nomen] は [い-Adjektiv] です / [Stamm] + くないです',
    coreExplanationDe: 'い-Adjektive stehen unverändert vor Nomen und bilden ihre höfliche Verneinung durch Wegfall des auslautenden い plus くないです (formeller: くありません). Das unregelmäßige いい („gut“) wird zu よくないです.',
    keyTipDe: 'Die Verneinung von 「いいです」 lautet stets 「よくないです」, niemals 「いくないです」.',
    registerNoteDe: 'Höfliche Alltagssprache; くないです ist der Gesprächsstandard, くありません etwas formeller.',
    germanBridgeDe: {
      pattern: 'Eigenständige Adjektivkonjugation ohne Verb „sein“',
      comparisonDe: 'Im Japanischen übernehmen い-Adjektive selbst die Negationsendung (高くないです ≈ „ist nicht teuer“); です dient hier nur als Höflichkeitsmarker, nicht als Kopula.',
    },
    englishBridgeEn: {
      pattern: 'い-adjective + です (affirmative) / stem + くないです (negative)',
      comparisonEn: 'い-adjectives inflect directly for negation without an auxiliary verb; いい is irregular and shifts to the よい stem (よくないです).',
    },
    examplesDe: {
      0: 'Heute ist es sehr heiß.',
      1: 'Dieses Geschäft ist nicht teuer.',
    },
  },
  'gram-a11-u10': {
    titleDe: 'な-Adjektive sowie Vorlieben und Fähigkeiten (好き・嫌い)',
    formationRuleDe: '[Ziel] が 好きです / [な-Adjektiv] な + Nomen',
    coreExplanationDe: 'な-Adjektive verlangen vor einem Nomen das verbindende な (静かな公園) und verneinen als Prädikat wie Nomen mit ではありません. Das Bezugswort von 好き (mögen), 嫌い (nicht mögen) und 上手 (gut können) steht mit が.',
    keyTipDe: 'きれい (schön/sauber), 有名 (berühmt) und 嫌い (unbeliebt) enden lautlich auf -i, sind aber dennoch な-Adjektive!',
    registerNoteDe: 'Höfliche Alltagssprache für Geschmack, Stärken und Ortsbeschreibungen.',
    germanBridgeDe: {
      pattern: '[Sache] が 好きです (Adjektivprädikat statt transitivem Verb)',
      comparisonDe: 'Anders als deutsch „Ich mag japanisches Essen“ (Akkusativ) bedeutet 日本料理が好きです wörtlich „Japanisches Essen ist mir angenehm“ — deshalb zwingend が statt を.',
    },
    englishBridgeEn: {
      pattern: '[Thing] が 好きです / [な-adj] な + Noun',
      comparisonEn: 'Because 好き, 嫌い, and 上手 are な-adjectives rather than transitive verbs, mark their target with が instead of を.',
    },
    examplesDe: {
      0: 'Ich mag japanisches Essen.',
      1: 'Das hier ist ein ruhiger Park.',
    },
  },

  // ==================== A1.2 ====================
  'gram-a12-u01': {
    titleDe: 'Höfliche Vergangenheitsverben (〜ました・〜ませんでした)',
    formationRuleDe: '[Vergangenheitszeit] + [Objekt] を [Verb 〜ました / 〜ませんでした]',
    coreExplanationDe: 'Die höfliche Vergangenheit bejaht mit 〜ました und verneint mit 〜ませんでした. Sie steht typischerweise mit Zeitangaben wie 昨日 (gestern), 先週 (letzte Woche) und 先月 (letzten Monat).',
    keyTipDe: 'Fragewort + も plus verneintes Verb drückt vollständige Verneinung aus: 「何も食べませんでした」 („Ich habe nichts gegessen“).',
    registerNoteDe: 'Höfliche Standardsprache zum Erzählen vergangener Ereignisse.',
    germanBridgeDe: {
      pattern: 'Einheitliche Vergangenheit (〜ました = Perfekt & Präteritum)',
      comparisonDe: 'Anders als das Deutsche mit Perfekt („habe gesehen“) und Präteritum („sah“) nutzt das Japanische ein einziges Vergangenheitstempus (〜ました) für beides.',
    },
    englishBridgeEn: {
      pattern: 'Verb stem + ました (past) / ませんでした (past negative)',
      comparisonEn: 'A single polite past suffix replaces English irregular past verbs and "did not" auxiliary constructions cleanly.',
    },
    examplesDe: {
      0: 'Gestern habe ich mit einem Freund einen Film angesehen.',
      1: 'Heute Morgen habe ich nichts gegessen.',
    },
  },
  'gram-a12-u02': {
    titleDe: 'Vergangenheit von Adjektiven und Nomen (〜かったです・〜でした)',
    formationRuleDe: '[い-Adj.-Stamm] + かったです / [な-Adj./Nomen] + でした',
    coreExplanationDe: 'い-Adjektive ersetzen auslautendes い durch かったです (verneint: くなかったです). Nomen und な-Adjektive nutzen でした bzw. ではありませんでした.',
    keyTipDe: 'Das unregelmäßige いい bildet die Vergangenheit als よかったです (verneint: よくなかったです).',
    registerNoteDe: 'Höfliche Standardsprache für Rückblicke auf Reisen, Wetter und Mahlzeiten.',
    germanBridgeDe: {
      pattern: 'い-Adjektive beugen selbst die Zeit (楽しかった = „war lustig“)',
      comparisonDe: 'Während im Deutschen immer das Verb „war“ die Vergangenheit trägt, steckt das Tempus bei い-Adjektiven direkt in der Endung かった — niemals 暑いでした sagen!',
    },
    englishBridgeEn: {
      pattern: 'い-adj stem + かったです vs. Noun/な-adj + でした',
      comparisonEn: 'Never attach でした to an い-adjective; inflect the adjective itself to 〜かった before adding polite です.',
    },
    examplesDe: {
      0: 'Die Reise hat sehr viel Spaß gemacht.',
      1: 'Gestern hat es geregnet.',
    },
  },
  'gram-a12-u03': {
    titleDe: 'Handlungen mit der て-Form verketten',
    formationRuleDe: '[Handlung 1 て-Form]、[Handlung 2 〜ます] / [Handlung 1 て-Form] から、[Handlung 2]',
    coreExplanationDe: 'Mit der て-Form lassen sich mehrere aufeinanderfolgende Tätigkeiten flüssig verknüpfen. Soll das klare „danach“ betont werden, ergänzt man から (〜てから).',
    keyTipDe: 'Das Tempus des gesamten Satzes bestimmt allein das letzte Verb — die vorausgehenden て-Formen bleiben auch in der Vergangenheit unverändert.',
    registerNoteDe: 'Zentrale Verknüpfungsform sowohl im höflichen als auch im vertrauten Register.',
    germanBridgeDe: {
      pattern: 'Vて + V = „… und dann …“ (Tempus nur am letzten Verb)',
      comparisonDe: 'Anders als im Deutschen („Ich stand auf und ging zur Schule“, beides im Präteritum) steht im Japanischen nur das Schlussverb in der Vergangenheit; die て-Form davor bleibt zeitneutral.',
    },
    englishBridgeEn: {
      pattern: 'Vて, V2 (sequential "and") / Vてから, V2 ("after doing")',
      comparisonEn: 'Only the final verb carries tense and politeness; earlier actions stay in the neutral て-form.',
    },
    examplesDe: {
      0: 'Ich stehe jeden Morgen um 7 Uhr auf und gehe zur Schule.',
      1: 'Nachdem ich mir die Hände gewaschen habe, esse ich.',
    },
  },
  'gram-a12-u04': {
    titleDe: 'Höfliche Bitten (〜てください)',
    formationRuleDe: '[Verb て-Form] + ください',
    coreExplanationDe: 'Die て-Form plus ください bildet eine höfliche Bitte oder Anleitung („Bitte tun Sie …“), häufig begleitet von Adverbien wie ゆっくり (langsam) oder もう一度 (noch einmal).',
    keyTipDe: 'Gegenüber Vorgesetzten oder Fremden wirkt ein einleitendes 「すみませんが」 weicher; später lernen Sie noch höflichere Formen wie 〜ていただけますか.',
    registerNoteDe: 'Höfliche Alltagssprache, Standard für Unterricht, Service und Hinweise.',
    germanBridgeDe: {
      pattern: 'Vて + ください („Bitte … Sie“)',
      comparisonDe: 'Entspricht dem deutschen höflichen Imperativ mit „Bitte“ („Schreiben Sie bitte …“). Für einen Gegenstand nutzt man dagegen Nomen + をください („Einen Kaffee, bitte“).',
    },
    englishBridgeEn: {
      pattern: 'Vて + ください ("Please do...")',
      comparisonEn: 'Use Vて + ください for requesting an action and Noun + をください for requesting an item.',
    },
    examplesDe: {
      0: 'Bitte schreiben Sie hier Ihren Namen hinein.',
      1: 'Bitte sprechen Sie langsam.',
    },
  },
  'gram-a12-u05': {
    titleDe: 'Einladungen (〜ませんか) und Vorschläge (〜ましょう)',
    formationRuleDe: '[Verb-ます-Stamm] + ませんか / ましょう',
    coreExplanationDe: '〜ませんか fragt rücksichtsvoll nach der Bereitschaft des Gegenübers („Möchten Sie nicht …?“), während 〜ましょう zu einer gemeinsamen Handlung einlädt oder eine Einladung freudig annimmt („Wollen wir … / Gehen wir …“).',
    keyTipDe: 'Für die erste Einladung empfiehlt sich das unverbindlichere 〜ませんか; zur Zusage antwortet man natürlich mit 「ええ、〜ましょう！」.',
    registerNoteDe: 'Höfliche Alltagssprache für Verabredungen und soziale Kontakte.',
    germanBridgeDe: {
      pattern: '〜ませんか („Möchten Sie nicht …?“) vs. 〜ましょう („Lass uns … / Wollen wir …!“)',
      comparisonDe: 'Spiegelt präzise den deutschen Unterschied zwischen einer höflich-offenen Einladungsfrage und einem entschlossenen gemeinsamen Vorschlag wider.',
    },
    englishBridgeEn: {
      pattern: '〜ませんか ("Won’t you...?") vs. 〜ましょう ("Let’s...")',
      comparisonEn: 'Start invitations politely with 〜ませんか so the listener can decline comfortably, and reply affirmatively with 〜ましょう.',
    },
    examplesDe: {
      0: 'Möchten Sie am Samstag zusammen einen Film ansehen?',
      1: 'Treffen wir uns vor dem Bahnhof.',
    },
  },
  'gram-a12-u06': {
    titleDe: 'Bestellen (〜をください) und Grundzählwörter',
    formationRuleDe: '[Nomen] を [Zahl + Zählwort] ください',
    coreExplanationDe: 'In Geschäften und Restaurants bestellt man mit 「[Nomen] を [Menge] ください」. Je nach Form des Gegenstands wählt man das passende Zählwort: つ (allgemein), 枚 (flach), 本 (länglich), 杯 (Tassen/Gläser).',
    keyTipDe: 'Am natürlichsten steht das Zählwort direkt nach der Partikel を vor dem Verb: 「コーヒーを二杯ください」.',
    registerNoteDe: 'Höfliche Alltagssprache, unverzichtbar in Cafés, Restaurants und Läden.',
    germanBridgeDe: {
      pattern: 'Nomen + を + Zähleinheit + ください',
      comparisonDe: 'Während im Deutschen „zwei Tassen Kaffee“ vor dem Nomen steht und viele Dinge ohne Maßeinheit gezählt werden („drei Äpfel“), nutzt das Japanische stets Zählwörter — und setzt sie meist hinter を.',
      warningDe: 'Beachten Sie Lautveränderungen bei Zahlenkombinationen wie 一本 (いっぽん) und 三杯 (さんばい).',
    },
    englishBridgeEn: {
      pattern: '[Noun] を [Number + Counter] ください',
      comparisonEn: 'Japanese places counters directly after the object particle を and classifies objects by shape (枚 flat, 本 long, 杯 cups, つ general).',
    },
    examplesDe: {
      0: 'Zwei Tassen Kaffee, bitte.',
      1: 'Ich habe drei Äpfel gekauft.',
    },
  },
  'gram-a12-u07': {
    titleDe: 'Laufende Handlung und gegenwärtiger Zustand (〜ています)',
    formationRuleDe: '[Verb て-Form] + います',
    coreExplanationDe: '〜ています drückt nicht nur eine gerade ablaufende Tätigkeit aus („es regnet gerade“), sondern auch bestehende Zustände wie Wohnort (住んでいます), Besitz (持っています) oder Wissen (知っています).',
    keyTipDe: 'Die Verneinung von 「知っていますか」 („Wissen Sie …?“) lautet niemals 「知っていません」, sondern stets 「知りません」.',
    registerNoteDe: 'Höfliche Standardsprache für aktuelle Situationen und persönliche Angaben.',
    germanBridgeDe: {
      pattern: 'Vて + います = „ist gerade dabei“ UND „befindet sich im Zustand“',
      comparisonDe: 'Im Deutschen unterscheidet man „es regnet gerade“ (Verlauf) und „ich wohne in Tokio / bin verheiratet“ (Zustand). Im Japanischen vereint 〜ています beides.',
    },
    englishBridgeEn: {
      pattern: 'Vて + います (ongoing action OR resulting current state)',
      comparisonEn: 'Covers both English progressive ("is raining") and stative results ("lives in Tokyo", "is married", "knows").',
    },
    examplesDe: {
      0: 'Es regnet gerade.',
      1: 'Ich wohne in Tokio.',
    },
  },
  'gram-a12-u08': {
    titleDe: 'Wünsche ausdrücken (〜たいです・〜が欲しいです)',
    formationRuleDe: '[Verb-ます-Stamm] + たいです / [Nomen] が 欲しいです',
    coreExplanationDe: 'Handlungswünsche („möchte tun“) bildet man mit Verbstamm + たいです, Gegenstandswünsche („möchte haben“) mit Nomen + が 欲しいです. Beide flektieren wie い-Adjektive (たくないです / 欲しくないです).',
    keyTipDe: 'Vor 〜たいです sind を und が möglich, vor 欲しいです steht jedoch immer が.',
    registerNoteDe: 'Höfliche Alltagssprache für eigene Wünsche und direkte Fragen an das Gegenüber.',
    germanBridgeDe: {
      pattern: 'Verbstamm + たい („möchte tun“) vs. Nomen + が 欲しい („hätte gern“)',
      comparisonDe: 'Das Deutsche nutzt für beides „möchte / will“; das Japanische trennt streng zwischen Verb-Wunsch (〜たい) und Ding-Wunsch (〜が欲しい) — und beschränkt beide in Aussagesätzen auf die 1. Person.',
    },
    englishBridgeEn: {
      pattern: 'V-stem + たい ("want to do") vs. Noun + が 欲しい ("want a thing")',
      comparisonEn: 'Unlike English "want", Japanese uses たい for actions and 欲しい for objects, and both inflect like い-adjectives.',
    },
    examplesDe: {
      0: 'Ich möchte nach Japan reisen.',
      1: 'Ich wünsche mir ein neues Fahrrad.',
    },
  },
  'gram-a12-u09': {
    titleDe: 'Begründungen (から) und mildes „aber“ (が)',
    formationRuleDe: '[Grundsatz] から、[Folgesatz] / [Vordersatz] が、[Nachsatz]',
    coreExplanationDe: 'から kennzeichnet den vorangestellten Grund („weil/da …“), während が zwei Aussagen kontrastierend („aber/jedoch“) oder einleitend verknüpft.',
    keyTipDe: 'In höflicher Rede setzt man vor から und が einheitlich höfliche Formen (〜ますから / 〜ですが), um den Ton konsistent zu halten.',
    registerNoteDe: 'Höfliche Alltagssprache, Grundlage für Erklärungen und behutsame Einwände.',
    germanBridgeDe: {
      pattern: '[Grund] から、[Folge] (Nebensatz steht immer VOR dem Hauptsatz)',
      comparisonDe: 'Im Deutschen folgt der „weil“-Satz häufig nach („Ich nehme ein Taxi, weil ich keine Zeit habe“). Im Japanischen steht der Grundsatz mit から stets voran.',
    },
    englishBridgeEn: {
      pattern: '[Reason] から, [Result] / [Clause 1] が, [Clause 2]',
      comparisonEn: 'Place から directly at the end of the reason clause before the main result clause, and use が for soft contrast or background framing.',
    },
    examplesDe: {
      0: 'Da ich keine Zeit habe, nehme ich ein Taxi.',
      1: 'Dieses Zimmer ist zwar klein, aber sauber.',
    },
  },
  'gram-a12-u10': {
    titleDe: 'Grundlegende Vergleiche (どちら・のほうが・一番)',
    formationRuleDe: 'A と B と どちらが [Adj.] ですか → A のほうが [Adj.] です',
    coreExplanationDe: 'Beim Vergleich zweier Optionen fragt man mit 「AとBとどちらが〜ですか」 und antwortet mit 「Aのほうが〜です」. Für den Superlativ in einer Gruppe verwendet man 「[Gruppe] の中で [Ziel] が一番〜です」.',
    keyTipDe: 'Grenzen Sie die Vergleichsgruppe im Superlativ klar mit の中で ein, z. B. 「果物の中で」 („unter den Früchten“).',
    registerNoteDe: 'Höfliche Alltagssprache für Vorlieben, Preise und Verkehrsmittelvergleiche.',
    germanBridgeDe: {
      pattern: 'Kein Komparativ-Suffix (-er/-ste), sondern のほうが und 一番',
      comparisonDe: 'Japanische Adjektive haben keine Steigerungsformen wie „schneller / am schnellsten“; stattdessen drücken のほうが („eher die Seite von A“) und 一番 („Nummer eins / am meisten“) den Vergleich aus.',
    },
    englishBridgeEn: {
      pattern: 'A のほうが [Adj.] (more than) / [Group] の中で一番 [Adj.] (most)',
      comparisonEn: 'Japanese adjectives never add "-er/-est"; use のほうが to mark the favored side of two options and 一番 for superlatives.',
    },
    examplesDe: {
      0: 'Was ist schneller, der Zug oder der Bus?',
      1: 'Unter allen Früchten mag ich Erdbeeren am liebsten.',
    },
  },

  // ==================== A2.1 ====================
  'gram-a21-u01': {
    titleDe: 'Grundlagen der Grundform (Wörterbuchform und ない-Form)',
    formationRuleDe: 'Vる / Vない / い-Adj. / な-Adj.・Nomen + だ (じゃない)',
    coreExplanationDe: 'Die Grundform (普通形) dient nicht nur dem vertrauten Gespräch, sondern ist das unentbehrliche Fundament aller eingebetteten Sätze (〜と思う, Relativsätze, Bedingungen). Die Verben werden dazu nach Godan-, Ichidan- und unregelmäßiger Klasse konjugiert.',
    keyTipDe: 'Godan-Verben auf う (買う・会う) bilden die ない-Form mit わ, niemals mit あ: 買わない, 会わない.',
    registerNoteDe: 'Vertrautes Register sowie grammatische Pflichtform innerhalb aller Nebensätze.',
    germanBridgeDe: {
      pattern: 'Grundform als Baustein aller Nebensätze (auch in höflichen Sätzen)',
      comparisonDe: 'Im Deutschen bleibt die Sie-Anrede auch im Nebensatz erhalten. Im Japanischen steht im Nebensatz (z. B. vor と思う) stets die Grundform — Höflichkeit wird nur ganz am Satzende markiert.',
    },
    englishBridgeEn: {
      pattern: 'Plain Form (dictionary / ない / だ) inside subordinate clauses',
      comparisonEn: 'Even when speaking politely, embedded clauses before と思う or nouns use the plain form while politeness sits at the very end.',
    },
    examplesDe: {
      0: 'Ich lerne jeden Tag Japanisch. (Grundform)',
      1: 'Ich glaube, heute wird es nicht regnen.',
    },
  },
  'gram-a21-u02': {
    titleDe: 'Grundform Vergangenheit (た-Form), Erfahrung und Aufzählung',
    formationRuleDe: 'Vた / Vたことがある / VたりVたりする',
    coreExplanationDe: 'Die た-Form folgt exakt den Lautregeln der て-Form (て→た, で→だ). Mit ことがある drückt sie Lebenserfahrungen („schon einmal …“) aus, mit 〜たり〜たりする beispielhafte Tätigkeiten („mal dies, mal jenes tun“).',
    keyTipDe: 'Nach 〜たり〜たり darf das abschließende 「する / します / しました」 niemals fehlen.',
    registerNoteDe: 'Hochfrequent in Alltag, Erzählungen und Freizeitgesprächen.',
    germanBridgeDe: {
      pattern: 'Vたことがある („schon einmal getan haben“) · VたりVたりする („u. a. … und …“)',
      comparisonDe: '〜たことがある entspricht dem deutschen Erfahrungsperfekt mit „schon einmal“; 〜たり〜たりする betont anders als einfaches „und“, dass nur Beispiele aus mehreren Aktivitäten genannt werden.',
    },
    englishBridgeEn: {
      pattern: 'Vたことがある ("have done before") / VたりVたりする ("do things like...")',
      comparisonEn: 'Form Vた by swapping て/で to た/だ; always close a 〜たり〜たり list with a conjugated form of する.',
    },
    examplesDe: {
      0: 'Ich habe in Kyoto schon einmal einen Kimono getragen.',
      1: 'An freien Tagen schaue ich zum Beispiel Filme oder koche.',
    },
  },
  'gram-a21-u03': {
    titleDe: 'Handlungsfolge (〜てから) und verneinte Verknüpfung (ないで vs. なくて)',
    formationRuleDe: 'Vて + V | Vてから + V | Vないで + V | Vなくて + Teilsatz',
    coreExplanationDe: 'Während て und てから positive Abfolgen verbinden, trennt das Japanische bei Verneinungen strikt: ないで bedeutet „ohne A zu tun, B tun“, während なくて angibt, dass ein negativer Zustand Ursache einer Folge oder Empfindung ist.',
    keyTipDe: 'Vor Gefühlen und Folgen steht niemals ないで — „Ich war froh, dass es nicht geregnet hat“ heißt zwingend 「雨が降らなくて安心した」.',
    registerNoteDe: 'Standard in gesprochener und geschriebener Sprache; schriftsprachlich ersetzt ずに das ないで.',
    germanBridgeDe: {
      pattern: 'ないで = „ohne … zu …“ vs. なくて = „weil nicht …“',
      comparisonDe: 'Diese Trennung deckt sich klar mit dem Deutschen: „ohne zu frühstücken“ (食べないで) gegenüber „weil es nicht regnete“ (降らなくて).',
    },
    englishBridgeEn: {
      pattern: 'Vないで ("without doing A") vs. Vなくて ("because not A")',
      comparisonEn: 'Keep accompanying omission (ないで) strictly separate from causal negation (なくて).',
    },
    examplesDe: {
      0: 'Ich wasche mir die Hände und esse dann zu Abend.',
      1: 'Heute Morgen habe ich das Haus verlassen, ohne zu frühstücken.',
      2: 'Ich war wirklich erleichtert, dass es nicht geregnet hat.',
    },
  },
  'gram-a21-u04': {
    titleDe: 'Erlaubnis, Verbot und Verpflichtung',
    formationRuleDe: 'Vてもいい / Vてはいけない / Vなければならない',
    coreExplanationDe: 'Erlaubnis wird mit 〜てもいい („darf“), Verbot mit 〜てはいけない („darf nicht“) und Notwendigkeit mit 〜なければならない („muss“) ausgedrückt.',
    keyTipDe: 'Umgangssprachlich verkürzt sich 〜なければならない oft zu 〜なきゃ oder 〜なくちゃ; in formellen Situationen bleibt man bei der Vollform.',
    registerNoteDe: 'Gebräuchlich von Alltagsregeln bis zu beruflichen Vorgaben.',
    germanBridgeDe: {
      pattern: 'Kein Modalverb am Satzanfang — Modalität durch Konditional + Bewertung',
      comparisonDe: 'Wo das Deutsche kurze Modalverben („darf / darf nicht / muss“) einsetzt, baut das Japanische wörtliche Bedingungen: „wenn man es tut, ist es gut“ (てもいい) bzw. „wenn man es nicht tut, geht es nicht“ (なければならない).',
    },
    englishBridgeEn: {
      pattern: 'Vてもいい (may) / Vてはいけない (must not) / Vなければならない (must)',
      comparisonEn: 'Japanese expresses permission, prohibition, and obligation through conditional clauses paired with evaluative endings.',
    },
    examplesDe: {
      0: 'Darf ich mich hier hinsetzen?',
      1: 'Ich muss den Bericht bis morgen einreichen.',
    },
  },
  'gram-a21-u05': {
    titleDe: 'Unnötigkeit (〜なくてもいい) und Frist vs. Dauer (まで vs. までに)',
    formationRuleDe: 'Vなくてもいい / [Zeitpunkt] までに (Frist) vs. まで (Dauer)',
    coreExplanationDe: '〜なくてもいい drückt aus, dass etwas nicht nötig ist („muss nicht“). Zudem unterscheidet das Japanische streng zwischen まで (anhaltend bis zu einem Endpunkt) und までに (spätestens bis zu einer Frist abschließen).',
    keyTipDe: 'Vergleichen Sie 「8時まで開いています」 (bleibt bis 20 Uhr geöffnet) mit 「5時までに提出してください」 (bis spätestens 17 Uhr abgeben).',
    registerNoteDe: 'Unverzichtbar im Alltag und Beruf, um Terminmissverständnisse auszuschließen.',
    germanBridgeDe: {
      pattern: '〜なくてもいい („muss nicht“) · まで („bis“, Dauer) vs. までに („bis spätestens“, Frist)',
      comparisonDe: 'Achtung: Im Deutschen heißt es oft beides Mal „bis 17 Uhr“; im Japanischen verlangt eine Abgabefrist zwingend das に in までに.',
    },
    englishBridgeEn: {
      pattern: 'Vなくてもいい ("don’t have to") / まで ("until") vs. までに ("by")',
      comparisonEn: 'Pair まで with continuous states/actions and までに with one-time actions that must finish before a deadline.',
    },
    examplesDe: {
      0: 'Morgen ist frei, deshalb brauchst du nicht früh aufzustehen.',
      1: 'Bitte reichen Sie das Antragsformular bis Freitag um 17 Uhr ein.',
      2: 'Die Bibliothek bleibt bis 20 Uhr geöffnet.',
    },
  },
  'gram-a21-u06': {
    titleDe: 'Die Potentialform (可能形 — „können“)',
    formationRuleDe: 'Godan: u→e+る | Ichidan: る→られる | する→できる | 来る→こられる',
    coreExplanationDe: 'Mit der Potentialform drückt man erworbene Fähigkeiten und situative Möglichkeiten aus. Das Objekt eines Potentialverbs steht typischerweise mit が statt を (漢字が読める).',
    keyTipDe: 'Im gesprochenen Japanisch hört man bei Ichidan-Verben oft verkürzte Formen ohne ら (食べれる), doch im Standard- und Schriftjapanisch gilt られる.',
    registerNoteDe: 'Alltags- und schriftsprachlicher Standard; prägnanter als 〜ことができる.',
    germanBridgeDe: {
      pattern: 'Verb selbst wird zum Potentialverb (statt Modalverb „können“)',
      comparisonDe: 'Statt wie im Deutschen das Modalverb „können“ hinzuzufügen, wandelt das Japanische das Vollverb selbst um (読む → 読める) und markiert das Ziel mit が.',
    },
    englishBridgeEn: {
      pattern: 'Potential verb conjugation + が ("can do")',
      comparisonEn: 'Potential verbs behave like Ichidan stative verbs and typically shift the object marker from を to が.',
    },
    examplesDe: {
      0: 'Ich kann inzwischen ein wenig Kanji lesen.',
      1: 'Kann man in diesem Geschäft mit Karte bezahlen?',
    },
  },
  'gram-a21-u07': {
    titleDe: 'Erfahrungen und Indefinitpronomen (Fragewort + か・も・でも)',
    formationRuleDe: 'Vたことがある / VたりVたりする / Fragewort + か・も・でも',
    coreExplanationDe: 'Fragewörter (だれ・なに・どこ・いつ) bilden systematisch Indefinitpronomen: + か = unbestimmt („jemand/etwas“), + も + Negation = vollständig verneint („niemand/nichts“), + でも = uneingeschränkt („jeder/alles“).',
    keyTipDe: '「だれでも」 steht in bejahten Sätzen („jeder beliebige“), 「だれも〜ない」 in verneinten Sätzen („niemand“).',
    registerNoteDe: 'Systematische Grundstruktur in allen Stilebenen.',
    germanBridgeDe: {
      pattern: 'だれか (jemand) / だれも〜ない (niemand) / だれでも (jeder)',
      comparisonDe: 'Wo das Deutsche eigene Wörter (jemand, niemand, jeder) besitzt, leitet das Japanische alle drei Reihen regelmäßig direkt vom Fragewort ab.',
    },
    englishBridgeEn: {
      pattern: 'Wh-word + か (some-) / も+neg (no-) / でも (any-/every-)',
      comparisonEn: 'Japanese derives indefinite pronouns systematically by attaching か, も (+ negative), or でも to question words.',
    },
    examplesDe: {
      0: 'Ich war schon einmal auf Hokkaido, aber noch nicht auf Okinawa.',
      1: 'Jeder kann diesen Park frei betreten.',
      2: 'Im Kühlschrank war überhaupt nichts.',
    },
  },
  'gram-a21-u08': {
    titleDe: 'Eigene Wünsche, Wünsche Dritter und Bitten (〜たい・〜たがる・〜てほしい)',
    formationRuleDe: 'Vます-Stamm + たい / たがる / [Person] に Vてほしい',
    coreExplanationDe: 'Eigene Wünsche nennt man mit 〜たい, beobachtbare Wünsche Dritter mit 〜たがっている („scheint zu wollen“), und Wünsche an andere Menschen mit 「[Person] に 〜てほしい」 („ich möchte, dass … tut“).',
    keyTipDe: 'Für „ich möchte, dass jemand etwas nicht tut“ verwendet man 「〜ないでほしい」.',
    registerNoteDe: 'Vertraut bis neutral höflich; gegenüber Vorgesetzten nutzt man statt 〜てほしい lieber 〜ていただきたい.',
    germanBridgeDe: {
      pattern: 'Strenge Perspektivtrennung zwischen 1. Person (たい) und 3. Person (たがる)',
      comparisonDe: 'Im Deutschen sagt man problemlos „Mein Bruder will ein Fahrrad“. Im Japanischen darf man innere Gefühle Dritter nicht direkt behaupten — man nutzt die beobachtende Endung たがる / ほしがっている.',
    },
    englishBridgeEn: {
      pattern: 'たい (my wish) vs. たがっている (third-party wish) vs. てほしい (want someone to)',
      comparisonEn: 'Japanese restricts plain たい/欲しい to first-person statements and uses たがる/ほしがる for observable third-person desires.',
    },
    examplesDe: {
      0: 'Mein jüngerer Bruder wünscht sich ein neues Fahrrad.',
      1: 'Ich möchte, dass alle etwas langsamer sprechen.',
      2: 'Mir wurde gesagt, ich solle mich nicht überanstrengen.',
    },
  },
  'gram-a21-u09': {
    titleDe: 'Sachliche Gründe (ので) und Hintergrunderklärung (んです・のです)',
    formationRuleDe: 'Grundform (Nomen/な-Adj. + な) + ので / んです・のです',
    coreExplanationDe: 'ので nennt sachliche, höfliche Ursachen; んです (formeller: のです) erklärt einen sichtbaren Hintergrund oder fragt mitfühlend nach den Umständen einer Situation.',
    keyTipDe: 'Nach Nomen und な-Adjektiven tritt vor ので und んです zwingend な an die Stelle von だ: 「祝日なので」「静かなんです」.',
    registerNoteDe: 'Kernstruktur für höfliche Erklärungen, Rückfragen und Entschuldigungen.',
    germanBridgeDe: {
      pattern: 'ので („da“, sachlich) · んです („nämlich / es ist nämlich so, dass …“)',
      comparisonDe: 'Die Nuance von んです entspricht oft deutschen Modalpartikeln wie „nämlich“, „denn“ oder „eigentlich“ („Was ist denn los? Sie sehen so blass aus.“).',
    },
    englishBridgeEn: {
      pattern: 'ので (objective "since/because") & んです (explanatory context)',
      comparisonEn: 'Use んです to signal that a statement explains shared visible context or to ask for an explanation gently.',
    },
    examplesDe: {
      0: 'Weil der Zug Verspätung hatte, bin ich etwas zu spät gekommen.',
      1: 'Was ist denn passiert? Sie sehen ganz blass aus.',
    },
  },
  'gram-a21-u10': {
    titleDe: 'Natürliche Wahrnehmung (見える・聞こえる) vs. Potential & Pläne (つもり・予定)',
    formationRuleDe: 'N が 見える・聞こえる vs. 見られる・聞ける | Vる + つもりだ / 予定だ',
    coreExplanationDe: '見える und 聞こえる beschreiben, was von selbst sichtbar oder hörbar ist, während 見られる und 聞ける eine situative Gelegenheit oder Fähigkeit meinen. Bei Plänen trennt つもりだ persönliche Absichten von festen Terminen (予定だ).',
    keyTipDe: 'つもりだ drückt den eigenen Vorsatz aus; 予定だ passt zu objektiven Terminen wie Geschäftsreisen oder Fahrplänen.',
    registerNoteDe: 'Alltags- und Berufskommunikation rund um Eindrücke und Terminplanung.',
    germanBridgeDe: {
      pattern: '見える („ist zu sehen“) vs. 見られる („kann man sehen“) · つもり („vorhaben“) vs. 予定 („geplant sein“)',
      comparisonDe: 'Das Deutsche trennt ähnlich zwischen „von hier sieht man den Fuji“ (見える) und „dort kann man den Film ansehen“ (見られる) sowie zwischen persönlichem Vorsatz (つもり) und offiziellem Termin (予定).',
    },
    englishBridgeEn: {
      pattern: '見える/聞こえる (naturally visible/audible) & つもり (intention) vs. 予定 (schedule)',
      comparisonEn: 'Distinguish effortless sensory perception from conditional ability, and personal intention from a confirmed schedule.',
    },
    examplesDe: {
      0: 'An klaren Tagen ist von diesem Fenster aus der Berg Fuji zu sehen.',
      1: 'Nächsten Monat habe ich planmäßig eine Geschäftsreise nach Osaka.',
      2: 'Ich habe vor, dieses Jahr jeden Tag Tagebuch zu schreiben.',
    },
  },
  'gram-a21-u11': {
    titleDe: 'Absichten, Entschlüsse und Ratschläge (つもり・ことにする・たほうがいい)',
    formationRuleDe: 'Vる/Vない + つもり | Vる + ことにする | Vた/Vない + ほうがいい',
    coreExplanationDe: 'つもり drückt eine bestehende Absicht aus, ことにする einen bewusst gefassten Entschluss und Vたほうがいい / Vないほうがいい einen klaren praktischen Rat.',
    keyTipDe: 'Bei einem positiven Ratschlag steht vor ほうがいい standardmäßig die た-Form (寝たほうがいい), bei einem abratenden Rat die ない-Form (食べないほうがいい).',
    registerNoteDe: '〜たほうがいい wirkt recht direkt — gegenüber Vorgesetzten wählt man weichere Empfehlungen.',
    germanBridgeDe: {
      pattern: 'ことにする („sich entschließen“) · Vたほうがいい („es wäre besser, wenn … / du solltest“)',
      comparisonDe: 'Achten Sie darauf, dass bei Vたほうがいい die Vergangenheitsform た keine Vergangenheit bezeichnet, sondern einen hypothetischen Ratschlag („besser früh schlafen gehen“).',
    },
    englishBridgeEn: {
      pattern: 'ことにする ("decide to") & Vた/Vない + ほうがいい ("had better / shouldn’t")',
      comparisonEn: 'Positive advice pairs past plain Vた with ほうがいい, whereas negative advice pairs Vない with ほうがいい.',
    },
    examplesDe: {
      0: 'Für meine Gesundheit habe ich beschlossen, jeden Tag spazieren zu gehen.',
      1: 'Wenn man erkältet ist, sollte man früh schlafen gehen.',
    },
  },
  'gram-a21-u12': {
    titleDe: 'Volitivform (〜よう), Vorhaben und Mengenbegrenzer (だけ・くらい・ほど・ずつ)',
    formationRuleDe: 'Vよう / Vようと思う | N + だけ / くらい / ほど / ずつ',
    coreExplanationDe: 'Die Volitivform (〜よう) formuliert zwanglose Vorschläge oder eigene Vorhaben (〜ようと思う / 〜ようと思っている). Die Partikeln だけ (nur), くらい (ungefähr), ほど (so sehr wie) und ずつ (jeweils) präzisieren Mengen und Grade.',
    keyTipDe: '〜ようと思う bezeichnet einen spontanen Gedanken, 〜ようと思っている dagegen einen schon länger gehegten Plan.',
    registerNoteDe: 'Allein stehend vertraut, mit と思います / と思っています neutral höflich.',
    germanBridgeDe: {
      pattern: 'Vようと思っている („haben vor“) · だけ (nur) · くらい (etwa) · ほど (so … wie) · ずつ (jeweils)',
      comparisonDe: 'Im verneinten Vergleich (去年ほど雪が降らなかった) entspricht ほど exakt dem deutschen „nicht so … wie letztes Jahr“; ずつ entspricht „jeweils / pro Tag“.',
    },
    englishBridgeEn: {
      pattern: 'Volitional 〜ようと思う ("plan to") & だけ / くらい / ほど / ずつ',
      comparisonEn: 'Use 〜ようと思っている for ongoing plans and ほど with negatives ("not as much as") to compare degree.',
    },
    examplesDe: {
      0: 'Ich habe vor, jeden Tag zehn neue Kanji zu lernen.',
      1: 'Zu Fuß dauert es etwa zehn Minuten bis zum Bahnhof.',
      2: 'Dieses Jahr hat es nicht so viel geschneit wie letztes Jahr.',
    },
  },

  // ==================== A2.2 ====================
  'gram-a22-u01': {
    titleDe: 'Attributsätze (Relativsätze)',
    formationRuleDe: '[Teilsatz in Grundform (Subjekt mit が oder の)] + Nomen',
    coreExplanationDe: 'Im Japanischen gibt es keine Relativpronomen („der/die/das“): Der gesamte beschreibende Satz steht in der Grundform unmittelbar vor dem Nomen. Sein Subjekt trägt が (oder の), niemals は.',
    keyTipDe: 'Aus 「母は作りました」 wird vor dem Nomen 「母が作ったお弁当」 — das Thema は wechselt zwingend zu が.',
    registerNoteDe: 'Schlüsselstruktur in allen gesprochenen und geschriebenen Textsorten.',
    germanBridgeDe: {
      pattern: 'Vorangestellter Relativsatz ohne Relativpronomen (wie erweitertes Partizipialattribut)',
      comparisonDe: 'Im Deutschen stehen Relativsätze hinter dem Nomen („das Bento, das meine Mutter gemacht hat“). Denken Sie im Japanischen an deutsche Partizipialattribute („das von meiner Mutter zubereitete Bento“) — genau so steht alles vor dem Nomen!',
    },
    englishBridgeEn: {
      pattern: '[Plain-form clause with が/の subject] + Head Noun',
      comparisonEn: 'Japanese places the entire modifying clause directly before the noun with zero relative pronoun ("who/which/that").',
    },
    examplesDe: {
      0: 'Das ist das Bento, das meine Mutter für mich zubereitet hat.',
      1: 'Ich suche jemanden, der Japanisch sprechen kann.',
    },
  },
  'gram-a22-u02': {
    titleDe: 'Gleichzeitigkeit (〜ながら) und fortdauernder Zustand (〜まま・〜っぱなし)',
    formationRuleDe: 'Vます-Stamm + ながら | Vた/Nの + まま | Vます-Stamm + っぱなし',
    coreExplanationDe: 'ながら verbindet zwei gleichzeitige Handlungen desselben Subjekts (das hintere Verb ist die Haupthandlung). まま beschreibt neutral einen unveränderten Zustand, っぱなし kritisiert ein achtloses Belassen.',
    keyTipDe: 'Bei 〜ながら müssen beide Teilsätze dasselbe Subjekt haben; bei zwei verschiedenen Personen verwendet man 〜間に.',
    registerNoteDe: 'ながら und まま sind stilistisch neutral; っぱなし gehört vorwiegend in die Alltagssprache.',
    germanBridgeDe: {
      pattern: 'ながら („während / nebenbei“) · まま („mit … an / unverändert“) · っぱなし („einfach offen/an lassen“)',
      comparisonDe: 'Achten Sie auf die Gewichtung bei ながら: Das zweite Verb ist immer die Haupttätigkeit („Während ich Radio höre, mache ich Frühstück“).',
    },
    englishBridgeEn: {
      pattern: 'V-stem + ながら ("while doing") / Vた + まま ("still in that state") / っぱなし ("left carelessly")',
      comparisonEn: 'The main action always comes last in a ながら sentence, and both clauses must share the same subject.',
    },
    examplesDe: {
      0: 'Ich mache Frühstück, während ich Radio höre.',
      1: 'Bitte betreten Sie das Zimmer nicht mit angezogenen Schuhen.',
      2: 'Weil ich das Haus verließ und das Fenster weit offen ließ, wurde das Zimmer kalt.',
    },
  },
  'gram-a22-u03': {
    titleDe: 'Zeitsätze: Vる時 vs. Vた時 und Begleithandlungen',
    formationRuleDe: 'Vる/Vた + とき | Vます-Stamm + ながら | Vる前に / Vた後で',
    coreExplanationDe: 'Vor とき bestimmt der Aspekt die Bedeutung: Vる + とき liegt vor oder auf dem Weg zum Ereignis, Vた + とき liegt nach dessen Abschluss. Vor 前に steht immer die Wörterbuchform, vor 後で immer die た-Form.',
    keyTipDe: 'Vergleichen Sie 「日本へ行くとき買った」 (vor der Abreise gekauft) mit 「日本へ行ったとき買った」 (nach der Ankunft in Japan gekauft).',
    registerNoteDe: 'Neutraler Standard für jede chronologische Schilderung.',
    germanBridgeDe: {
      pattern: 'Relatives Tempus vor とき, 前に und 後で (unabhängig vom Hauptsatztempus)',
      comparisonDe: 'Anders als im Deutschen, wo „bevor ich ging“ im Präteritum stehen kann, erzwingt das Japanische vor 前に zwingend die Wörterbuchform (行く前に) und vor 後で die た-Form (行った後で).',
    },
    englishBridgeEn: {
      pattern: 'Vる とき (before/en route) vs. Vた とき (after completion); Vる前に / Vた後で',
      comparisonEn: 'Verb tense before とき, 前に, and 後で reflects completion relative to the main clause, not absolute past/future time.',
    },
    examplesDe: {
      0: 'Ich jogge, während ich Musik höre.',
      1: 'Bitte schalte das Licht aus, wenn du das Haus verlässt.',
    },
  },
  'gram-a22-u04': {
    titleDe: 'Perspektive beim Geben und Nehmen (あげる・くれる・もらう)',
    formationRuleDe: 'Geber は Empfänger に Sache を あげる/くれる | Empfänger は Geber に/から もらう',
    coreExplanationDe: 'Das Japanische codiert die soziale Richtung direkt im Verb: あげる gibt nach außen, くれる gibt in Richtung Sprecher/eigene Gruppe (Subjekt = Geber), もらう betrachtet denselben Vorgang aus Sicht des Empfängers.',
    keyTipDe: 'Verwenden Sie niemals あげる, wenn jemand Ihnen etwas gibt! Es muss zwingend 「友達が私にくれた」 oder 「私は友達にもらった」 heißen.',
    registerNoteDe: 'Höhere Höflichkeitsstufen: くださる (respektvolles くれる) und いただく (bescheidenes もらう).',
    germanBridgeDe: {
      pattern: '„Geben“ gespalten in あげる (weg von mir) und くれる (hin zu mir)',
      comparisonDe: 'Im Deutschen reicht ein einziges Verb „schenken/geben“; im Japanischen steuert die Sprecherperspektive zwingend die Verbwahl — eine der wichtigsten Umstellungen für Deutschsprachige.',
    },
    englishBridgeEn: {
      pattern: 'あげる (outward give) vs. くれる (inward give to me/us) vs. もらう (receive)',
      comparisonEn: 'Always choose くれる when someone gives to you or your in-group, and switch to もらう when making the recipient the sentence topic.',
    },
    examplesDe: {
      0: 'Ein älterer Kommilitone hat mir ein Nachschlagewerk geschenkt.',
      1: 'Zu meinem Geburtstag habe ich einen Brief von einem Freund bekommen.',
    },
  },
  'gram-a22-u05': {
    titleDe: 'Gefallen und Dankbarkeit (〜てあげる・〜てくれる・〜てもらう)',
    formationRuleDe: 'Vて + あげる / くれる / もらう (・いただく)',
    coreExplanationDe: 'Verbunden mit der て-Form drücken die Geben-Nehmen-Verben aus, dass eine Handlung jemandem als Gefallen oder Hilfe erwiesen wird — ein zentraler Ausdruck von Wärme und Dankbarkeit im Japanischen.',
    keyTipDe: 'Sagen Sie gegenüber Fremden oder Vorgesetzten nicht direkt 「〜てあげます」 („ich tue das für Sie“), da dies herablassend wirken kann; nutzen Sie stattdessen 「〜ましょうか」.',
    registerNoteDe: 'Alltagshöflich; 〜ていただけますか ist die Standardform für sehr höfliche Bitten.',
    germanBridgeDe: {
      pattern: 'Hilfsverben der Wohltat statt bloßem Dativ („für jemanden“)',
      comparisonDe: 'Wo das Deutsche schlicht sagt „Der Lehrer korrigierte meinen Aufsatz“, markiert das Japanische die Dankbarkeit explizit am Verb (直してくれた / 直してもらった).',
    },
    englishBridgeEn: {
      pattern: 'Vて + あげる / くれる / もらう (doing or receiving a favor)',
      comparisonEn: 'Japanese explicitly marks interpersonal benefit on the verb; use 〜ましょうか rather than 〜てあげます when offering help to strangers or superiors.',
    },
    examplesDe: {
      0: 'Als ich mich verlief, hat mir eine freundliche Person den Weg gezeigt.',
      1: 'Ich habe meinen Aufsatz von meiner Lehrerin korrigieren lassen.',
    },
  },
  'gram-a22-u06': {
    titleDe: 'Aspekt-Hilfsverben (〜てみる・〜ておく・〜てしまう)',
    formationRuleDe: 'Vて + みる (Versuch) | おく (Vorbereitung) | しまう (Abschluss/Bedauern)',
    coreExplanationDe: 'Diese drei Hilfsverben verleihen Aussagen lebendige Sprechernuancen: 〜てみる („mal ausprobieren“), 〜ておく („vorsorglich schon mal erledigen“) und 〜てしまう („vollständig abschließen“ oder „leider/versehentlich passieren“).',
    keyTipDe: 'In der Umgangssprache verschmelzen ておく → とく, てしまう → ちゃう und でしまう → じゃう. Der Kontext klärt, ob 〜てしまう Stolz über den Abschluss oder Bedauern ausdrückt.',
    registerNoteDe: 'Äußerst häufig sowohl in der Alltagssprache als auch in geschriebenen Texten.',
    germanBridgeDe: {
      pattern: 'てみる („mal …“), ておく („schon mal / im Voraus“), てしまう („ganz / leider“)',
      comparisonDe: 'Was das Deutsche über kleine Adverbien und Modalpartikeln („mal“, „schon mal“, „leider“) ausdrückt, verankert das Japanische direkt als Hilfsverb nach der て-Form.',
    },
    englishBridgeEn: {
      pattern: 'Vて + みる ("try doing"), おく ("do in advance"), しまう ("finish completely / accidentally")',
      comparisonEn: 'Compact verbal auxiliaries carry speaker attitudes that English expresses with adverbs like "in advance" or "accidentally".',
    },
    examplesDe: {
      0: 'Ich werde die Unterlagen vor der Besprechung schon im Voraus durchlesen.',
      1: 'Ich habe leider den letzten Zug verpasst.',
    },
  },
  'gram-a22-u07': {
    titleDe: 'Geschichtete Attribute (G101) und Relativsatz-Subjekte (が / の)',
    formationRuleDe: '[Mehrere Attribute / Grundform-Teilsatz mit が oder の] + Bezugsnomen',
    coreExplanationDe: 'Vertieft G101: Mehrere Adjektive und ganze Relativsätze lassen sich vor einem Bezugsnomen sauber staffeln. Das eingebettete Subjekt steht stets mit が (oder stilistisch mit の in kurzen deskriptiven Attributen), niemals mit は.',
    keyTipDe: 'Beachten Sie den Partikelwechsel: 「姉はケーキを作りました」 → 「姉が作ったケーキ」 („der Kuchen, den meine Schwester gebacken hat“). Ein は im Attributsatz sprengt die Satzklammer.',
    registerNoteDe: 'Grundlegend für gesprochenes, journalistisches und formelles Japanisch.',
    germanBridgeDe: {
      pattern: 'Gestaffelte Voranstellung: [Relativsatz] + [Adjektiv] + [Bezugsnomen]',
      comparisonDe: 'Lesen Sie lange japanische Nominalphrasen rückwärts vom Bezugsnomen her: zuerst das Kernnomen identifizieren, dann die davor gestaffelten Attribute schichtweise auflösen.',
    },
    englishBridgeEn: {
      pattern: 'Layered modifiers before head noun + が/の subject inside relative clause',
      comparisonEn: 'Japanese stacks clause and adjective modifiers before the head noun; switch topic は to が (or の) inside the embedded clause.',
    },
    examplesDe: {
      0: 'Das ist eine wunderschöne Teeschale, die meine Mutter in Kyoto für mich gekauft hat.',
      1: 'Ich war in der ruhigen neuen Buchhandlung, die vor dem Bahnhof eröffnet hat.',
      2: 'Ich habe heute Morgen die Unterlagen gemailt, über die wir gestern gesprochen haben.',
    },
  },
  'gram-a22-u08': {
    titleDe: 'Zitieren, indirekte Rede und Weitergeben von Anweisungen (〜と言う・〜と思う・〜ように言う)',
    formationRuleDe: 'Grundform + と言う / と思う | Vる/Vない + ように言う / 伝える',
    coreExplanationDe: 'Aussagen und Gedanken werden in der Grundform mit と zitiert; Namen und Begriffe mit 〜という N eingeführt; indirekte Bitten, Warnungen und Anweisungen gibt man über Vる/Vない + ように言う weiter.',
    keyTipDe: 'Übertragen Sie „Der Arzt sagte mir, ich solle mich ausruhen“ indirekt nicht als 休んでくださいと言いました, sondern als 「休むように言われました」.',
    registerNoteDe: 'Im Gespräch höflich 〜と思います / 〜と言っていました; in Berichten in der Grundform.',
    germanBridgeDe: {
      pattern: 'Zitierpartikel と statt Konjunktiv I („er sagte, er komme …“)',
      comparisonDe: 'Das Japanische braucht keinen Konjunktiv I für indirekte Rede: Es schließt einfach die unveränderte Grundform mit と an — und nutzt für weitergegebene Aufforderungen Vる/Vない + ように言う.',
    },
    englishBridgeEn: {
      pattern: 'Plain clause + と 言う/思う (quotes) & Vる/Vない + ように言う (indirect commands)',
      comparisonEn: 'No tense backshifting is needed in Japanese indirect quotes; report instructions using Vる/Vない + ように言う.',
    },
    examplesDe: {
      0: 'Der Arzt hat mir geraten, jeden Tag viel Wasser zu trinken.',
      1: 'Herr Tanaka sagte, dass er ab nächster Woche in eine neue Abteilung wechselt.',
      2: 'Das ist ein berühmter alter Tempel namens Kiyomizu-dera.',
    },
  },
  'gram-a22-u09': {
    titleDe: 'Allmählicher Wandel und bewusste Gewohnheiten (〜ようになる・〜ようにする)',
    formationRuleDe: 'Potential/nicht-willentlich + ようになる | Willensverb + ようにする(・している)',
    coreExplanationDe: 'Stellt natürliche Übergänge bei Fähigkeiten und Zuständen (日本語が読めるようになった „kann inzwischen lesen“) bewusster Gewohnheitsbildung (毎日歩くようにしている „achte darauf, täglich zu gehen“) gegenüber.',
    keyTipDe: '〜ようにしている hebt eine laufend gepflegte Lebensgewohnheit hervor, während 〜ようにします einen aktuellen Vorsatz betont.',
    registerNoteDe: 'Standard im höflichen und vertrauten Japanisch.',
    germanBridgeDe: {
      pattern: 'ようになる („inzwischen können / dazu kommen“) vs. ようにする („darauf achten, zu …“)',
      comparisonDe: 'Unterscheiden Sie klar: ようになる drückt das Ergebnis einer Entwicklung aus, ようにする das aktive eigene Bemühen.',
    },
    englishBridgeEn: {
      pattern: 'ようになる ("become able to / come to") vs. ようにする ("make a point of doing")',
      comparisonEn: 'Use ようになる for organic shifts in ability or state and ようにする/している for deliberate daily effort.',
    },
    examplesDe: {
      0: 'In letzter Zeit kann ich die Nachrichten ein wenig ohne Untertitel verstehen.',
      1: 'Für meine Gesundheit achte ich darauf, abends keine Süßigkeiten zu essen.',
      2: 'Mit dem Einzug des Herbstes sind die Morgen und Abende recht kühl geworden.',
    },
  },
  'gram-a22-u10': {
    titleDe: 'Alltägliche Konditionalformen: 〜たら und 〜と',
    formationRuleDe: 'Grundform Vergangenheit + ら (〜たら) | Grundform Nicht-Vergangenheit + と',
    coreExplanationDe: '〜たら ist die vielseitigste Bedingung für einmalige künftige Fälle („wenn / sobald“). 〜と drückt zwangsläufige Naturgesetze, Gerätebedienung und Wegbeschreibungen aus.',
    keyTipDe: 'Nach 〜と stehen niemals Bitten, Einladungen oder Absichten (ください, ましょう, つもり) — nutzen Sie dafür immer 〜たら.',
    registerNoteDe: 'Zentraler Bestandteil alltäglicher Gespräche.',
    germanBridgeDe: {
      pattern: '〜たら („wenn / sobald“, universell) vs. 〜と („immer wenn“, automatisch)',
      comparisonDe: 'Während das Deutsche beides mit „wenn“ ausdrückt, verbietet 〜と persönliche Aufforderungen im Hauptsatz: „Wenn du ankommst, schreib mir“ verlangt zwingend 着いたら.',
    },
    englishBridgeEn: {
      pattern: '〜たら (versatile "if/when/once") vs. 〜と (automatic "whenever")',
      comparisonEn: 'Reserve 〜と for inevitable natural, mechanical, or habitual results; use 〜たら whenever requests or intentions follow.',
    },
    examplesDe: {
      0: 'Sobald du am Bahnhof ankommst, schreib mir bitte eine Nachricht.',
      1: 'Wenn man diesen Knopf drückt, kommt heißes Wasser heraus.',
    },
  },
  'gram-a22-u11': {
    titleDe: 'Richtungs- und Verlaufsaspekt (G121: 〜ていく・〜てくる) & Vorbereitung',
    formationRuleDe: 'Vて + いく (weg / in die Zukunft) | Vて + くる (her / bis jetzt)',
    coreExplanationDe: 'Vertieft G121 neben 〜ておく und 〜てみる: 〜てくる und 〜ていく markieren sowohl räumliche Bewegung („holen und zurückkommen“) als auch zeitliche Entwicklung bis zur Gegenwart (寒くなってきた) oder weiter in die Zukunft (これからも増えていく).',
    keyTipDe: 'Verwenden Sie 〜てきた für Veränderungen bis heute („habe mich allmählich gewöhnt“) und 〜ていく für Entwicklungen ab jetzt in die Zukunft.',
    registerNoteDe: 'Neutral bis höflich; Verkürzungen wie 〜とく und 〜ちゃう gehören ins lockere Gespräch.',
    germanBridgeDe: {
      pattern: '〜てくる („allmählich geworden / hin und zurück“) vs. 〜ていく („weiterhin in Zukunft“)',
      comparisonDe: 'Im Deutschen muss man zeitliche Richtung über Adverbien („allmählich“, „auch künftig weiter“) ausdrücken; das Japanische nutzt dafür elegant die Bewegungsverben くる und いく.',
    },
    englishBridgeEn: {
      pattern: 'Vて + くる (up to now / go and come back) vs. Vて + いく (from now onward)',
      comparisonEn: 'くる anchors movement or change toward the speaker’s present standpoint; いく projects action or trends forward into the future.',
    },
    examplesDe: {
      0: 'Ich hole mir kurz etwas zu trinken am Bahnhofskiosk und bin gleich zurück.',
      1: 'In letzter Zeit sind die Tage plötzlich kürzer geworden.',
      2: 'Ich möchte mein Japanischlesen auch künftig weiter fortsetzen.',
    },
  },
  'gram-a22-u12': {
    titleDe: 'Problemlösung: Bedauern (〜ばよかった), indirekte Fragen (かどうか) & Gesprächspartikeln',
    formationRuleDe: 'Vばよかった / Vなければよかった | Grundform (ohne だ) + かどうか | 〜っけ / じゃないか',
    coreExplanationDe: 'Vermittelt wichtige Werkzeuge für Alltagssituationen: nachträgliches Bedauern (もっと早く出ればよかった „hätte ich doch …“), eingebettete Ob-Fragen (間に合うかどうか分からない) und natürliche Gesprächspartikeln zur Rückversicherung (っけ, じゃないか).',
    keyTipDe: 'Nach Nomen und な-Adjektiven entfällt だ vor かどうか: 「休みかどうか」 (niemals 「休みだかどうか」).',
    registerNoteDe: 'かどうか und ばよかった passen auch in höfliche Rede; っけ und じゃないか sind umgangssprachlich.',
    germanBridgeDe: {
      pattern: 'Vばよかった = Konjunktiv II Vergangenheit („hätte ich bloß …“) · かどうか = „ob … oder nicht“',
      comparisonDe: '〜ばよかった entspricht direkt dem deutschen irrealen Wunsch/Bedauern („Hätte ich doch einen Schirm mitgenommen!“), und かどうか genau dem Nebensatz mit „ob“.',
    },
    englishBridgeEn: {
      pattern: 'Vばよかった ("should have") / かどうか ("whether or not") / っけ ("remind me...")',
      comparisonEn: 'Drop だ before かどうか after nouns and な-adjectives, and use ばよかった / なければよかった for hindsight regret.',
    },
    examplesDe: {
      0: 'Ich habe bereut, keinen Regenschirm mitgenommen zu haben.',
      1: 'Ich weiß noch nicht, ob ich es rechtzeitig zur morgigen Besprechung schaffe.',
      2: 'Moment — war der Besprechungsraum im dritten Stock, erinnerst du dich?',
    },
  },
};
