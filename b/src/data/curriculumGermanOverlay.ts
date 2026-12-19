import { LevelId } from '../types/curriculum';

export interface CourseGermanOverlay {
  titleDe: string;
  objectiveDe: string;
  prerequisitesDe: string;
}

export interface UnitGermanOverlay {
  titleDe: string;
  descriptionDe: string;
  canDoObjectiveDe: string;
  topicDe: string;
}

export const COURSE_GERMAN_OVERLAY: Record<LevelId, CourseGermanOverlay> = {
  'A1.1': {
    titleDe: 'Grundlagen des höflichen Japanisch',
    objectiveDe: 'Elementare Prädikate, Vorstellung, Fragen, Kernpartikeln und das Verstehen vertrauter Grundsätze sicher aufbauen.',
    prerequisitesDe: 'Grundlegende Lesefähigkeit in Hiragana und Katakana.',
  },
  'A1.2': {
    titleDe: 'Alltagshandlungen und Eindrücke',
    objectiveDe: 'Beschreibungen, Alltagshandlungen, Vergangenheitsformen, Adjektive, Zeit- und Mengenangaben, Vorlieben und einfache Kommunikation entwickeln.',
    prerequisitesDe: 'Höfliche Prädikate aus A1.1, Kernpartikeln (は・が・を・に・で) und Gegenwartsform.',
  },
  'A2.1': {
    titleDe: 'Zusammenhängendes Alltagsjapanisch',
    objectiveDe: 'Grundsätze natürlich verknüpfen, Tagesabläufe schildern, Bitten äußern, Erfahrungen, Fähigkeiten, Absichten und Pläne ausdrücken.',
    prerequisitesDe: 'Elementare Prädikate aus A1, Grundpartikeln, vertrauter Basiswortschatz und einfaches Satzverständnis.',
  },
  'A2.2': {
    titleDe: 'Erweiterte Alltagskommunikation',
    objectiveDe: 'Gründe, soziale Beziehungen und Geben-Nehmen-Verben, Veränderungen, Attributsätze, alltägliche Urteile und Problemlösungen ausdrücken.',
    prerequisitesDe: 'Grundform (Plain Form), て-Form, grundlegende Potentialformen und Satzverknüpfung.',
  },
  'B1.1': {
    titleDe: 'Selbstständige Kommunikation',
    objectiveDe: 'Ereignisse logisch erzählen, Bedingungen und Annahmen formulieren, Passiv- und Kausativsysteme sowie komplexe grammatische Beziehungen anwenden.',
    prerequisitesDe: 'A2-Grundformen, Attributsätze, Zitieren, einfache Bedingungen und て-Form.',
  },
  'B1.2': {
    titleDe: 'Komplexe Zusammenhänge und Perspektiven',
    objectiveDe: 'Nuanciertes Alltagsjapanisch, transitive/intransitive Verbpaare, Vermutungen, Hörensagen, Nominalisierung und begründete Meinungen meistern.',
    prerequisitesDe: 'B1.1-Diathesen (Passiv/Kausativ), Konditionalsätze, Zitierstrukturen und Grundvermutungen.',
  },
  'B2.1': {
    titleDe: 'Nuancen, Präzision und Argumentation',
    objectiveDe: 'Einschränkungen, Teilverneinung, komplexe Modalität, indirekte Ausdrucksweise und feine grammatische Nuancen verstehen und aktiv nutzen.',
    prerequisitesDe: 'B1-Nominalisierung, Modalausdrücke, zusammengesetzte Sätze und selbstständige Meinungsäußerung.',
  },
  'B2.2': {
    titleDe: 'Formelles und berufliches Japanisch',
    objectiveDe: 'Systematisches Keigo (Höflichkeitssprache), Geschäftskorrespondenz, Wechsel zwischen Schriftsprache und gesprochener Sprache sowie abstraktes öffentliches Japanisch beherrschen.',
    prerequisitesDe: 'B2.1-Feinheiten, indirekte Kommunikation, komplexe Satzanalyse und Argumentationsverständnis.',
  },
  'C1.1': {
    titleDe: 'Fortgeschrittenes Lesen und kritische Deutung',
    objectiveDe: 'Anspruchsvolle Texte, implizite Voraussetzungen, Ellipsen, feine Modalität, rhetorische Strukturen sowie schriftsprachliche und literarische Stilunterschiede entschlüsseln.',
    prerequisitesDe: 'B2-Lesekompetenz, formelle Register, komplexe Satzgefüge und selbstständige Lektüre.',
  },
  'C1.2': {
    titleDe: 'Flexibler Ausdruck und gehobener Diskurs',
    objectiveDe: 'Mehrere Perspektiven verknüpfen, differenziert bewerten sowie akademischen, beruflichen und literarischen Diskurs samt Registerwechsel souverän gestalten.',
    prerequisitesDe: 'C1.1-Interpretationssicherheit, B2-formelle Sprachproduktion und sichere Grammatikkontrolle.',
  },
};

