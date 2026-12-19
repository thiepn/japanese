import type { InteractiveDialogueGermanOverlay } from '../utils/localePacks';

/**
 * Complete German localization overlays for the 10 preserved Bunshō 3.0
 * interactive dialogue scenarios (`idlg-a11-cafe` through `idlg-c12-editorial`).
 */
export const INTERACTIVE_DIALOGUES_GERMAN_30: Record<string, InteractiveDialogueGermanOverlay> = {
  'idlg-a11-cafe': {
    titleDe: 'Bestellen in einem Café in der Nachbarschaft',
    settingDe: 'Du betrittst ein ruhiges Café in Kyoto und bestellst höflich ein Getränk.',
    turnsDe: {
      t1: {
        speakerDe: 'Barista',
        partnerDe: 'Herzlich willkommen. Haben Sie sich schon für Ihre Bestellung entschieden?',
      },
      t2: {
        speakerDe: 'Du',
        partnerDe: 'Einen heißen Kaffee, bitte.',
      },
      t3: {
        speakerDe: 'Barista',
        partnerDe: 'Möchten Sie ihn hier trinken oder zum Mitnehmen?',
        promptDe: 'Wähle die natürliche höfliche Antwort für den Verzehr im Café:',
        branchLabelsDe: {
          b1: 'Ich trinke ihn hier.',
          b2: 'Diesen Ort trinken (schlicht, falsche Partikel).',
        },
        branchRepliesDe: {
          b1: 'Sehr gern. Bitte nehmen Sie an Ihrem Platz Platz.',
          b2: 'Oh, Sie möchten ihn hier genießen. Einen kleinen Moment bitte.',
        },
        branchFeedbackDe: {
          b1: 'Natürliche höfliche Wahl! で markiert den Handlungsort von 飲みます.',
          b2: 'Verwende gegenüber Personal die höfliche ます-Form und で (nicht を) für den Handlungsort.',
        },
      },
      t4: {
        speakerDe: 'Du',
        promptDe: 'Tippe oder sprich einen höflichen Dank zum Abschluss (oder frage nach dem Preis: いくらですか).',
        modelAnswerDe: 'Vielen Dank. Wie viel kostet es?',
        rubricDe: ['Verwendet die höfliche です/ます-Ebene', 'Passt zur Bestellsituation im Café'],
      },
    },
  },
  'idlg-a12-weekend': {
    titleDe: 'Über den gestrigen Ausflug sprechen',
    settingDe: 'Eine Mitschülerin fragt, was du gestern unternommen hast und wie es war.',
    turnsDe: {
      t1: {
        speakerDe: 'Sato-san',
        partnerDe: 'Gestern war frei, nicht wahr? Bist du irgendwohin gegangen?',
      },
      t2: {
        speakerDe: 'Du',
        partnerDe: 'Ja, ich bin mit einem Freund in den Park gegangen. Es hat sehr viel Spaß gemacht.',
      },
      t3: {
        speakerDe: 'Sato-san',
        partnerDe: 'Wie schön! Wie war das Wetter?',
        promptDe: 'Antworte korrekt in der Vergangenheit:',
        branchLabelsDe: {
          b1: 'Es war etwas kalt, aber das Wetter war schön.',
          b2: 'Es ist kalt, aber das Wetter ist schön (Präsens).',
        },
        branchRepliesDe: {
          b1: 'Das freut mich! Zeig mir bitte auch Fotos.',
          b2: 'Oh, ich meinte das Wetter von gestern.',
        },
        branchFeedbackDe: {
          b1: 'Saubere Vergangenheitsabstimmung bei い-Adjektiv (寒かった) und Nomen (天気でした).',
          b2: 'Auf Fragen in der Vergangenheit (どうでしたか) gehören Vergangenheitsprädikate (寒かったです / でした).',
        },
      },
      t4: {
        speakerDe: 'Du',
        promptDe: 'Antworte höflich auf Japanisch, dass du die Fotos gern zeigst, oder erzähle, was du im Park gegessen/getan hast (z. B. はい、いいですよ / 公園でコーヒーを飲みました).',
        modelAnswerDe: 'Ja, sehr gern. Nächstes Mal zeige ich sie dir bestimmt.',
        rubricDe: ['Hält den höflichen です/ます-Ton unter Mitschülern ein', 'Reagiert natürlich auf die Bitte nach Fotos oder ergänzt ein Detail im Präteritum'],
      },
    },
  },
  'idlg-a21-station': {
    titleDe: 'Im Museum nach dem Weg und der Fotoerlaubnis fragen',
    settingDe: 'Du fragst das Museumspersonal, ob im Foyer fotografiert werden darf.',
    turnsDe: {
      t1: {
        speakerDe: 'Aufsichtsperson',
        partnerDe: 'Guten Tag. Kann ich Ihnen bei etwas behilflich sein?',
      },
      t2: {
        speakerDe: 'Du',
        promptDe: 'Wähle die höfliche Art, um Erlaubnis zu bitten:',
        branchLabelsDe: {
          b1: 'Entschuldigung, darf ich in diesem Foyer Fotos machen?',
          b2: 'Man darf keine Fotos machen (falsche Sprechhandlung).',
        },
        branchRepliesDe: {
          b1: 'Ja, im Foyer ist es erlaubt. In den Ausstellungsräumen fotografieren Sie bitte nicht.',
          b2: 'Ähm, im Foyer dürfen Sie tatsächlich fotografieren.',
        },
        branchFeedbackDe: {
          b1: 'Korrekte Erlaubnisbitte mit 〜てもいいですか.',
          b2: 'てはいけません drückt ein Verbot aus; für Erlaubnisfragen steht てもいいですか.',
        },
      },
      t3: {
        speakerDe: 'Du',
        promptDe: 'Bestätige die Regel des Personals höflich auf Japanisch (z. B. わかりました / ありがとうございます) und frage optional nach Eingang oder Toilette.',
        modelAnswerDe: 'Verstanden. In den Ausstellungsräumen mache ich keine Fotos. Vielen Dank.',
        rubricDe: ['Bestätigt die Ausstellungsregel höflich', 'Hält höfliches ます/です-Register gegenüber dem Personal ein'],
      },
    },
  },
  'idlg-a22-advice': {
    titleDe: 'Freundschaftliche Reisetipps geben',
    settingDe: 'Ein Freund besucht im November Kyoto und fragt nach Tipps zu Kleidung und Buchungen.',
    turnsDe: {
      t1: {
        speakerDe: 'Kenta',
        partnerDe: 'Ich fahre nächsten Monat nach Kyoto — gibt es etwas, worauf ich achten sollte?',
      },
      t2: {
        speakerDe: 'Du',
        promptDe: 'Gib einen lockeren Ratschlag mit 〜たほうがいいよ (z. B. früh ein Hotel buchen oder einen warmen Mantel mitnehmen).',
        modelAnswerDe: 'Da es zur Herbstlaubzeit voll wird, solltest du frühzeitig reservieren.',
        rubricDe: ['Verwendet た-Form + ほうがいい', 'Hält den lockeren Ton unter Freunden ein (よ/から)'],
      },
    },
  },
  'idlg-b11-reschedule': {
    titleDe: 'Ein Gruppentreffen zum Lernen verschieben',
    settingDe: 'Du stimmst mit einem Kollegen einen neuen Termin ab, weil Starkregen die Bahnlinie unterbrochen hat.',
    turnsDe: {
      t1: {
        speakerDe: 'Nakamura-san',
        partnerDe: 'Wegen des Starkregens scheinen die Züge stillzustehen. Was machen wir mit der heutigen Lerngruppe?',
      },
      t2: {
        speakerDe: 'Du',
        promptDe: 'Wähle den rücksichtsvollen bedingten Vorschlag:',
        branchLabelsDe: {
          b1: 'Wenn es Ihnen zeitlich passt, wollen wir es auf Donnerstagabend legen?',
          b2: 'Sie müssen am Donnerstag kommen (schroffer Befehl).',
        },
        branchRepliesDe: {
          b1: 'Ja, Donnerstag passt bei mir. Machen wir es so.',
          b2: 'Das ist etwas kurzfristig … ich prüfe meinen Kalender und melde mich.',
        },
        branchFeedbackDe: {
          b1: 'Geschmeidige B1-Höflichkeitsbedingung (ご都合がよければ) + gemeinsamer Vorschlag (しませんか).',
          b2: 'Vermeide schlichte Pflichtformeln (なければならない) bei Terminvorschlägen unter Kollegen.',
        },
      },
      t3: {
        speakerDe: 'Du',
        promptDe: 'Bestätige den verlegten Termin am Donnerstagabend höflich auf Japanisch und nenne ein Detail (Uhrzeit, Ort oder Unterlagen).',
        modelAnswerDe: 'Vielen Dank. Dann bringe ich am Donnerstag um 18 Uhr die Unterlagen mit.',
        rubricDe: ['Bestätigt den neuen Donnerstagabendtermin höflich', 'Enthält ein konkretes Abstimmungsdetail (Zeit, Ort oder Unterlagen)'],
      },
    },
  },
  'idlg-b12-preparation': {
    titleDe: 'Veranstaltungsvorbereitungen aufteilen',
    settingDe: 'Du und eine Teamkollegin prüfen mithilfe von 〜ておく, was im Voraus vorbereitet wurde.',
    turnsDe: {
      t1: {
        speakerDe: 'Tanaka-san',
        partnerDe: 'Sind Mikrofon und Beamer für die morgige Infoveranstaltung schon überprüft?',
      },
      t2: {
        speakerDe: 'Du',
        partnerDe: 'Ja, ich habe sie vorhin schon vorab geprüft. Die Handouts sind auch für alle ausgedruckt.',
      },
      t3: {
        speakerDe: 'Du',
        promptDe: 'Frage höflich mit 〜ておく, ob noch etwas im Voraus vorbereitet werden sollte (oder biete an, Plätze/Getränke vorab bereitzustellen).',
        modelAnswerDe: 'Gibt es sonst noch etwas, das wir heute schon im Voraus vorbereiten sollten?',
        rubricDe: ['Verwendet 〜ておく natürlich für vorausschauende Vorbereitung', 'Hält ein kooperatives, höfliches Berufsregister ein'],
      },
    },
  },
  'idlg-b21-debate': {
    titleDe: 'Homeoffice und Zusammenarbeit vor Ort abwägen',
    settingDe: 'In einem Planungsworkshop vertrittst du eine ausgewogene Position, die das Gegenargument anerkennt.',
    turnsDe: {
      t1: {
        speakerDe: 'Moderation',
        partnerDe: 'Einige plädieren für vollständiges Homeoffice — wie sehen Sie das?',
      },
      t2: {
        speakerDe: 'Du',
        promptDe: 'Wähle die differenzierte B2-Konzession mit ausgewogener Position:',
        branchLabelsDe: {
          b1: 'Wenngleich Homeoffice sehr effizient ist, bleibt der persönliche Austausch für die Einarbeitung neuer Mitarbeitender unverzichtbar.',
          b2: 'Homeoffice ist schlecht. Alle sollten ins Büro kommen (zu pauschal).',
        },
        branchRepliesDe: {
          b1: 'Verstehe — ein Hybrid-Kompromiss erscheint tatsächlich realistisch.',
          b2: 'Könnten Sie auch Ihre konkreten Bedenken erläutern?',
        },
        branchFeedbackDe: {
          b1: 'Starke B2-Argumentation: räumt die Gegenseite mit とはいえ ein und bringt ein fundiertes Gegenargument.',
          b2: 'Differenziere auf B2-Niveau deinen Standpunkt mit Einräumungen (とはいえ / 一方で) und konkreten Gründen.',
        },
      },
      t3: {
        speakerDe: 'Du',
        promptDe: 'Schlage eine konkrete Hybrid-Regelung im formellen Japanisch vor (z. B. feste Bürotage oder Teamrunden) mit B2-Strukturen wie 〜たうえで / 〜一方で / 〜べきだ.',
        modelAnswerDe: 'Ja, ich halte ein Modell für sinnvoll, bei dem wir etwa zwei Bürotage pro Woche festlegen und konzentrierte Einzelarbeit im Homeoffice erledigen.',
        rubricDe: ['Formuliert einen konkreten Hybrid-Vorschlag', 'Verwendet B2-Diskursmuster (たうえで / 一方で / べきだ) im formellen Workshop-Register'],
      },
    },
  },
  'idlg-b22-keigo': {
    titleDe: 'Einen leitenden Geschäftsgast empfangen (Keigo)',
    settingDe: 'Du begrüßt am Empfang eine externe Führungskraft mit korrekter Trennung von Sonkeigo und Kenjōgo.',
    turnsDe: {
      t1: {
        speakerDe: 'Geschäftsgast (Führungskraft)',
        partnerDe: 'Vielen Dank, dass Sie sich heute Zeit nehmen. Ich habe die Unterlagen mitgebracht.',
      },
      t2: {
        speakerDe: 'Du',
        promptDe: 'Wähle die im Keigo korrekte Antwort (respektvoll für den Gast, bescheiden für dich selbst):',
        branchLabelsDe: {
          b1: 'Herzlichen Dank für Ihren heutigen Besuch. Ich geleite Sie sogleich in den Besprechungsraum.',
          b2: 'Vertauschtes Keigo (bescheiden für den Gast, respektvoll für sich selbst).',
        },
        branchRepliesDe: {
          b1: 'Vielen Dank. Dann freuen wir uns auf das Gespräch.',
          b2: 'Äh, ja … vielen Dank.',
        },
        branchFeedbackDe: {
          b1: 'Korrekte Paarung: お越しいただく (Ankunft des Gastes) + ご案内いたします (eigene bescheidene Handlung).',
          b2: 'Wende niemals bescheidenes 参る auf einen Gast oder respektvolles になる auf dich selbst an!',
        },
      },
      t3: {
        speakerDe: 'Du',
        promptDe: 'Biete dem Gast im korrekten Keigo einen Platz und Tee an (bescheidenes お持ちいたします / 差し上げます für dich, respektvolles お掛けください / お待ちください für den Gast).',
        modelAnswerDe: 'Ich bringe Ihnen sogleich Tee — nehmen Sie bitte Platz und gedulden Sie sich einen kleinen Moment.',
        rubricDe: ['Wendet bescheidenes Keigo korrekt auf die eigene Handlung an (お持ちいたします)', 'Wendet respektvolles Keigo korrekt auf den Gast an (お掛けになって / お待ちくださいませ)'],
      },
    },
  },
  'idlg-c11-panel': {
    titleDe: 'Auf eine kritische Rückfrage beim Symposium reagieren',
    settingDe: 'Eine Forschende aus dem Publikum hinterfragt die regionale Übertragbarkeit deiner Studie.',
    turnsDe: {
      t1: {
        speakerDe: 'Fragestellende Person',
        partnerDe: 'Ist es nicht verfrüht, allein auf Grundlage städtischer Umfragedaten über landesweite Trends zu urteilen?',
      },
      t2: {
        speakerDe: 'Du',
        promptDe: 'Formuliere eine akademische Antwort, die die methodische Grenze anerkennt (認めざるを得ない / ご指摘のとおり) und die nächsten Schritte skizziert.',
        modelAnswerDe: 'Wie Sie anmerken, müssen wir diese Grenze einräumen; wir beschränken uns jedoch nicht auf Großstädte und führen bereits Vergleichserhebungen auf dem Land durch.',
        rubricDe: ['Erkennt die Kritik sachlich ohne Abwehrhaltung an', 'Nutzt akademische C1-Strukturen (認めざるを得ない / にとどまらず)', 'Nennt einen konkreten methodischen nächsten Schritt'],
      },
    },
  },
  'idlg-c12-editorial': {
    titleDe: 'Redaktionskonferenz zur Bewahrung des Kulturerbes',
    settingDe: 'Du bündelst den Schlussgedanken eines Leitartikels im Spannungsfeld zwischen Bewahrung und zeitgemäßer Weiterentwicklung.',
    turnsDe: {
      t1: {
        speakerDe: 'Chefredaktion',
        partnerDe: 'Allein auf dem Erhalt von Tradition zu beharren, überzeugt die Leserschaft kaum. Wie sollten wir den Kommentar schließen?',
      },
      t2: {
        speakerDe: 'Du',
        promptDe: 'Verfasse eine prägnante Schlussthese auf C1.2-Niveau mit 〜に値する oder 〜にほかならない.',
        modelAnswerDe: 'Ich möchte damit schließen, dass nicht das Erstarren von Formen, sondern ihr zeitgemäßes Weiterleben wahre Bewahrung verdient.',
        rubricDe: ['Verbindet Bewahrung und zeitgemäße Entwicklung', 'Verwendet eine gehobene C1.2-Wertungsstruktur (に値する / にほかならない)', 'Wahrt journalistisch-essayistische Geschlossenheit'],
      },
    },
  },
};
