import { GrammarLessonGermanOverlay } from './grammarLessonsGermanOverlayA1A2';

// C1.1 (10) + C1.2 (10) = 20 grammar lessons
export const GRAMMAR_LESSONS_DE_C1: Record<string, GrammarLessonGermanOverlay> = {
  // ==================== C1.1 ====================
  'gram-c11-u01': {
    titleDe: 'Schattierungen formeller Konzession (とはいえ・であれ・といえども)',
    formationRuleDe: 'Grundform/N + とはいえ | N + であれ | Grundform/N + といえども',
    coreExplanationDe: 'Trennt drei gehobene Konzessivformen: とはいえ räumt eine offenkundige Tatsache sachlich ein („wenngleich“), であれ schließt jede Fallunterscheidung ein („sei es …“) und といえども betont schriftsprachlich, dass selbst höchste Autorität keine Ausnahme bildet („selbst wenn …“).',
    keyTipDe: 'といえども klingt bei banalen Alltagsthemen übertrieben; es gehört in gewichtige Kontexte wie Prinzipien, Verantwortung, Fachkompetenz oder Geschichte.',
    registerNoteDe: 'Leitartikel, Essays, gehobene Reden und akademische Schriftsprache.',
    germanBridgeDe: {
      pattern: 'とはいえ („wenngleich“) · であれ („sei es …“) · といえども („und sei man noch so …“)',
      comparisonDe: 'Entspricht dem feinen deutschen Stilgefälle von sachlichem „wenngleich“ bis zu gehoben-rhetorischem „selbst ein noch so erfahrener Fachmann …“. Nach Nomen entfällt だ vor とはいえ und といえども.',
    },
    englishBridgeEn: {
      pattern: 'とはいえ ("albeit") / であれ ("be it...") / といえども ("even though one may be...")',
      comparisonEn: 'Reserve といえども for elevated prose and weighty principles; omit だ directly after nouns before とはいえ and といえども.',
    },
    examplesDe: {
      0: 'Wenngleich es schon Frühling ist, liegt in den Bergregionen noch Schnee.',
      1: 'Selbst ein außerordentlich erfahrener Fachmann kann Fehler begehen.',
    },
  },
  'gram-c11-u02': {
    titleDe: 'Vergeblichkeit und zugespitzte Bedingungen (たところで・とあれば・ものなら)',
    formationRuleDe: 'Vた + ところで („selbst wenn … vergeblich“) | Grundform/N + とあれば | Potential/Volitiv + ものなら',
    coreExplanationDe: 'たところで betont, dass eine Handlung am Ergebnis nichts mehr ändert; とあれば signalisiert volle Bereitschaft für einen besonderen Zweck („wenn es darum geht, …“); ものなら entwirft eine folgenschwere oder kaum reale Hypothese.',
    keyTipDe: 'Auf Vたところで folgt stets eine ernüchternde oder verneinte Konsequenz (意味がない, 変わらない, 間に合わない).',
    registerNoteDe: 'Formelle Kommentare, Kritiken, Essays und Reden.',
    germanBridgeDe: {
      pattern: 'Vたところで („es nützt nichts, selbst wenn …“) · とあれば („wenn es um … geht“) · ものなら („sollte man etwa …“)',
      comparisonDe: 'Entspricht idiomatischen deutschen Wendungen mit Konjunktiv II: „Selbst wenn man es jetzt bereute, …“ (たところで) und „Sollte man so etwas wagen, dann …“ (ようものなら).',
    },
    englishBridgeEn: {
      pattern: 'Vたところで ("even if... it’s futile") / とあれば ("if it’s for the sake of") / ものなら ("if one ever dared")',
      comparisonEn: 'Always follow Vたところで with a negative or futile outcome.',
    },
    examplesDe: {
      0: 'Selbst wenn man es jetzt bereut, kehrt die vergangene Zeit nicht zurück.',
      1: 'Wenn es darum geht, lokale Traditionen zu bewahren, scheue ich keine Mühe.',
    },
  },
  'gram-c11-u03': {
    titleDe: 'Implizite Voraussetzungen und verstärkte Kausalität (〜てこそ・〜だけに・〜からこそ)',
    formationRuleDe: 'Vてこそ | [Grundform/N] だけに | [Grundform] からこそ | 〜どころか',
    coreExplanationDe: 'てこそ hebt die unerlässliche Bedingung hervor („erst dadurch, dass …“), だけに verbindet ein Ergebnis stimmig mit einer hohen Erwartung („gerade weil …“), und からこそ dreht einen scheinbaren Nachteil in den eigentlichen Grund um.',
    keyTipDe: 'からこそ wirkt besonders stark, wenn aus einem scheinbaren Hindernis besondere Wertschätzung oder Entschlossenheit erwächst („gerade weil es schwer ist, lohnt es sich“).',
    registerNoteDe: 'Essays, Kommentare und überzeugende öffentliche Reden.',
    germanBridgeDe: {
      pattern: 'てこそ („erst indem …“) · だけに („umso mehr, als …“) · からこそ („gerade weil …“)',
      comparisonDe: 'Im Deutschen liefern Fokuspartikeln wie „erst“, „umso mehr“ und „gerade weil“ exakte Entsprechungen für die rhetorische Zuspitzung dieser drei Konstruktionen.',
    },
    englishBridgeEn: {
      pattern: 'Vてこそ ("only by doing...") / だけに ("all the more because") / からこそ ("precisely because")',
      comparisonEn: 'All three sharpen causal focus to highlight an indispensable condition or counterintuitive reason.',
    },
    examplesDe: {
      0: 'Erst durch die Auseinandersetzung mit anderen Werten erkennt man die eigenen Annahmen.',
      1: 'Gerade weil das Projekt jahrelang vorbereitet worden war, wurde der Abbruch zutiefst bedauert.',
      2: 'Von einer Annäherung konnte keine Rede sein — im Gegenteil, die Debatte vertiefte die Kluft noch.',
    },
  },
  'gram-c11-u04': {
    titleDe: 'Ellipsen, Referenzketten und Textkohäsion in langer Prosa (この・その・こうした・同〜)',
    formationRuleDe: 'こうした N / この点 / それを踏まえ / 同氏・同社 / Nullsubjekt (Ellipse)',
    coreExplanationDe: 'Trainiert das präzise Verfolgen von Verweisausdrücken (こうした, この点, 同氏 „der Genannte“), die ganze vorherige Absätze bündeln, sowie das sichere Auflösen ausgelassener Subjekte anhand von Keigo, Geben-Nehmen-Verben und Perspektive.',
    keyTipDe: 'Wenn kein Subjekt genannt ist, verraten Verbperspektive (くれる/もらう, 尊敬語/謙譲語, transitiv/intransitiv) verlässlich, wer handelt.',
    registerNoteDe: 'Anspruchsvoller Journalismus, Fachaufsätze und Strategieberichte.',
    germanBridgeDe: {
      pattern: 'Nullsubjekt ohne Personalpronomen + kompakte Rückverweise (こうした・同氏)',
      comparisonDe: 'Während das Deutsche Subjektpronomen („er/sie/es“) grammatisch verlangt, lässt das Japanische das Subjekt über mehrere Sätze aus und verankert Bezüge über Verbform und Verweiswörter.',
    },
    englishBridgeEn: {
      pattern: 'Anaphoric cohesion (こうした・同氏・この点) & zero-pronoun subject tracking',
      comparisonEn: 'Track omitted subjects across long Japanese paragraphs using verb directionality (くれる/もらう) and honorific register rather than pronouns.',
    },
    examplesDe: {
      0: 'Der bisherige Rahmen hat Grenzen. Diese Erkenntnis wurde zum Ausgangspunkt der Reform.',
      1: 'Der Ausschuss veröffentlichte einen Entwurf und eröffnete zugleich eine öffentliche Konsultation.',
      2: 'Dahinter stehen nicht bloß wirtschaftliche Faktoren, sondern auch die historische Entwicklung der Region.',
    },
  },
  'gram-c11-u05': {
    titleDe: 'Unverrückbarer Kern und unbezähmbare Emotion (にほかならない・を禁じ得ない)',
    formationRuleDe: 'N/Teilsatz + にほかならない | N + を禁じ得ない',
    coreExplanationDe: 'にほかならない stellt nachdrücklich das eigentliche Wesen oder die wahre Ursache fest („ist nichts anderes als …“); を禁じ得ない drückt gehoben aus, dass sich eine starke Regung wie Trauer, Empörung oder Bewunderung nicht unterdrücken lässt.',
    keyTipDe: 'Vor を禁じ得ない stehen abstrakte Gefühlsnomen wie 悲しみ, 驚き, 怒り oder 同情.',
    registerNoteDe: 'Formelle Reden, Leitartikel, Stellungnahmen und Literaturkritik.',
    germanBridgeDe: {
      pattern: 'にほかならない („ist nichts anderes als“) · を禁じ得ない („kann sich des Gefühls … nicht erwehren“)',
      comparisonDe: 'Beide entsprechen gehobener deutscher Publizistiksprache: „ist nichts anderes als das Ergebnis …“ und „man kann sich tiefer Trauer nicht erwehren“.',
    },
    englishBridgeEn: {
      pattern: 'にほかならない ("nothing other than") / を禁じ得ない ("cannot suppress [emotion]")',
      comparisonEn: 'Pair を禁じ得ない specifically with abstract emotion nouns in formal prose or speeches.',
    },
    examplesDe: {
      0: 'Dieser Erfolg ist nichts anderes als die Frucht der beharrlichen Mühe des gesamten Teams.',
      1: 'Angesichts der Bilder aus dem Katastrophengebiet konnte ich tiefe Trauer nicht unterdrücken.',
    },
  },
  'gram-c11-u06': {
    titleDe: 'Rhetorischer Kontrast, Parallelität und Umschwung (〜反面・〜一方で・〜ものの)',
    formationRuleDe: '[Grundform] 反面 | [Grundform] 一方で | [Grundform] ものの | 〜かと思えば〜',
    coreExplanationDe: '反面 beleuchtet die Kehrseite derselben Sache, 一方で stellt zwei parallele oder gegensätzliche Phänomene nebeneinander, ものの schränkt nach einem Zugeständnis ein, und かと思えば zeichnet einen raschen Umschwung.',
    keyTipDe: '反面 vergleicht Vor- und Nachteile ein und desselben Phänomens; 一方で kann auch zwei unterschiedliche Akteure oder Trends kontrastieren.',
    registerNoteDe: 'Leitartikel, wissenschaftliche Analysen und ausgewogene Kommentare.',
    germanBridgeDe: {
      pattern: '反面 („auf der anderen Seite / Kehrseite“) · 一方で („während andererseits“) · かと思えば („kaum …, schon …“)',
      comparisonDe: 'Die klare Abgrenzung zwischen Kehrseite derselben Sache (反面) und parallelem Kontrast (一方で) hilft, deutsche Essays präzise ins Japanische zu übertragen.',
    },
    englishBridgeEn: {
      pattern: '反面 ("on the flip side") vs. 一方で ("while on the other hand") vs. かと思えば ("no sooner... than")',
      comparisonEn: 'Use 反面 specifically for two opposing traits of the same subject; use 一方で more broadly across parallel topics.',
    },
    examplesDe: {
      0: 'Während Automatisierung die Effizienz drastisch steigert, erschwert sie auf der anderen Seite die Weitergabe handwerklicher Erfahrung.',
      1: 'Zwar stimme ich dem Grundsatz zu, doch die konkreten Ausführungsdetails müssen erneut geprüft werden.',
      2: 'Kaum zeigte sich morgens strahlend blauer Himmel, zog abends schon ein heftiges Gewitter auf.',
    },
  },
  'gram-c11-u07': {
    titleDe: 'Steigerung bis zum Extrem und Höchstmaß (に至るまで・に至っては・極まる)',
    formationRuleDe: 'N + に至るまで | N + に至っては | な-Adj.-Stamm + 極まる',
    coreExplanationDe: 'に至るまで betont lückenlose Gründlichkeit bis ins kleinste Detail; に至っては greift den extremsten Einzelfall heraus; 極まる steigert eine Eigenschaft bis zum Äußersten („äußerst / in höchstem Maße“).',
    keyTipDe: 'Auf に至っては folgt meist eine starke, oft kritische oder staunende Bewertung des Sprechers.',
    registerNoteDe: 'Gehobener Journalismus, Kritiken und schriftsprachliche Prosa.',
    germanBridgeDe: {
      pattern: 'に至るまで („bis ins kleinste Detail“) · に至っては („vollends bei …“) · 極まる („höchst / überaus“)',
      comparisonDe: 'Spiegelt die deutsche Steigerungsrhetorik zwischen umfassender Vollständigkeit („bis hin zu …“) und zugespitztem Extrembeispiel („in manchen Regionen gar …“).',
    },
    englishBridgeEn: {
      pattern: 'に至るまで ("all the way down to") / に至っては ("when it comes to X in particular") / 極まる ("utterly")',
      comparisonEn: 'に至るまで spans an entire range inclusively, whereas に至っては isolates one extreme example.',
    },
    examplesDe: {
      0: 'Jener Kunsthandwerker duldet bis ins kleinste Detail keinerlei Kompromiss.',
      1: 'In einigen Regionen vollends ist die Bevölkerung auf weniger als die Hälfte des Standes vor zehn Jahren gesunken.',
    },
  },
  'gram-c11-u08': {
    titleDe: 'Gehobene Amtssprache und klassisch geprägte Formen (〜をもって・〜にあたり・〜ざる・〜べからず)',
    formationRuleDe: 'N + をもって | Vない-Stamm + ざる (schriftsprachliche Negation) | Vる + べからず (Verbot)',
    coreExplanationDe: 'をもって markiert förmlich ein Mittel oder einen Stichtag („mit Wirkung zum / vermittels“); ざる bewahrt die klassische Verneinung vor Nomen („nicht …-end“); べからず formuliert ein striktes Verbot („es ist untersagt zu …“).',
    keyTipDe: 'べからず findet sich in Schildern, Maximen und Satzungen (芝生に入るべからず); bei する lautet die Form 「すべからず」.',
    registerNoteDe: 'Amtliche Bekanntmachungen, Rechtstexte, Hinweisschilder, Aphorismen und Leitartikel.',
    germanBridgeDe: {
      pattern: 'をもって („mit Wirkung zum“) · ざる („un- / nicht zu …-end“) · べからず („man darf nicht / untersagt“)',
      comparisonDe: 'Vergleichbar mit archaisch-förmlichen Wendungen der deutschen Amts- und Rechtssprache („mit Wirkung vom …“, „unverzichtbar“, „Zutritt untersagt“) — im Alltag keinesfalls unbedacht einstreuen.',
    },
    englishBridgeEn: {
      pattern: 'をもって ("as of / by means of") / ざる (classical negative) / べからず ("must not")',
      comparisonEn: 'Classical remnants survive in official notices, legal language, and maxims; keep them strictly within formal registers.',
    },
    examplesDe: {
      0: 'Die Wartungsunterstützung für das Altsystem endet mit Ablauf dieses Geschäftsjahres.',
      1: 'Zur Weitergabe der lokalen darstellenden Künste an die nächste Generation wurde ein Förderverein gegründet.',
      2: 'Im Zuge der Prüfung traten Probleme zutage, die keinesfalls übersehen werden dürfen.',
    },
  },
  'gram-c11-u09': {
    titleDe: 'Literarischer Klang und klassische Nuancen (めく・がてら・ずにはおかない)',
    formationRuleDe: 'N + めく („einen Hauch annehmen“) | Vます-Stamm/N + がてら („zugleich / bei Gelegenheit“) | Vない-Stamm + ずにはおかない',
    coreExplanationDe: 'めく lässt eine Jahreszeit oder Stimmung sacht spürbar werden (春めく „frühlingshaft werden“); がてら verbindet einen Anlass mit einer Nebentätigkeit (散歩がてら); ずにはおかない beschreibt eine unwiderstehliche Wirkung auf das Publikum.',
    keyTipDe: 'めく konjugiert wie ein Godan-Verb: 春めいてきた („es liegt ein Hauch von Frühling in der Luft“), 皮肉めいた („leicht ironisch“).',
    registerNoteDe: 'Essays, moderne Literatur, Feuilleton und kultivierte Schriftsprache.',
    germanBridgeDe: {
      pattern: 'めく („einen Hauch von … annehmen“) · がてら („bei der Gelegenheit“) · ずにはおかない („lässt niemanden unberührt“)',
      comparisonDe: 'Im Deutschen entsprechen oft feine Wortbildungen oder Idiome: 春めく („frühlingshaft anmuten“), 散歩がてら („auf einem Spaziergang nebenbei“), 感動させずにはおかない („musste unweigerlich tief bewegen“).',
    },
    englishBridgeEn: {
      pattern: 'N + めく ("take on a hint of") / がてら ("while also") / ずにはおかない ("cannot fail to evoke")',
      comparisonEn: 'めく conjugates as a Godan verb and captures subtle atmospheric shifts common in Japanese essays and fiction.',
    },
    examplesDe: {
      0: 'Die Pflaumenblüten begannen sich zu öffnen, und in der Luft lag bereits ein Hauch von Frühling.',
      1: 'Jene Darbietung konnte die Herzen der Zuhörer nicht unberührt lassen.',
    },
  },
  'gram-c11-u10': {
    titleDe: 'Unverzichtbare Grundvoraussetzungen (なくして・を抜きにしては)',
    formationRuleDe: 'N + なくして(は)〜ない | N + を抜きにしては〜ない',
    coreExplanationDe: 'なくして betont unmissverständlich, dass ohne eine tragende Grundlage nichts Bestand hat („ohne … kein …“); を抜きにしては schließt aus, dass man ein Thema ohne einen zentralen Faktor angemessen begreifen oder diskutieren kann.',
    keyTipDe: 'Auf beide Konstruktionen folgt im Hauptsatz zwingend eine Verneinung oder Unmöglichkeitsaussage (成り立たない, 語れない, 理解できない).',
    registerNoteDe: 'Kritiken, Leitartikel, akademische Argumentation und feierliche Reden.',
    germanBridgeDe: {
      pattern: 'なくして〜ない („ohne X ist Y undenkbar“) · を抜きにしては〜ない („wenn man X ausklammert, lässt sich … nicht …“)',
      comparisonDe: 'Starke Parallele zu deutschen rhetorischen Negativkonstruktionen: „Ohne Vertrauen kann keine langfristige Zusammenarbeit bestehen.“',
    },
    englishBridgeEn: {
      pattern: 'N + なくして〜ない ("without X, cannot...") / を抜きにしては〜ない ("leaving out X, cannot...")',
      comparisonEn: 'Both require a negative or impossibility predicate in the main clause to stress an indispensable prerequisite.',
    },
    examplesDe: {
      0: 'Ohne ein Vertrauensverhältnis kann langfristige Zusammenarbeit nicht bestehen.',
      1: 'Klammert man den historischen Hintergrund aus, lässt sich dieses Problem nicht richtig verstehen.',
    },
  },

  // ==================== C1.2 ====================
  'gram-c12-u01': {
    titleDe: 'Besondere Umstände und Wechselwirkung (とあって・と相まって)',
    formationRuleDe: 'Grundform/N + とあって („da es sich um … handelt“) | N + と相まって („im Zusammenspiel mit“)',
    coreExplanationDe: 'とあって erklärt eine naheliegende besondere Resonanz aus einem außergewöhnlichen Anlass; と相まって beschreibt das sich gegenseitig verstärkende Zusammenwirken zweier Faktoren.',
    keyTipDe: 'Verwenden Sie とあって nicht für gewöhnliche Alltagsgründe, sondern für besondere Gelegenheiten wie eine seltene Sonderausstellung oder ein lang erwartetes Ereignis.',
    registerNoteDe: 'Qualitätsjournalismus, Sachtexte und anspruchsvolle Essays.',
    germanBridgeDe: {
      pattern: 'とあって („da es eine so besondere Gelegenheit ist“) · と相まって („im Zusammenspiel mit“)',
      comparisonDe: 'と相まって entspricht hervorragend dem gehobenen deutschen „im Zusammenspiel / in Verbindung mit“, das Synergieeffekte elegant auf den Punkt bringt.',
    },
    englishBridgeEn: {
      pattern: 'とあって ("given the special circumstance") / と相まって ("combined with / reinforced by")',
      comparisonEn: 'Use とあって specifically for notable occasions and と相まって when two factors amplify one another.',
    },
    examplesDe: {
      0: 'Da es sich um eine nur einmal pro Jahrzehnt stattfindende Sonderausstellung handelte, bildete sich schon vor Öffnung eine lange Schlange.',
      1: 'Im Zusammenspiel von schwachem Yen und wieder anziehender Reisenachfrage bleiben die Unterkünfte ausgebucht.',
    },
  },
  'gram-c12-u02': {
    titleDe: 'Perspektivensynthese und präzise Einschränkung (〜とまでは言えない・〜とも言い難い)',
    formationRuleDe: '[Grundform] とまでは言えない | 〜とも言い難い | 一方で〜つつも、他方で〜',
    coreExplanationDe: 'Ermöglicht abgewogene Urteile ohne pauschale Zuspitzung: 〜とまでは言えない („man kann nicht so weit gehen zu sagen …“) und 〜とも言い難い („lässt sich kaum eindeutig als … bezeichnen“) verbinden gegensätzliche Positionen differenziert.',
    keyTipDe: 'とまでは言えない zeichnet exakt die Grenze knapp unterhalb eines Extremurteils („von einem völligen Scheitern kann man zwar nicht sprechen, aber …“).',
    registerNoteDe: 'Akademische Synthesen, Politikberatung und Vorstandsberichte.',
    germanBridgeDe: {
      pattern: 'とまでは言えない („man kann nicht so weit gehen zu behaupten …“) · とも言い難い („lässt sich kaum sagen“)',
      comparisonDe: 'Deckt sich in Tonfall und intellektueller Vorsicht unmittelbar mit dem Stil deutscher Gutachten und wissenschaftlicher Diskussionen.',
    },
    englishBridgeEn: {
      pattern: 'とまでは言えない ("cannot go so far as to say") / とも言い難い ("hard to claim")',
      comparisonEn: 'Essential academic hedging patterns that acknowledge merit while avoiding overstatement.',
    },
    examplesDe: {
      0: 'Zwar erzielte diese Maßnahme gewisse Erfolge, doch kann man nicht so weit gehen, sie als grundlegende Lösung zu bezeichnen.',
      1: 'Obwohl die beiden Standpunkte gegensätzlich wirken, lässt sich kaum sagen, dass sie zwangsläufig unvereinbar seien.',
      2: 'Auch wenn ein kurzfristiger Kostenanstieg unvermeidlich ist, erscheint der Schritt im Hinblick auf den langfristigen Nutzen vernünftig.',
    },
  },
  'gram-c12-u03': {
    titleDe: 'Unvermeidliche Umstellung und fortschreitender Wandel (を余儀なくされる・つつある)',
    formationRuleDe: 'N + を余儀なくされる | Vます-Stamm + つつある',
    coreExplanationDe: 'を余儀なくされる drückt aus, dass äußere Zwänge zu einer unumgänglichen Entscheidung nötigen („sich gezwungen sehen zu …“); つつある zeichnet einen übergeordneten, allmählich voranschreitenden Trend („ist zunehmend im Begriff zu …“).',
    keyTipDe: 'Anders als einfaches ている beschreibt つつある keine punktuelle Alltagshandlung, sondern gesellschaftliche, wirtschaftliche oder kulturelle Entwicklungen.',
    registerNoteDe: 'Nachrichten, Wirtschaftsanalysen und wissenschaftliche Berichte.',
    germanBridgeDe: {
      pattern: 'を余儀なくされる („sich gezwungen sehen“) · つつある („nach und nach zunehmend …“)',
      comparisonDe: 'を余儀なくされる entspricht gehobenem „sich zu einer Revision gezwungen sehen“; つつある dem progressiven Trendausdruck „hält zunehmend Einzug / wandelt sich allmählich“.',
    },
    englishBridgeEn: {
      pattern: 'N + を余儀なくされる ("be forced to") / V-stem + つつある ("is steadily / gradually becoming")',
      comparisonEn: 'Reserve つつある for macro-level gradual trends rather than momentary personal actions.',
    },
    examplesDe: {
      0: 'Aufgrund stark steigender Rohstoffpreise sahen wir uns gezwungen, den Plan zu überarbeiten.',
      1: 'Digitale Technik hält allmählich selbst in Werkstätten des traditionellen Kunsthandwerks Einzug.',
    },
  },
  'gram-c12-u04': {
    titleDe: 'Akademischer Diskurs, methodische Zurückhaltung und Analyserahmen (〜の観点から・〜に即して・〜が示唆される)',
    formationRuleDe: 'N + の観点から | N + に即して | [Teilsatz] ことが示唆される | 〜を前提とすれば',
    coreExplanationDe: 'の観点から steckt die Analyseperspektive ab („unter dem Gesichtspunkt …“), に即して verankert Aussagen an realen Gegebenheiten („entsprechend der Praxis / Realität“), und が示唆される präsentiert Forschungsergebnisse bewusst behutsam („legt nahe“).',
    keyTipDe: 'In japanischen Forschungsarbeiten meidet man absolutes 「証明された」 („bewiesen“) zugunsten des zurückhaltenden Standards 「示唆される」 („wird nahegelegt“).',
    registerNoteDe: 'Fachaufsätze, Forschungsberichte und wissenschaftliche Kolloquien.',
    germanBridgeDe: {
      pattern: 'の観点から („aus Sicht von“) · に即して („praxisnah gemäß“) · が示唆される („deutet darauf hin / legt nahe“)',
      comparisonDe: 'Achten Sie auf den feinen Unterschied: に即して betont enge Orientierung an Fakten und Praxis („an den Gegebenheiten vor Ort ausgerichtet“), nicht bloße Abfolge wie に従って.',
    },
    englishBridgeEn: {
      pattern: 'の観点から ("from the standpoint of") / に即して ("aligned with reality") / が示唆される ("is suggested")',
      comparisonEn: 'Japanese academic prose strongly favors cautious attribution (示唆される) over absolute claims.',
    },
    examplesDe: {
      0: 'Aus Sicht der Nachhaltigkeit müssen wir unsere Kreislaufsysteme neu gestalten.',
      1: 'Statt abstrakte Theorie zu bleiben, sind Unterstützungsmaßnahmen gefragt, die sich an den örtlichen Gegebenheiten orientieren.',
      2: 'Die gewonnenen Ergebnisse legen einen starken Zusammenhang zwischen Lernumgebung und Durchhaltequote nahe.',
    },
  },
  'gram-c12-u05': {
    titleDe: 'Präzise Wertung und Urteilskraft (に越したことはない・に堪えない・に値する)',
    formationRuleDe: 'Vる/Adj./N + に越したことはない | N/Vる + に値する | N + に堪えない',
    coreExplanationDe: 'に越したことはない empfiehlt die sicherste oder klügste Vorsorge („nichts geht über …“), に値する erkennt objektiven Wert an („verdient / ist … wert“) und に堪えない markiert tiefe Dankbarkeit oder unerträgliche Ablehnung.',
    keyTipDe: 'に堪えない wirkt je nach Nomen positiv (感謝に堪えない „tiefsten Dank empfinden“) oder scharf negativ (見るに堪えない „kaum mitanzusehen“).',
    registerNoteDe: 'Formelle Reden, Rezensionen, Gutachten und Leitartikel.',
    germanBridgeDe: {
      pattern: 'に越したことはない („es kann nicht schaden / am besten ist es“) · に値する („verdient“) · に堪えない („kaum zu ertragen / zutiefst“)',
      comparisonDe: 'Alle drei fügen sich nahtlos in die deutsche gehobene Bewertungssprache ein („verdient hohes Lob“, „nichts geht über eine rechtzeitige Datensicherung“).',
    },
    englishBridgeEn: {
      pattern: 'に越したことはない ("nothing beats...") / に値する ("deserves / is worthy of") / に堪えない ("beyond bearing / deeply")',
      comparisonEn: 'Note that に堪えない appears in both deeply grateful expressions and strong critical judgments depending on the collocated word.',
    },
    examplesDe: {
      0: 'Für den Ernstfall geht nichts darüber, rechtzeitig eine Sicherungskopie anzulegen.',
      1: 'Der langjährige Beitrag zur regionalen Gesundheitsversorgung verdient hohe Anerkennung.',
    },
  },
  'gram-c12-u06': {
    titleDe: 'Überzeugende Umdeutung und konstruktiver Perspektivwechsel (言い換えれば・視点を変えれば・むしろ)',
    formationRuleDe: '言い換えれば〜 | 視点を変えれば〜 | むしろ〜と捉えるべきだ | 〜に留まらない意義',
    coreExplanationDe: 'Vermittelt gehobene Rhetorik, die Gegenpositionen nicht frontal angreift, sondern mit 言い換えれば („anders gesagt“), 視点を変えれば („aus einem anderen Blickwinkel“) und むしろ („vielmehr“) den Deutungsrahmen konstruktiv erweitert.',
    keyTipDe: 'Auf C1-Niveau überzeugt man weniger durch bloßes Widerlegen als durch produktives Umrahmen: 「むしろ〜と捉えるべきだ」 („sollte man vielmehr als … begreifen“).',
    registerNoteDe: 'Führungskommunikation, Grundsatzreden und analytische Essays.',
    germanBridgeDe: {
      pattern: '言い換えれば („anders ausgedrückt“) · 視点を変えれば („aus anderer Sicht“) · むしろ („vielmehr“)',
      comparisonDe: 'Entspricht den zentralen deutschen Argumentationsbrücken in Leitartikeln und Reden, mit denen eine Debatte elegant auf eine höhere Ebene gehoben wird.',
    },
    englishBridgeEn: {
      pattern: '言い換えれば ("in other words") / 視点を変えれば ("seen from another angle") / むしろ ("rather")',
      comparisonEn: 'Reframe debates constructively by pivoting from narrow objections to broader strategic significance.',
    },
    examplesDe: {
      0: 'Viele Einschränkungen zu haben, kann aus einem anderen Blickwinkel auch als fruchtbarer Boden für Einfallsreichtum gelten.',
      1: 'Dies sollte nicht bloß als Kostensenkung, sondern vielmehr als Erneuerung der Betriebsstruktur verstanden werden.',
      2: 'Mit anderen Worten: Erfolg oder Misserfolg des Systems hängen vom Vertrauen der Menschen ab, die es betreiben.',
    },
  },
  'gram-c12-u07': {
    titleDe: 'Parallele Klammern und offene Alternativen (であれ〜であれ・なり〜なり)',
    formationRuleDe: 'AであれBであれ | AなりBなり | AといわずBといわず',
    coreExplanationDe: 'AであれBであれ fasst zwei Gegensätze unter ein ausnahmsloses Prinzip („ob A oder B“), während AなりBなり dem Gegenüber pragmatisch zwei beispielhafte Optionen anbietet („sei es per A oder per B“).',
    keyTipDe: 'Verwenden Sie AであれBであれ für verbindliche Grundsätze und AなりBなり für konstruktive Vorschläge („melden Sie sich per Telefon oder E-Mail“).',
    registerNoteDe: 'Formelle Essays, Regelwerke und kultivierte Geschäftskommunikation.',
    germanBridgeDe: {
      pattern: 'AであれBであれ („ob A oder B“) · AなりBなり („per A oder B oder Ähnliches“)',
      comparisonDe: 'Im Deutschen unterscheidet man ähnlich zwischen grundsätzlichem „ob dafür oder dagegen“ (であれ〜であれ) und offen vorschlagendem „per Telefon, E-Mail oder dergleichen“ (なり〜なり).',
    },
    englishBridgeEn: {
      pattern: 'AであれBであれ ("whether A or B") vs. AなりBなり ("A or B or whatever suits")',
      comparisonEn: 'Use であれ〜であれ for universal principles regardless of case, and なり〜なり to offer practical illustrative options.',
    },
    examplesDe: {
      0: 'Ob dafür oder dagegen — entscheidend ist, auf Grundlage von Belegen zu diskutieren.',
      1: 'Bitte melden Sie sich bald per Telefon, E-Mail oder auf einem anderen passenden Weg.',
    },
  },
  'gram-c12-u08': {
    titleDe: 'Souveräner Registerwechsel, Sprecherhaltung und Quellenmarkierung (敬体 ↔ 常体 ↔ 書面語)',
    formationRuleDe: '敬体 ↔ 常体 ↔ 書面語 | 〜と伺っております / 〜と拝察いたします | 立場上〜と申し上げたい',
    coreExplanationDe: 'Trainiert das nahtlose Übertragen desselben Inhalts zwischen kollegialem, höflichem, schriftsprachlichem und hochförmlichem Register samt Haltungsmarkern wie 私見としては („nach meiner persönlichen Auffassung“) und あくまで一例ですが.',
    keyTipDe: 'Echter Registerwechsel verändert nicht nur です und だ, sondern zugleich die Wortebene (わかる → 把握する → 承知いたす) und die höfliche Rahmung.',
    registerNoteDe: 'Vollständige Beherrschung aller Stilebenen von Grundform bis Diplomatie-Keigo.',
    germanBridgeDe: {
      pattern: 'Abstimmung von Wortwahl, Verbendung und Bescheidenheitsrahmen',
      comparisonDe: 'Wie im Deutschen, wo man im offiziellen Protokoll nicht „ich kapiere das“ neben „hochachtungsvoll“ setzt, müssen im Japanischen Wortschatz und Keigo-Endungen stilistisch auf einer Linie liegen.',
    },
    englishBridgeEn: {
      pattern: 'Coordinated register shifting across lexical level, modality, and keigo endings',
      comparisonEn: 'True C1 register control aligns vocabulary choice, hedging frames, and predicate endings consistently.',
    },
    examplesDe: {
      0: 'Rein als meine persönliche Ansicht glaube ich, dass genau jetzt der richtige Zeitpunkt für einen Dialog ist.',
      1: 'Wie ich vernommen habe, gehen selbst unter den Beteiligten die Meinungen über die politischen Prioritäten auseinander.',
      2: 'Dem Zweck dieser Sitzung entsprechend möchte ich zunächst kurz die aktuellen Herausforderungen umreißen.',
    },
  },
  'gram-c12-u09': {
    titleDe: 'Diplomatischer Einwand und maßvolle Kritik (一概には言えない・きらいがある)',
    formationRuleDe: '一概には言えない | Vる / Nの + きらいがある',
    coreExplanationDe: '一概には言えない weist vorschnelle Pauschalisierungen souverän zurück („lässt sich nicht pauschal sagen“), während きらいがある eine ungünstige Neigung sachlich und kultiviert benennt („neigt leider dazu“).',
    keyTipDe: 'きらいがある dient ausschließlich maßvoller Kritik an problematischen Tendenzen, niemals positivem Lob.',
    registerNoteDe: 'Wissenschaftliche Gutachten, diplomatische Debatten und anspruchsvolle Kolumnen.',
    germanBridgeDe: {
      pattern: '一概には言えない („lässt sich nicht über einen Kamm scheren“) · きらいがある („hat den bedenklichen Hang zu“)',
      comparisonDe: 'Beide liefern präzise Entsprechungen für kultivierte deutschsprachige Debatten- und Rezensionssprache.',
    },
    englishBridgeEn: {
      pattern: '一概には言えない ("cannot generalize") / きらいがある ("has an undesirable tendency to")',
      comparisonEn: 'Use きらいがある exclusively for gentle, measured critique of negative tendencies.',
    },
    examplesDe: {
      0: 'Durch eine zu starke Betonung der Effizienz besteht die Tendenz, den Dialog zu vernachlässigen.',
      1: 'Welche Methode überlegen ist, hängt von der Situation ab und lässt sich nicht pauschal sagen.',
    },
  },
  'gram-c12-u10': {
    titleDe: 'Diskurssynthese und pointierter Abschluss (にとどまらず・をもって・に尽きる)',
    formationRuleDe: 'N/Grundform + にとどまらず | N + をもって | N + に尽きる',
    coreExplanationDe: 'にとどまらず öffnet den Blick über das Naheliegende hinaus („nicht bloß bei … stehen bleiben“), をもって setzt formelle Schlusspunkte und Mittel, und に尽きる verdichtet den Kern einer Erkenntnis eindrucksvoll in einem Punkt („läuft letztlich auf … hinaus“).',
    keyTipDe: 'に尽きる eignet sich hervorragend für einprägsame Schlusssätze in Reden und Essays: 「語学の極意は日々の継続に尽きる」.',
    registerNoteDe: 'Höchste formelle, akademische und essayistische Ausdrucksebene.',
    germanBridgeDe: {
      pattern: 'にとどまらず („bleibt nicht bei … stehen“) · をもって („hiermit / durch“) · に尽きる („lässt sich letztlich auf … zurückführen“)',
      comparisonDe: 'に尽きる entspricht dem eindrucksvollen deutschen Schlussakzent „kommt letztlich allein auf … an / erschöpft sich ganz in …“.',
    },
    englishBridgeEn: {
      pattern: 'にとどまらず ("not stopping at") / をもって ("with/by means of") / に尽きる ("ultimately comes down to")',
      comparisonEn: 'Use に尽きる to distill a complex argument into one memorable final takeaway.',
    },
    examplesDe: {
      0: 'Statt bei bloßem Auswendiglernen stehen zu bleiben, ist es wesentlich, feine Bedeutungsunterschiede im Kontext auszukosten.',
      1: 'Sprachenlernen läuft letztlich auf die Haltung hinaus, den anderen verstehen zu wollen.',
    },
  },
};