export const UNIT_GERMAN_OVERLAY: Record<string, UnitGermanOverlay> = {
  // ==================== A1.1 (10) ====================
  'a11-u01': {
    titleDe: 'Begrüßungen und erste Vorstellung',
    descriptionDe: 'Mit wesentlichen Alltagsgrüßen sowie です und ではありません Namen, Herkunft und Beruf höflich vorstellen.',
    canDoObjectiveDe: 'Sich höflich vorstellen, Nachbarn oder Kollegen begrüßen und einfache persönliche Fragen beantworten.',
    topicDe: 'Identität & Begrüßung',
  },
  'a11-u02': {
    titleDe: 'Alltagsgegenstände und Demonstrativpronomen',
    descriptionDe: 'Mit これ・それ・あれ auf Gegenstände in der Umgebung verweisen und mit der Partikel の Besitz und Zugehörigkeit angeben.',
    canDoObjectiveDe: 'Nahe und entfernte Gegenstände mit Demonstrativen unterscheiden und Besitzverhältnisse mit の klar benennen.',
    topicDe: 'Alltagsgegenstände',
  },
  'a11-u03': {
    titleDe: 'Orte und Wegorientierung',
    descriptionDe: 'Nachfragen, wo sich Räume, Einrichtungen und Orte in der Nachbarschaft befinden, und einfache Auskünfte geben.',
    canDoObjectiveDe: 'Nach der Lage von Klassenzimmern, Bahnhöfen und Alltagsorten fragen und knappe Hinweise verstehen.',
    topicDe: 'Orte & Gebäude',
  },
  'a11-u04': {
    titleDe: 'Zahlen, Uhrzeit und Zeitpläne',
    descriptionDe: 'Uhrzeiten, Alter und Wochentage nennen sowie Öffnungszeiten und Abläufe mit から und まで ausdrücken.',
    canDoObjectiveDe: 'Uhrzeiten, Öffnungszeiten und Wochenpläne präzise angeben und erfassen.',
    topicDe: 'Zeit & Zahlen',
  },
  'a11-u05': {
    titleDe: 'Existenz ausdrücken — Personen, Tiere und Dinge',
    descriptionDe: 'Mit あります für Unbelebtes und います für Menschen und Tiere beschreiben, was sich an welchem Ort befindet.',
    canDoObjectiveDe: 'Mithilfe von Ortsangaben und あります／います die Position von Personen, Haustieren und Gegenständen beschreiben.',
    topicDe: 'Zuhause & Umgebung',
  },
  'a11-u06': {
    titleDe: 'Alltagshandlungen und direktes Objekt',
    descriptionDe: 'Mit höflichen Gegenwartsverben und der Objektpartikel を alltägliche Tätigkeiten wie Essen, Lesen und Sehen ausdrücken.',
    canDoObjectiveDe: 'Mit höflichen Verben im Präsens und を tägliche Gewohnheiten und Handlungsziele beschreiben.',
    topicDe: 'Essen & Alltagshandlungen',
  },
  'a11-u07': {
    titleDe: 'Fortbewegung und Verkehrsmittel',
    descriptionDe: 'Mit 行きます・来ます・帰ります Ortswechsel ausdrücken und Verkehrsmittel mit で sowie Begleitpersonen mit と verbinden.',
    canDoObjectiveDe: 'Erklären, wohin man geht, welches Verkehrsmittel man nutzt und mit wem man unterwegs ist.',
    topicDe: 'Mobilität & Pendeln',
  },
  'a11-u08': {
    titleDe: 'Handlungsorte und tägliche Routinen',
    descriptionDe: 'Den Ort einer Handlung mit で markieren und Häufigkeitsadverbien wie 毎日・よく・ときどき gezielt einsetzen.',
    canDoObjectiveDe: 'Beschreiben, wo und wie oft regelmäßige Alltagsaktivitäten stattfinden.',
    topicDe: 'Schule & Arbeitsalltag',
  },
  'a11-u09': {
    titleDe: 'Beschreiben mit い-Adjektiven',
    descriptionDe: 'Wetter, Geschmack, Größe und Preise mit positiven und negativen Gegenwartsformen von い-Adjektiven schildern.',
    canDoObjectiveDe: 'Eigenschaften von Wetter, Speisen und Gegenständen mit い-Adjektiven bejahend und verneinend ausdrücken.',
    topicDe: 'Wetter & Eigenschaften',
  },
  'a11-u10': {
    titleDe: 'な-Adjektive, Vorlieben und Familie',
    descriptionDe: 'Orte und Menschen mit な-Adjektiven beschreiben sowie Vorlieben, Abneigungen und Fähigkeiten ausdrücken.',
    canDoObjectiveDe: 'Menschen und Orte mit な-Adjektiven schildern und über Vorlieben sowie Stärken sprechen.',
    topicDe: 'Familie & Vorlieben',
  },

  // ==================== A1.2 (10) ====================
  'a12-u01': {
    titleDe: 'Vergangene Ereignisse und Wochenenden',
    descriptionDe: 'Mit der höflichen Vergangenheitsform erzählen, was gestern, gestern Abend oder am vergangenen Wochenende geschah.',
    canDoObjectiveDe: 'Mit bejahten und verneinten höflichen Vergangenheitsverben über jüngste Aktivitäten berichten.',
    topicDe: 'Vergangene Aktivitäten',
  },
  'a12-u02': {
    titleDe: 'Vergangene Eindrücke und Bewertungen',
    descriptionDe: 'Vergangenheitsformen von Adjektiven und Nomen verwenden, um Eindrücke von Speisen, Reisen und Wetter zu teilen.',
    canDoObjectiveDe: 'Eindrücke über Reisen, Wetter und Mahlzeiten in der Vergangenheit ausdrücken.',
    topicDe: 'Eindrücke & Rückblick',
  },
  'a12-u03': {
    titleDe: 'Tagesabläufe und Handlungsverkettung',
    descriptionDe: 'Mit der て-Form zwei oder mehr aufeinanderfolgende Handlungen flüssig verbinden und Morgen- sowie Abendroutinen schildern.',
    canDoObjectiveDe: 'Alltagshandlungen mithilfe der て-Form in natürlicher zeitlicher Abfolge verknüpfen.',
    topicDe: 'Tagesablauf',
  },
  'a12-u04': {
    titleDe: 'Höfliche Bitten und Unterrichtssprache',
    descriptionDe: 'Mit 〜てください höflich um etwas bitten sowie Hilfe oder eine Wiederholung anfordern.',
    canDoObjectiveDe: 'In Geschäften, am Bahnhof und im Unterricht höfliche Bitten äußern und kurze Hinweise verstehen.',
    topicDe: 'Bitten & Hilfe',
  },
  'a12-u05': {
    titleDe: 'Einladungen und Verabredungen',
    descriptionDe: 'Mit 〜ませんか höflich einladen und mit 〜ましょう gemeinsame Pläne vorschlagen.',
    canDoObjectiveDe: 'Mit 〜ませんか rücksichtsvoll einladen und mit 〜ましょう einfache Treffen vereinbaren.',
    topicDe: 'Treffen & Verabredungen',
  },
  'a12-u06': {
    titleDe: 'Einkaufen, Zählwörter und Bestellen',
    descriptionDe: 'Im Restaurant bestellen, Mengen mit grundlegenden Zählwörtern angeben und nach Größen oder Farben fragen.',
    canDoObjectiveDe: 'Mit Grundzählwörtern (〜つ・〜枚・〜本・〜杯) und 〜をください Speisen bestellen und einkaufen.',
    topicDe: 'Einkaufen & Essen gehen',
  },
  'a12-u07': {
    titleDe: 'Laufende Handlungen und aktuelle Zustände',
    descriptionDe: 'Mit 〜ています gerade ablaufende Vorgänge sowie bleibende Zustände wie Wohnort, Beruf und Besitz beschreiben.',
    canDoObjectiveDe: 'Aktuelle Handlungen im Verlauf sowie Zustände wie Wohnen, Arbeiten und Besitzen ausdrücken.',
    topicDe: 'Aktuelle Zustände',
  },
  'a12-u08': {
    titleDe: 'Wünsche, Hobbys und Freizeit',
    descriptionDe: 'Ausdrücken, welche Dinge man sich wünscht (〜が欲しいです) und welche Tätigkeiten man gern tun möchte (〜たいです).',
    canDoObjectiveDe: 'Persönliche Wünsche, Hobbys und gewünschte Aktivitäten natürlich formulieren.',
    topicDe: 'Hobbys & Wünsche',
  },
  'a12-u09': {
    titleDe: 'Einfache Begründungen und Satzverknüpfung',
    descriptionDe: 'Mit から Gründe angeben und mit が zwei Aussagen sanft kontrastierend verbinden.',
    canDoObjectiveDe: 'Einfache Gründe mit から darlegen und milde Gegensätze mit が ausdrücken.',
    topicDe: 'Gründe & Erklärungen',
  },
  'a12-u10': {
    titleDe: 'Vergleiche und persönliche Favoriten',
    descriptionDe: 'Im A1-Rahmen zwei Optionen vergleichen und benennen, was man innerhalb einer Gruppe am meisten mag.',
    canDoObjectiveDe: 'Zwei Auswahlmöglichkeiten vergleichen und den eigenen Favoriten innerhalb einer Kategorie nennen.',
    topicDe: 'Vergleich & Auswahl',
  },

  // ==================== A2.1 (12) ====================
  'a21-u01': {
    titleDe: 'Grundform und Höflichkeitsform',
    descriptionDe: 'Zwischen vertrauter Grundform (だ・Wörterbuchform) und Höflichkeitsform (です・ます) unterscheiden und Godan-/Ichidan-Verben sicher einordnen.',
    canDoObjectiveDe: 'Zwanglose Nachrichten verstehen und Grundform sowie Höflichkeitsform situationsgerecht trennen.',
    topicDe: 'Register & Stilebenen',
  },
  'a21-u02': {
    titleDe: 'Grundlagen der Verbkonjugation',
    descriptionDe: 'Wörterbuchform, ない-Form, た-Form und て-Form für Godan-, Ichidan- und unregelmäßige Verben systematisch bilden.',
    canDoObjectiveDe: 'Die wichtigsten Grundformen gängiger Verben und Prädikate sicher konjugieren.',
    topicDe: 'Konjugationssystem',
  },
  'a21-u03': {
    titleDe: 'Handlungsabfolgen und Aufzählungen',
    descriptionDe: 'Mit 〜てから klare zeitliche Reihenfolgen und mit 〜たり〜たりする beispielhafte Aktivitäten schildern.',
    canDoObjectiveDe: 'Aufeinanderfolgende Tätigkeiten verstehen und typische Freizeitaktivitäten natürlich aufzählen.',
    topicDe: 'Ablauf & Routine',
  },
  'a21-u04': {
    titleDe: 'Aufforderungen und höfliche Bitten',
    descriptionDe: 'Negative Bitten (〜ないでください) und besonders rücksichtsvolle Anfragen (〜てくれませんか) formulieren.',
    canDoObjectiveDe: 'Hinweise und Anweisungen verstehen und Gesprächspartner natürlich um Hilfe bitten.',
    topicDe: 'Bitten & Unterstützung',
  },
  'a21-u05': {
    titleDe: 'Erlaubnis und Verbot',
    descriptionDe: 'Um Erlaubnis bitten (〜てもいいですか), Regeln und Verbote ausdrücken (〜てはいけません) und Unnötigkeit benennen.',
    canDoObjectiveDe: 'Regeln und Etikette verstehen, um Erlaubnis fragen und Verbote klar ausdrücken.',
    topicDe: 'Regeln & Etikette',
  },
  'a21-u06': {
    titleDe: 'Gewohnheiten und Resultatszustände',
    descriptionDe: '〜ている über den reinen Verlauf hinaus für wiederkehrende Gewohnheiten, Berufe und sichtbare Resultatszustände anwenden.',
    canDoObjectiveDe: 'Sowohl laufende Tätigkeiten als auch Gewohnheiten und anhaltende Resultatszustände präzise unterscheiden.',
    topicDe: 'Gewohnheiten im Alltag',
  },
  'a21-u07': {
    titleDe: 'Über Erfahrungen sprechen',
    descriptionDe: 'Mit 〜たことがある über vergangene Erlebnisse berichten und nach Erfahrungen anderer fragen.',
    canDoObjectiveDe: 'Fragen zu bisherigen Lebenserfahrungen stellen und differenziert beantworten.',
    topicDe: 'Lebenserfahrungen',
  },
  'a21-u08': {
    titleDe: 'Eigene und fremde Wünsche',
    descriptionDe: 'Zwischen eigenen Wünschen (〜たい) und beobachteten Wünschen Dritter (〜たがっている) sowie Vorlieben sicher unterscheiden.',
    canDoObjectiveDe: 'Eigene Bedürfnisse von den Wünschen und Vorlieben anderer Personen grammatisch sauber abgrenzen.',
    topicDe: 'Wünsche & Vorlieben',
  },
  'a21-u09': {
    titleDe: 'Fähigkeiten und Möglichkeiten',
    descriptionDe: 'Mit Potentialverben (〜られる / 〜える) und 〜ことができる sowohl erworbene Fertigkeiten als auch situative Möglichkeiten angeben.',
    canDoObjectiveDe: 'Eigene Fähigkeiten sowie situative Möglichkeiten und Einschränkungen klar beschreiben.',
    topicDe: 'Fähigkeiten & Können',
  },
  'a21-u10': {
    titleDe: 'Pläne und Absichten',
    descriptionDe: 'Persönliche Absichten (〜つもりだ), feste Termine (〜予定だ) und Vorhaben (〜ようと思う) klar vermitteln.',
    canDoObjectiveDe: 'Reise- und Zeitpläne verstehen und eigene künftige Vorhaben eindeutig schildern.',
    topicDe: 'Reisen & Zukunftsplanung',
  },
  'a21-u11': {
    titleDe: 'Differenzierte Vergleiche und Entscheidungen',
    descriptionDe: 'Mit 〜より〜のほうが und 〜ほど〜ない Optionen abwägen und begründen, warum eine Lösung besser passt.',
    canDoObjectiveDe: 'Alternativen gezielt vergleichen und die eigene Entscheidung nachvollziehbar begründen.',
    topicDe: 'Bewertung & Entscheidung',
  },
  'a21-u12': {
    titleDe: 'Vorschläge und Terminabsprachen',
    descriptionDe: 'Die Volitivform (〜よう) nutzen, Termine vorschlagen sowie Einladungen höflich annehmen oder mit Begründung ablehnen.',
    canDoObjectiveDe: 'Gemeinsame Aktivitäten koordinieren und auf Einladungen angemessen reagieren.',
    topicDe: 'Absprachen & Termine',
  },

  // ==================== A2.2 (12) ====================
  'a22-u01': {
    titleDe: 'Gründe und Hintergrund erklären',
    descriptionDe: 'Mit 〜ので sachlich und höflich Ursachen darlegen und mit 〜んです / 〜のです Kontext erfragen oder erläutern.',
    canDoObjectiveDe: 'Gründe für Verspätungen, Absagen oder Entscheidungen samt Hintergrund natürlich erklären.',
    topicDe: 'Erklärung & Kontext',
  },
  'a22-u02': {
    titleDe: 'Gleichzeitigkeit und Zeitspannen',
    descriptionDe: 'Mit 〜ながら gleichzeitige Handlungen und mit 〜間に Ereignisse innerhalb einer bestimmten Zeitspanne beschreiben.',
    canDoObjectiveDe: 'Parallel ablaufende Handlungen sowie Ereignisse innerhalb eines Zeitraums präzise darstellen.',
    topicDe: 'Gleichzeitigkeit & Dauer',
  },
  'a22-u03': {
    titleDe: 'Zeitliche Abfolge — davor, danach, als',
    descriptionDe: 'Mit 〜前に, 〜あとで und 〜とき (Unterschied zwischen Vる und Vた) die Reihenfolge von Ereignissen genau festlegen.',
    canDoObjectiveDe: 'Chronologisch aufgebaute Erzählungen exakt verstehen und selbst klar strukturieren.',
    topicDe: 'Zeitliche Abfolge',
  },
  'a22-u04': {
    titleDe: 'Grundlagen des Gebens und Nehmens',
    descriptionDe: 'Die gerichteten Verben あげる・もらう・くれる aus der Sprecherperspektive sicher auseinanderhalten.',
    canDoObjectiveDe: 'Geschenke, Gefallen und Beziehungen zwischen Beteiligten perspektivisch korrekt beschreiben.',
    topicDe: 'Beziehungen & Austausch',
  },
  'a22-u05': {
    titleDe: 'Pflichten und Ratschläge',
    descriptionDe: 'Notwendigkeiten (〜なければならない), praktische Empfehlungen (〜たほうがいい) und behutsame Vorschläge formulieren.',
    canDoObjectiveDe: 'Verpflichtungen klar benennen und anderen hilfreiche, angemessene Ratschläge geben.',
    topicDe: 'Rat & Verantwortung',
  },
  'a22-u06': {
    titleDe: 'Personen und Gegenstände näher beschreiben',
    descriptionDe: 'Mehrere Eigenschaften mit 〜くて / 〜で verbinden und mit der Struktur 「は〜が」 äußere Merkmale schildern.',
    canDoObjectiveDe: 'Personen und Objekte anhand mehrerer Merkmale präzise identifizieren und beschreiben.',
    topicDe: 'Aussehen & Merkmale',
  },
  'a22-u07': {
    titleDe: 'Attributsätze (Relativsätze)',
    descriptionDe: 'Sätze in der Grundform direkt vor ein Nomen stellen (昨日買った本, 私が住んでいる町), um Nomen detailliert näher zu bestimmen.',
    canDoObjectiveDe: 'Ausführliche Beschreibungen mit vorangestellten Relativsätzen sicher entschlüsseln und bilden.',
    topicDe: 'Nomenmodifikation',
  },
  'a22-u08': {
    titleDe: 'Zitieren und indirekte Rede',
    descriptionDe: 'Gedanken (〜と思う), Aussagen (〜と言う) und indirekte Fragen (〜かどうか / Fragewort + か) flüssig einbetten.',
    canDoObjectiveDe: 'Aussagen anderer, eigene Gedanken und indirekte Fragen korrekt wiedergeben.',
    topicDe: 'Meinungen & Zitate',
  },
  'a22-u09': {
    titleDe: 'Veränderung und neue Gewohnheiten',
    descriptionDe: 'Allmähliche Zustandsänderungen (〜くなる / 〜になる) und neu erworbene Fähigkeiten oder Gewohnheiten (〜ようになる) ausdrücken.',
    canDoObjectiveDe: 'Veränderte Gewohnheiten, Entwicklungen und neu gewonnene Fähigkeiten anschaulich schildern.',
    topicDe: 'Wandel & Entwicklung',
  },
  'a22-u10': {
    titleDe: 'Alltägliche Bedingungen und Einräumungen',
    descriptionDe: 'Zwangsläufige Folgen mit 〜と, alltägliche Bedingungen mit 〜たら und Einräumungen mit 〜ても („selbst wenn“) sicher anwenden.',
    canDoObjectiveDe: 'Alltägliche Wenn-Dann-Zusammenhänge und Einschränkungen situationsgerecht formulieren.',
    topicDe: 'Bedingung & Folge',
  },
  'a22-u11': {
    titleDe: 'Ausprobieren, Vorbereiten und Abschluss',
    descriptionDe: 'Mit 〜てみる Versuche, mit 〜ておく vorausschauende Vorbereitung und mit 〜てしまう Abschluss oder Bedauern ausdrücken.',
    canDoObjectiveDe: 'Vorbereitungen, Versuche sowie endgültige oder bedauerliche Ergebnisse natürlich schildern.',
    topicDe: 'Vorbereitung & Versuch',
  },
  'a22-u12': {
    titleDe: 'Alltagsprobleme souverän lösen',
    descriptionDe: 'Unerwartete Schwierigkeiten (〜すぎる, 〜やすい / 〜にくい) schildern und gemeinsam Lösungen aushandeln.',
    canDoObjectiveDe: 'Alltagsprobleme verständlich erklären, um Abhilfe bitten und flexibel reagieren.',
    topicDe: 'Problemlösung im Alltag',
  },

  // ==================== B1.1 (12) ====================
  'b11-u01': {
    titleDe: 'Zusammenhängendes Erzählen',
    descriptionDe: 'Mit 〜ところだ, 〜ばかりだ und Satzverknüpfern mehrere Ereignisse zu einer flüssigen Erzählung verbinden.',
    canDoObjectiveDe: 'Erlebnisse und Ereignisfolgen kohärent und mit klarem zeitlichem Fokus erzählen.',
    topicDe: 'Erzählen & Berichten',
  },
  'b11-u02': {
    titleDe: 'Zeitliche Grenzen und Begleitumstände',
    descriptionDe: 'Mit 〜うちに, 〜最中に, 〜たびに und 〜ついでに feine zeitliche Übergänge zwischen Ereignissen erfassen.',
    canDoObjectiveDe: 'Komplexe zeitliche Zusammenhänge und gekoppelte Ereignisse genau interpretieren.',
    topicDe: 'Zeitliche Relationen',
  },
  'b11-u03': {
    titleDe: 'Das System der Konditionalformen',
    descriptionDe: 'Die vier japanischen Konditionalformen (と・ば・たら・なら) nach Naturgesetz, Rat, Folge und Gesprächsvoraussetzung abgrenzen.',
    canDoObjectiveDe: 'Bedingungen und mögliche Folgen mit der jeweils passenden Konditionalform präzise ausdrücken.',
    topicDe: 'Konditionalsystem',
  },
  'b11-u04': {
    titleDe: 'Passivkonstruktionen (受身)',
    descriptionDe: 'Direktes Passiv, indirektes Betroffenheitspassiv und sachliches Passiv (〜られる / 〜によって) aus der Perspektive der Betroffenen beherrschen.',
    canDoObjectiveDe: 'Ereignisse aus Sicht der Betroffenen oder sachlich-unpersönlich im Passiv darstellen.',
    topicDe: 'Diathese & Perspektive',
  },
  'b11-u05': {
    titleDe: 'Kausativkonstruktionen (使役)',
    descriptionDe: 'Veranlassung („jemanden etwas tun lassen“) und Erlaubnis mit Kausativverben und 〜させてください klar unterscheiden.',
    canDoObjectiveDe: 'Erlaubnis, Anleitung und Zwang mithilfe von Kausativformen eindeutig ausdrücken.',
    topicDe: 'Kausativ & Erlaubnis',
  },
  'b11-u06': {
    titleDe: 'Kausativ-Passiv',
    descriptionDe: 'Mit 〜させられる und der verkürzten Godan-Form (〜される) ausdrücken, dass man zu etwas gezwungen oder innerlich bewegt wurde.',
    canDoObjectiveDe: 'Erfahrungen, die durch äußeren Druck oder fremde Einwirkung entstanden sind, präzise schildern.',
    topicDe: 'Fremdbestimmte Erfahrungen',
  },
  'b11-u07': {
    titleDe: 'Gefallen und Dankbarkeit ausdrücken',
    descriptionDe: 'Mit 〜てあげる, 〜てくれる, 〜てもらう und 〜ていただく Hilfe, Dank und höfliche Bitten perspektivisch richtig ausdrücken.',
    canDoObjectiveDe: 'Die Richtung von Hilfeleistungen sowie Dankbarkeit und höfliche Bitten sprachlich sauber markieren.',
    topicDe: 'Gefallen & Dank',
  },
  'b11-u08': {
    titleDe: 'Zweck, Ziel und Verwendungszweck',
    descriptionDe: 'Willentliches Ziel (〜ために), angestrebten Zustand (〜ように) und Verwendungszweck (〜のに) klar voneinander abgrenzen.',
    canDoObjectiveDe: 'Absichten, angestrebte Zielzustände und praktische Zwecke grammatisch korrekt unterscheiden.',
    topicDe: 'Ziel & Zweck',
  },
  'b11-u09': {
    titleDe: 'Erwartung und Gewissheit',
    descriptionDe: 'Mit 〜はずだ, 〜はずがない, 〜に違いない und 〜かもしれない den Grad der eigenen Sicherheit fein abstufen.',
    canDoObjectiveDe: 'Logische Erwartungen, feste Überzeugungen und Unsicherheit nuanciert ausdrücken.',
    topicDe: 'Epistemische Modalität',
  },
  'b11-u10': {
    titleDe: 'Informationen weitergeben und Hörensagen',
    descriptionDe: 'Mit 〜そうだ (Hörensagen), 〜によると und 〜とのことだ übermittelte Informationen samt Quelle sachlich wiedergeben.',
    canDoObjectiveDe: 'Informationen aus zweiter Hand unter Angabe der Quelle objektiv weitergeben.',
    topicDe: 'Bericht & Medien',
  },
  'b11-u11': {
    titleDe: 'Eindruck, Anschein und Evidenz',
    descriptionDe: 'Direkten visuellen Eindruck (〜そうだ), sinnliche Schlussfolgerung (〜ようだ / 〜みたいだ) und indirekte Hinweise (〜らしい) abgrenzen.',
    canDoObjectiveDe: 'Zwischen unmittelbarem Eindruck, eigener Schlussfolgerung und äußeren Anhaltspunkten unterscheiden.',
    topicDe: 'Evidentialität & Eindruck',
  },
  'b11-u12': {
    titleDe: 'Selbstständige Entschlüsse und Vorsätze',
    descriptionDe: 'Mit 〜ことにする, 〜ことにしている und 〜ようにしている persönliche Entscheidungen, feste Vorsätze und Motive erläutern.',
    canDoObjectiveDe: 'Eigene Entscheidungen, regelmäßige Bemühungen und Beweggründe überzeugend erklären.',
    topicDe: 'Entscheidungsfindung',
  },

  // ==================== B1.2 (12) ====================
  'b12-u01': {
    titleDe: 'Transitive und intransitive Verbpaare',
    descriptionDe: 'Japanische Verbpaare (開く・開ける, 決まる・決める) sicher trennen, um eigenständiges Geschehen von bewusstem Handeln abzugrenzen.',
    canDoObjectiveDe: 'Spontane Vorgänge und absichtliche Handlungen mithilfe transitiver und intransitiver Verben genau unterscheiden.',
    topicDe: 'Ereignisstruktur',
  },
  'b12-u02': {
    titleDe: 'Resultatszustände (〜ている vs. 〜てある)',
    descriptionDe: 'Beobachtete Zustände (intransitiv + ている) mit absichtlich vorbereiteten Zuständen (transitiv + てある) gezielt kontrastieren.',
    canDoObjectiveDe: 'Einfach vorliegende Zustände klar von gezielt herbeigeführten Vorbereitungen unterscheiden.',
    topicDe: 'Zustand & Vorbereitung',
  },
  'b12-u03': {
    titleDe: 'Beginn, Abbruch, Abschluss und Bedauern',
    descriptionDe: 'Mit 〜始める, 〜終わる, 〜かける, 〜切る Handlungsphasen und mit 〜ばよかった nachträgliches Bedauern ausdrücken.',
    canDoObjectiveDe: 'Verlaufsphasen von Handlungen sowie irreales Bedauern über Vergangenes genau formulieren.',
    topicDe: 'Aspekt & Bedauern',
  },
  'b12-u04': {
    titleDe: 'Begründete Schlussfolgerungen',
    descriptionDe: 'Mit 〜わけだ, 〜はずだ sowie 〜おかげで / 〜せいで Ursachen, Gründe und logische Folgerungen miteinander verknüpfen.',
    canDoObjectiveDe: 'Nachvollziehbare Schlüsse ziehen und positive wie negative Ursachen gezielt bewerten.',
    topicDe: 'Ursache & Begründung',
  },
  'b12-u05': {
    titleDe: 'Hörensagen und Zitatquellen trennen',
    descriptionDe: 'Mit 〜そうだ, 〜らしい und 〜と言われている übermittelte Aussagen sauber von der eigenen Behauptung abgrenzen.',
    canDoObjectiveDe: 'Fremde Behauptungen und allgemeine Annahmen klar von eigenen Feststellungen trennen.',
    topicDe: 'Quellenzuordnung',
  },
  'b12-u06': {
    titleDe: 'Einräumung und Kontrast',
    descriptionDe: 'Mit 〜のに, 〜にもかかわらず und 〜一方で unerwartete Ergebnisse sowie deutliche Gegensätze zwischen zwei Seiten formulieren.',
    canDoObjectiveDe: 'Widersprüche zur Erwartung sowie gegensätzliche Aspekte prägnant miteinander verbinden.',
    topicDe: 'Kontrast & Konzession',
  },
  'b12-u07': {
    titleDe: 'Nominalisierung mit の und こと',
    descriptionDe: 'Je nach Kontext — Wahrnehmung, Bewertung oder formelle Definition — die passenden Nominalisierer の und こと sicher wählen.',
    canDoObjectiveDe: 'Abstrakte Sachverhalte und Handlungen entsprechend den Restriktionen von の und こと nominalisieren.',
    topicDe: 'Abstrakte Satzstrukturen',
  },
  'b12-u08': {
    titleDe: 'Tendenzen und fortlaufender Wandel',
    descriptionDe: 'Mit 〜がちだ, 〜つつある und 〜っぱなし wiederkehrende Neigungen, Vernachlässigung und allmähliche Veränderungen schildern.',
    canDoObjectiveDe: 'Wiederkehrende Tendenzen, achtlos belassene Zustände und schleichende Entwicklungen beschreiben.',
    topicDe: 'Trends & Wandel',
  },
  'b12-u09': {
    titleDe: 'Ausmaß, Grad und Einschränkung',
    descriptionDe: '〜ばかり, 〜だけ, 〜しか〜ない und 〜ほど kontrastieren, um Umfang, Menge und subjektive Betonung exakt zu steuern.',
    canDoObjectiveDe: 'Feine Bedeutungsunterschiede bei Intensität, Menge und ausschließlicher Einschränkung ausdrücken.',
    topicDe: 'Umfang & Maß',
  },
  'b12-u10': {
    titleDe: 'Eigene Entschlüsse vs. äußere Regeln',
    descriptionDe: 'Persönliche Entscheidungen (〜ことにした) deutlich von äußeren Beschlüssen und geltenden Regeln (〜ことになった / 〜ことになっている) trennen.',
    canDoObjectiveDe: 'Selbstbestimmte Entschlüsse grammatisch klar von externen Vorgaben und Abmachungen unterscheiden.',
    topicDe: 'Regeln & Vereinbarungen',
  },
  'b12-u11': {
    titleDe: 'Überzeugen und höflicher Widerspruch',
    descriptionDe: 'Mit 〜のではないか, 〜といっても und 〜わりに begründete Ansichten behutsam darlegen und höflich Einwände erheben.',
    canDoObjectiveDe: 'Den eigenen Standpunkt darlegen und abweichende Meinungen diplomatisch äußern.',
    topicDe: 'Diskussion & Einwand',
  },
  'b12-u12': {
    titleDe: 'Zusammenhängende Meinungsäußerung',
    descriptionDe: 'Beispiele (〜たとえば), Themenführung (〜について) und Zusammenfassungen (〜つまり) zu einer geschlossenen Stellungnahme verbinden.',
    canDoObjectiveDe: 'Eine logisch gegliederte, mehrsätzige Stellungnahme selbstständig formulieren.',
    topicDe: 'Kohärenter Diskurs',
  },

  // ==================== B2.1 (12) ====================
  'b21-u01': {
    titleDe: 'Einschränkung und Teilverneinung',
    descriptionDe: 'Mit 〜わけではない, 〜とは限らない und 〜というわけではない voreilige Verallgemeinerungen präzise eingrenzen.',
    canDoObjectiveDe: 'Übergeneralisierungen entkräften und differenzierte Teilverneinungen sicher formulieren.',
    topicDe: 'Präzise Logik',
  },
  'b21-u02': {
    titleDe: 'Unvermeidbarkeit und Zwänge',
    descriptionDe: 'Mit 〜ざるを得ない, 〜わけにはいかない und 〜ほかない unausweichliche Notwendigkeiten sowie moralische oder soziale Grenzen ausdrücken.',
    canDoObjectiveDe: 'Unvermeidbare Handlungen, soziale Verpflichtungen und fehlende Alternativen genau differenzieren.',
    topicDe: 'Zwang & Unvermeidbarkeit',
  },
  'b21-u03': {
    titleDe: 'Komplexe Modalität und Risikoeinschätzung',
    descriptionDe: 'Mit 〜おそれがある, 〜に相違ない und 〜かねない Risiken, starke Gewissheit und unerwünschte Möglichkeiten abwägen.',
    canDoObjectiveDe: 'Aussagekraft von Einschätzungen und drohende Risiken differenziert erkennen und ausdrücken.',
    topicDe: 'Risiko & Gewissheit',
  },
  'b21-u04': {
    titleDe: 'Gehobene Konditionalkonstruktionen',
    descriptionDe: 'Mit 〜さえ〜ば, 〜としたら und 〜ない限り strenge Voraussetzungen, Minimalbedingungen und hypothetische Szenarien formulieren.',
    canDoObjectiveDe: 'Hypothetische Annahmen, notwendige Mindestbedingungen und Geltungsgrenzen logisch darlegen.',
    topicDe: 'Hypothetisches Schließen',
  },
  'b21-u05': {
    titleDe: 'Konzession und gebrochene Erwartungen',
    descriptionDe: 'Mit 〜ものの, 〜とはいえ und 〜くせに eine Tatsache anerkennen und dennoch eine unerwartete Folgerung anschließen.',
    canDoObjectiveDe: 'Argumente mit Gegenüberstellungen, Vorbehalten und enttäuschten Erwartungen genau auswerten.',
    topicDe: 'Einwand & Konzession',
  },
  'b21-u06': {
    titleDe: 'Kausalität und Begleitentwicklungen',
    descriptionDe: 'Mit 〜ことから, 〜に伴い und 〜あまり formelle Gründe, Begleitveränderungen und Folgen übermäßiger Emotionen ausdrücken.',
    canDoObjectiveDe: 'Formelle Kausalstrukturen und mehrschichtige Begleitzusammenhänge verstehen und anwenden.',
    topicDe: 'Kausalzusammenhänge',
  },
  'b21-u07': {
    titleDe: 'Geltungsbereich erweitern und zuspitzen',
    descriptionDe: 'Mit 〜に限らず, 〜ばかりか und 〜どころか Geltungsbereiche überzeugend ausweiten oder scharfe Gegensätze betonen.',
    canDoObjectiveDe: 'Steigerungen, Bereichserweiterungen und deutliche Gegenüberstellungen präzise erfassen.',
    topicDe: 'Reichweite & Steigerung',
  },
  'b21-u08': {
    titleDe: 'Vergleich und kritische Bewertung',
    descriptionDe: 'Mit 〜に比べると, 〜に反して und 〜甲斐がある Ergebnisse im Vergleich zu Erwartungen sowie den Wert von Mühen beurteilen.',
    canDoObjectiveDe: 'Vor- und Nachteile von Alternativen sowie unerwartete Resultate ausgewogen bewerten.',
    topicDe: 'Kritische Bewertung',
  },
  'b21-u09': {
    titleDe: 'Indirekte Sprache und Rücksichtnahme',
    descriptionDe: 'Mit 〜かねる, 〜とは言えない und abmildernden Wendungen Zwischentöne erkennen und gesichtswahrend ablehnen oder einschränken.',
    canDoObjectiveDe: 'Indirekte Absichten zwischen den Zeilen erfassen und Ablehnung oder Vorbehalt diplomatisch formulieren.',
    topicDe: 'Pragmatik & Höflichkeit',
  },
  'b21-u10': {
    titleDe: 'Stilebene und zwischenmenschliche Nuancen',
    descriptionDe: 'Mit 〜ものだ, 〜ことだ und feiner Tonabstimmung den Ausdruck an die soziale Distanz zum Gegenüber anpassen.',
    canDoObjectiveDe: 'Formalitätsgrad und Tonlage der jeweiligen sozialen Beziehung sicher anpassen.',
    topicDe: 'Soziales Register',
  },
  'b21-u11': {
    titleDe: 'Komplexe Nomenmodifikation',
    descriptionDe: 'Mit 〜における, 〜に関する und 〜をめぐる informationsdichte Zeitungs- und Fachsätze strukturell sicher zerlegen.',
    canDoObjectiveDe: 'Die Kernstruktur dichter Sätze mit langen vorangestellten Attributen fehlerfrei erfassen.',
    topicDe: 'Dichtes Lesen',
  },
  'b21-u12': {
    titleDe: 'Strukturierte Argumentation aufbauen',
    descriptionDe: 'Mit 〜を踏まえて, 〜観点から und 〜という点では mehrstufige Argumentationen klar gliedern und begründen.',
    canDoObjectiveDe: 'Unter Angabe von Grundlagen und Perspektiven schlüssige Argumentationen entwickeln und prüfen.',
    topicDe: 'Argumentationsaufbau',
  },

  // ==================== B2.2 (12) ====================
  'b22-u01': {
    titleDe: 'System der respektvollen Sprache (Sonkeigo)',
    descriptionDe: 'Sonderformen (いらっしゃる・おっしゃる・ご覧になる) und produktive Muster (お〜になる / 〜られる) sicher beherrschen.',
    canDoObjectiveDe: 'Handlungen von Gesprächspartnern und Vorgesetzten mit korrektem Sonkeigo respektvoll hervorheben.',
    topicDe: 'Keigo — Sonkeigo',
  },
  'b22-u02': {
    titleDe: 'Bescheidenheits- und Höflichkeitssprache (Kenjōgo)',
    descriptionDe: 'Kenjōgo I (お〜する・伺う・拝見する) und Kenjōgo II / Teineigo (参る・申す・いたす・存じる) klar unterscheiden.',
    canDoObjectiveDe: 'Eigene Handlungen und die der eigenen Gruppe gegenüber Kunden und Vorgesetzten korrekt bescheiden ausdrücken.',
    topicDe: 'Keigo — Kenjōgo',
  },
  'b22-u03': {
    titleDe: 'Geschäftliche Anfragen und Korrespondenz',
    descriptionDe: 'Professionelle E-Mails, höfliche Bitten (〜ていただけますでしょうか) und Genehmigungsformeln (〜させていただく) anwenden.',
    canDoObjectiveDe: 'Formelle geschäftliche Anfragen und berufliche E-Mails sicher verstehen und verfassen.',
    topicDe: 'Geschäftskorrespondenz',
  },
  'b22-u04': {
    titleDe: 'Wechsel zwischen Schriftsprache und gesprochener Sprache',
    descriptionDe: 'Mit 〜である, 〜において und der Ren’yō-Chūshi-Form Alltagssprache in prägnante formelle Schriftsprache übertragen.',
    canDoObjectiveDe: 'Aussagen flüssig zwischen mündlichem Stil und formeller Schriftsprache umformen.',
    topicDe: 'Schriftsprachlicher Stil',
  },
  'b22-u05': {
    titleDe: 'Abstrakte und fachliche Definitionen',
    descriptionDe: 'Mit 〜とは〜のことである, 〜に相当する und 〜を意味する Begriffe, Konzepte und Kriterien klar definieren.',
    canDoObjectiveDe: 'Sachtexte mit abstrakten Definitionen und Fachkriterien präzise verstehen.',
    topicDe: 'Definition & Erläuterung',
  },
  'b22-u06': {
    titleDe: 'Belege und Quellen präzise anführen',
    descriptionDe: 'Mit 〜に基づいて, 〜に応じて und 〜の結果として Daten, Studien und Kriterien sauber zitieren.',
    canDoObjectiveDe: 'Objektive Belege, Quellenangaben und persönliche Deutung des Autors klar auseinanderhalten.',
    topicDe: 'Forschung & Belege',
  },
  'b22-u07': {
    titleDe: 'Klauseln und formelle Bedingungen',
    descriptionDe: 'Mit 〜に際して, 〜を問わず und 〜次第 Richtlinien, Ausnahmebedingungen und offizielle Voraussetzungen erfassen.',
    canDoObjectiveDe: 'Formelle Bedingungen, Vorbehalte und Ausnahmen in Regelwerken und Mitteilungen exakt verstehen.',
    topicDe: 'Vorschriften & Bedingungen',
  },
  'b22-u08': {
    titleDe: 'Formelle Wechselbeziehungen und Verläufe',
    descriptionDe: 'Mit 〜につれて, 〜にしたがって und 〜とともに proportionale Entwicklungen und gekoppelte Veränderungen schildern.',
    canDoObjectiveDe: 'Allmähliche Entwicklungen, proportionale Zusammenhänge und mehrfaktorielle Verläufe logisch beschreiben.',
    topicDe: 'Logische Entwicklung',
  },
  'b22-u09': {
    titleDe: 'Mehrere Perspektiven und Kontroversen',
    descriptionDe: 'Mit 〜をめぐって, 〜半面 und 〜という見方もある gegensätzliche Positionen neutral einander gegenüberstellen.',
    canDoObjectiveDe: 'Widerstreitende Standpunkte zu gesellschaftlichen Streitfragen ausgewogen vergleichen.',
    topicDe: 'Gesellschaftliche Debatten',
  },
  'b22-u10': {
    titleDe: 'Formelle Informationen bündeln und zusammenfassen',
    descriptionDe: 'Mit 〜をはじめ, 〜を中心に und 要するに Kernpunkte aus Berichten und Briefings prägnant verdichten.',
    canDoObjectiveDe: 'Wesentliche Aussagen aus offiziellen Berichten und Präsentationen präzise zusammenfassen.',
    topicDe: 'Berichte & Briefings',
  },
  'b22-u11': {
    titleDe: 'Berufliche Probleme diplomatisch klären',
    descriptionDe: 'Mit 〜につきまして, 〜致しかねます und 〜を機に Verzögerungen, Entschuldigungen und Lösungsvorschläge professionell handhaben.',
    canDoObjectiveDe: 'Auf betriebliche Störungen und Kundenanfragen formell, verbindlich und lösungsorientiert reagieren.',
    topicDe: 'Berufliche Problemlösung',
  },
  'b22-u12': {
    titleDe: 'Begründete offizielle Stellungnahmen',
    descriptionDe: 'Mit 〜にほかならない, 〜が求められる und 〜べきである überzeugende, belegte Empfehlungen und Positionen ausarbeiten.',
    canDoObjectiveDe: 'Eine stimmige, auf objektiven Belegen fußende offizielle Position oder Empfehlung präsentieren.',
    topicDe: 'Formelle Empfehlungen',
  },

  // ==================== C1.1 (10) ====================
  'c11-u01': {
    titleDe: 'Gehobene Einschränkung und rhetorische Betonung',
    descriptionDe: 'Mit 〜のみならず, 〜にとどまらず und 〜いかんによらず formelle Bereichserweiterungen und unbedingte Grenzen entschlüsseln.',
    canDoObjectiveDe: 'Anspruchsvolle Leitartikel mit erweiterter Reichweite und rhetorischer Zuspitzung genau interpretieren.',
    topicDe: 'Rhetorische Reichweite',
  },
  'c11-u02': {
    titleDe: 'Gehobene Konzessivkonstruktionen',
    descriptionDe: 'Hochformelle Einräumungen und Grenzfälle wie 〜たところで, 〜であれ〜であれ und 〜といえども analytisch erfassen.',
    canDoObjectiveDe: 'Feine logische Wirkungen komplexer Konzessiv- und Ausschlussstrukturen präzise erfassen.',
    topicDe: 'Komplexe Konzession',
  },
  'c11-u03': {
    titleDe: 'Implizite Voraussetzungen und Untertöne',
    descriptionDe: 'Über 〜ものなら, 〜とあれば und 〜あっての unausgesprochene Bedingungen und zugespitzte Implikationen erfassen.',
    canDoObjectiveDe: 'Unausgesprochene Prämissen und implizite Absichten des Autors zuverlässig erkennen.',
    topicDe: 'Pragmatische Inferenz',
  },
  'c11-u04': {
    titleDe: 'Ellipsen und Referenzketten im Text',
    descriptionDe: 'Ausgelassene Subjekte, Diskursverweise (それゆえ・同氏・前者) und absatzübergreifende Kohäsionsketten exakt verfolgen.',
    canDoObjectiveDe: 'Ausgelassene Akteure und Verweisbezüge über lange Absätze hinweg fehlerfrei rekonstruieren.',
    topicDe: 'Textkohäsion',
  },
  'c11-u05': {
    titleDe: 'Subtile Modalität und wertende Haltung',
    descriptionDe: 'Feine epistemische und normative Bewertungen wie 〜きらいがある, 〜に堪えない und 〜まじき sicher einordnen.',
    canDoObjectiveDe: 'Zurückhaltende Kritik, tiefe Bewegtheit und normative Urteile an grammatischen Markern ablesen.',
    topicDe: 'Haltung & Bewertung',
  },
  'c11-u06': {
    titleDe: 'Rhetorische Steigerung und Zuspitzung',
    descriptionDe: 'Mit 〜に至っては, 〜はもとより und 〜をおいてほかにない rhetorische Klimax und herausgehobene Extremfälle analysieren.',
    canDoObjectiveDe: 'Die argumentationsverstärkende Wirkung rhetorischer Anordnung und Steigerung durchschauen.',
    topicDe: 'Rhetorische Struktur',
  },
  'c11-u07': {
    titleDe: 'Stilunterschiede und klassisch geprägte Wendungen',
    descriptionDe: 'Klassisch hergeleitete schriftsprachliche Formen in Kommentaren und Essays (〜べからず, 〜がたい, 〜ずにはおかない) sicher deuten.',
    canDoObjectiveDe: 'Die stilistische Klangfarbe formeller und klassisch geprägter Grammatikformen erkennen.',
    topicDe: 'Stilistik',
  },
  'c11-u08': {
    titleDe: 'Gehobene öffentliche und institutionelle Prosa',
    descriptionDe: 'Politische, rechtliche und institutionelle Dokumente mit 〜に照らして, 〜をもって und 〜に先立ち präzise erschließen.',
    canDoObjectiveDe: 'Genaue Anforderungen und Geltungsbereiche dichter öffentlicher und institutioneller Texte erfassen.',
    topicDe: 'Institutionelle Prosa',
  },
  'c11-u09': {
    titleDe: 'Literarische Perspektive und Bildsprache',
    descriptionDe: 'Mit 〜かのように, 〜めく und erlebter Rede Erzählperspektive, sinnliche Bilder und sprachliche Nuancen untersuchen.',
    canDoObjectiveDe: 'Erzählfokus und bildhafte Nebenbedeutungen in literarischen Texten vertieft interpretieren.',
    topicDe: 'Literatur & Erzählkunst',
  },
  'c11-u10': {
    titleDe: 'Kritisches Lesen komplexer Argumentationen',
    descriptionDe: 'Anhand von Signalen wie 〜とは言えなくもない und 〜に過ぎない Belege, Grenzen und Tendenzen in langen Essays prüfen.',
    canDoObjectiveDe: 'Die Stichhaltigkeit von Thesen und logische Grenzen anhand der Textbelege kritisch bewerten.',
    topicDe: 'Kritisches Lesen',
  },

  // ==================== C1.2 (10) ====================
  'c12-u01': {
    titleDe: 'Anspruchsvolle Argumentationsarchitektur',
    descriptionDe: 'Mit 〜に鑑み, 〜を前提とすれば und 〜帰結に至る tragfähige Thesen und Gegenargumentationen aufbauen.',
    canDoObjectiveDe: 'Vielschichtige formelle Argumentationen mit klaren Prämissen und logischem Aufbau gestalten.',
    topicDe: 'Gehobene Argumentation',
  },
  'c12-u02': {
    titleDe: 'Synthese mehrerer Perspektiven',
    descriptionDe: 'Mit 〜と相まって, 〜一方で und 〜を軸に unterschiedliche Quellen und Sichtweisen zu einer geschlossenen Linie verbinden.',
    canDoObjectiveDe: 'Mehrere Quellen und konkurrierende Gesichtspunkte zu einem ausgewogenen Fazit zusammenführen.',
    topicDe: 'Perspektivensynthese',
  },
  'c12-u03': {
    titleDe: 'Differenzierte Kritik und Würdigung',
    descriptionDe: 'Mit 〜に値する, 〜の極み und 〜は否めない ausgewogenes Lob, Vorbehalte und fundierte Kritik präzise formulieren.',
    canDoObjectiveDe: 'Werke, Maßnahmen und Ideen mit klaren Kriterien und Abwägungen fundiert rezensieren.',
    topicDe: 'Differenzierte Kritik',
  },
  'c12-u04': {
    titleDe: 'Akademischer Diskurs und Wissenschaftssprache',
    descriptionDe: 'Mit 〜を示唆する, 〜に依拠する und 〜と位置づけられる Fragestellungen, Methodik und Forschungsergebnisse darstellen.',
    canDoObjectiveDe: 'Wissenschaftliche Abstracts, Forschungsstände und Ergebnisteile sicher lesen und formulieren.',
    topicDe: 'Akademisches Japanisch',
  },
  'c12-u05': {
    titleDe: 'Gehobene Berufs- und Verhandlungskommunikation',
    descriptionDe: 'Mit 〜を皮切りに, 〜を余儀なくされる und 〜に越したことはない Führungsbriefings und strategische Verhandlungen gestalten.',
    canDoObjectiveDe: 'In anspruchsvollen geschäftlichen und institutionellen Kontexten strategisch und überzeugend kommunizieren.',
    topicDe: 'Führungs- & Verhandlungssprache',
  },
  'c12-u06': {
    titleDe: 'Überzeugende öffentliche Stellungnahmen',
    descriptionDe: 'Mit 〜なくして〜ない, 〜こそ und 〜てやまない klare Thesen, Konzessionen und Appelle wirkungsvoll verbinden.',
    canDoObjectiveDe: 'Reden und Kommentare adressatengerecht, überzeugend und stilistisch sicher gestalten.',
    topicDe: 'Überzeugung & Rhetorik',
  },
  'c12-u07': {
    titleDe: 'Literarische Ästhetik und Nachklang',
    descriptionDe: 'Anhand von 〜かのごとく, 〜と言わんばかりに sowie sprachlicher Zurückhaltung die Ästhetik moderner Essays und Prosa erfassen.',
    canDoObjectiveDe: 'Poetische Zurückhaltung, Jahreszeitenbezüge und bewusste Offenheit in literarischen Texten deuten.',
    topicDe: 'Literaturverständnis',
  },
  'c12-u08': {
    titleDe: 'Souveräner Register- und Keigo-Wechsel',
    descriptionDe: 'Flüssig zwischen kollegialem Gespräch, höflicher Beratung, formellem Bericht und gehobenem Keigo wechseln.',
    canDoObjectiveDe: 'Dieselbe Botschaft sicher und idiomatisch in vier verschiedene soziale Register übertragen.',
    topicDe: 'Registerbeherrschung',
  },
  'c12-u09': {
    titleDe: 'Zusammenfassung und interkulturelle Sprachmittlung',
    descriptionDe: 'Mit 〜を要約すると und 〜という趣旨である lange Artikel und Debatten ohne Informationsverlust bündeln und vermitteln.',
    canDoObjectiveDe: 'Komplexe japanische Inhalte aus mehreren Quellen präzise zusammenfassen und interkulturell vermitteln.',
    topicDe: 'Sprachmittlung & Synthese',
  },
  'c12-u10': {
    titleDe: 'Integrierter Gesamtdiskurs · Abschlussprojekt',
    descriptionDe: 'Grammatische Präzision, Leseverständnis, Hörnuancen und eigenständige Textproduktion über alle Bereiche hinweg vereinen.',
    canDoObjectiveDe: 'Authentischen gehobenen japanischen Diskurs über verschiedene Textsorten hinweg eigenständig meistern.',
    topicDe: 'Abschluss-Synthese',
  },
};
