import { GrammarLessonGermanOverlay } from './grammarLessonsGermanOverlayA1A2';

// B1.1 (12) + B1.2 (12) + B2.1 (12) + B2.2 (12) = 48 grammar lessons
export const GRAMMAR_LESSONS_DE_B1_B2: Record<string, GrammarLessonGermanOverlay> = {
  // ==================== B1.1 ====================
  'gram-b11-u01': {
    titleDe: 'Kohärentes Erzählen, Diskurskonnektoren und gesprochene Verkürzungen',
    formationRuleDe: 'Vて / Vながら / すると / ところが / それで | 〜てる / 〜とく / 〜ちゃう',
    coreExplanationDe: 'Verbindet längere Erzählungen geschmeidig durch Satzkonnektoren wie すると („daraufhin / da“), ところが („jedoch wider Erwarten“) und それで („deshalb“) sowie natürliche gesprochene Kontraktionen (〜てる, 〜とく, 〜ちゃう).',
    keyTipDe: 'Auf すると folgt eine unmittelbare, oft überraschende Beobachtung — keine bewusste eigene Planung. ところが kündigt eine überraschende Wendung an.',
    registerNoteDe: 'Konnektoren gelten im gesprochenen wie geschriebenen Japanisch; Kontraktionen sind rein mündlich.',
    germanBridgeDe: {
      pattern: 'すると („und da plötzlich“) · ところが („doch wider Erwarten“) · それで („darum“)',
      comparisonDe: 'Entspricht lebendigen deutschen Erzählverknüpfern („Ich zog den Vorhang auf — und da lag überall Schnee“).',
    },
    englishBridgeEn: {
      pattern: 'すると ("thereupon") / ところが ("contrary to expectations") / 〜てる・〜とく・〜ちゃう',
      comparisonEn: 'Follow すると with an immediate discovery rather than a planned intention, and recognize 〜てる/〜とく/〜ちゃう in natural speech.',
    },
    examplesDe: {
      0: 'Ich zog die Vorhänge auf. Da erstreckte sich draußen eine geschlossene Schneedecke.',
      1: 'Ich dachte, es sei schnell erledigt. Wider Erwarten dauerte es jedoch weitaus länger.',
      2: 'Ich habe dir die wichtige Notiz auf dem Schreibtisch hingelegt, schau sie dir später an.',
    },
  },
  'gram-b11-u02': {
    titleDe: 'Zeitliche Grenzen und Momentaufnahmen (〜ところだ・〜ばかりだ・〜うちに・〜最中に)',
    formationRuleDe: 'Vる/Vている/Vた + ところだ | Vない/Vている + うちに | Nの/Vている + 最中に',
    coreExplanationDe: '〜ところだ fasst präzise den Augenblick kurz vor, mitten in oder unmittelbar nach einer Handlung; 〜うちに nutzt ein Zeitfenster, bevor sich der Zustand ändert („solange noch“); 〜最中に markiert eine plötzliche Störung mitten im Geschehen.',
    keyTipDe: '「食べたところだ」 bezeichnet objektiv „soeben fertig“, während 「食べたばかりだ」 das subjektive Gefühl „erst vor Kurzem“ ausdrückt.',
    registerNoteDe: 'Standard für zeitliche Präzision in Erzählungen und Alltag.',
    germanBridgeDe: {
      pattern: 'ところだ („gerade dabei / gerade eben“) · うちに („solange noch / bevor“) · 最中に („mitten in“)',
      comparisonDe: 'Vergleichbar mit deutschen Zeitfensterausdrücken: „bevor ich es vergesse“ (忘れないうちに) und „mitten im Gespräch“ (話している最中に).',
    },
    englishBridgeEn: {
      pattern: 'ところだ (exact stage) / ばかりだ (feels just done) / うちに ("while still") / 最中に ("right in the middle of")',
      comparisonEn: 'Pair Vないうちに ("before...") with preventive actions and 最中に with unexpected interruptions.',
    },
    examplesDe: {
      0: 'Ich bin genau jetzt im Begriff, zu Mittag zu essen.',
      1: 'Ich schreibe die Uhrzeit der Verabredung in meinen Kalender, bevor ich es vergesse.',
      2: 'Wäre ich eine Minute später gewesen, hätte ich den letzten Zug verpasst.',
    },
  },
  'gram-b11-u03': {
    titleDe: 'Das System der vier Konditionalformen (ば・なら vs. たら・と)',
    formationRuleDe: 'Vば (allgemeine Bedingung) | Grundform + なら (Gesprächsvoraussetzung „wenn es um … geht“)',
    coreExplanationDe: 'ば formuliert logische, hinreichende Bedingungen und allgemeine Regeln; なら greift ein Thema oder Vorhaben des Gesprächspartners auf, um Rat oder Vorschläge zu geben. Zusammen mit たら und と entsteht das vollständige japanische Konditionalsystem.',
    keyTipDe: 'Bei なら kann die Handlung im Hauptsatz zeitlich vor der Bedingung liegen („Wenn Sie nach Japan reisen, sollten Sie vorher buchen“).',
    registerNoteDe: 'Alltags- und Geschäftskommunikation sowie argumentierende Texte.',
    germanBridgeDe: {
      pattern: 'ば („sofern / wenn allgemein“) · なら („wenn es um … geht / falls du vorhast …“)',
      comparisonDe: 'Wo das Deutsche fast immer „wenn“ einsetzt, prüft das Japanische die Funktion: Nach Handlungsverb + ば (gleiches Subjekt) folgen in der Regel keine direkten Befehle — dort wählt man たら oder なら.',
    },
    englishBridgeEn: {
      pattern: 'ば (general sufficient condition) & なら (responsive "if it’s the case that...")',
      comparisonEn: 'Avoid pairing action verbs + ば with direct commands; use たら for sequences/requests and なら when responding to the listener’s stated plan.',
    },
    examplesDe: {
      0: 'Wenn wir früh aufbrechen, können wir dem Stau ausweichen.',
      1: 'Wenn Sie ein ruhiges Café suchen, empfehle ich die Gegend hinter dem Bahnhof.',
    },
  },
  'gram-b11-u04': {
    titleDe: 'Passiv und Betroffenheitspassiv (受身形)',
    formationRuleDe: 'Godan: a-Stamm + れる | Ichidan: られる | する→される | 来る→こられる',
    coreExplanationDe: 'Das japanische Passiv umfasst drei wichtige Typen: das direkte Passiv („wurde gelobt“), das indirekte Betroffenheitspassiv („wurde vom Regen überrascht“) und das sachliche Passiv mit unbelebtem Subjekt („wird weltweit gelesen“).',
    keyTipDe: 'Das Betroffenheitspassiv funktioniert sogar mit intransitiven Verben wie 降る, 泣く oder 死ぬ: 「雨に降られた」 („Es regnete mir unglücklicherweise auf den Kopf“).',
    registerNoteDe: 'Alltag und Schriftsprache; bei Werken und Erfindungen steht der Urheber mit 〜によって.',
    germanBridgeDe: {
      pattern: 'Direktes Passiv + japanisches Betroffenheitspassiv (auch bei intransitiven Verben)',
      comparisonDe: 'Anders als im Deutschen, wo nur transitive Verben ein persönliches Passiv bilden („Das Buch wird gelesen“), kann das Japanische mit intransitiven Verben Unannehmlichkeiten ausdrücken („雨に降られた“ = „wurde vom Regen erwischt“).',
    },
    englishBridgeEn: {
      pattern: 'Direct passive, adversity (indirect) passive, and inanimate passive (〜によって)',
      comparisonEn: 'Japanese even passivizes intransitive verbs like 降る ("rain") to show that the speaker was adversely affected.',
    },
    examplesDe: {
      0: 'Weil ich keinen Regenschirm dabeihatte, bin ich in den Regen geraten.',
      1: 'Dieser Roman wird auf der ganzen Welt gelesen.',
    },
  },
  'gram-b11-u05': {
    titleDe: 'Kausativ: Veranlassung und Erlaubnis (使役形)',
    formationRuleDe: 'Godan: a-Stamm + せる | Ichidan: させる | する→させる | 来る→こさせる',
    coreExplanationDe: 'Die Kausativform (〜させる) drückt je nach Kontext sowohl Zwang/Anweisung („jemanden etwas tun lassen / dazu bringen“) als auch Erlaubnis („jemanden gewähren lassen“) aus. 〜させてください bittet höflich um Erlaubnis.',
    keyTipDe: 'Bei intransitiven Verben kann die veranlasste Person mit を oder に stehen; bei transitiven Verben steht bereits ein Objekt mit を, daher erhält die Person zwingend に.',
    registerNoteDe: 'Zentral im Alltag und Berufsleben; im Geschäftsjapanisch höflich gesteigert zu 〜させていただきます.',
    germanBridgeDe: {
      pattern: 'Kausativ = „lassen“ (Zwang ODER Erlaubnis, genau wie im Deutschen!)',
      comparisonDe: 'Ähnlich doppeldeutig wie das deutsche Verb „lassen“ („Ich ließ ihn warten“ vs. „Lass mich kurz nachdenken“ = 少し考えさせてください) — die Situation klärt Zwang oder Erlaubnis.',
    },
    englishBridgeEn: {
      pattern: 'Causative 〜させる ("make" or "let") & 〜させてください ("please let me...")',
      comparisonEn: 'Mark the causee with に whenever the base verb already takes a direct object with を.',
    },
    examplesDe: {
      0: 'Bitte lassen Sie mich kurz darüber nachdenken.',
      1: 'Als Kind musste ich jeden Tag Klavier üben.',
    },
  },
  'gram-b11-u06': {
    titleDe: 'Kausativ-Passiv und unfreiwillige Erfahrung (使役受身)',
    formationRuleDe: 'Ichidan: させられる | Godan: a-Stamm + せられる / kurz される | する→させられる',
    coreExplanationDe: 'Das Kausativ-Passiv (〜させられる) schildert Handlungen, zu denen man durch andere oder äußere Umstände gedrängt wurde („wurde gezwungen / musste …“), ebenso wie tief empfundene innere Anstöße („brachte mich zum Nachdenken“).',
    keyTipDe: 'Bei Godan-Verben (außer auf す) ist die verkürzte Form される üblich: 待たせられる → 待たされる, 書かせられる → 書かされる. Verben auf す bleiben unverkürzt (話させられる).',
    registerNoteDe: 'Gebräuchlich in Erzählungen, Alltag und Reflexionen.',
    germanBridgeDe: {
      pattern: 'Kausativ + Passiv in einer einzigen Verbform („wurde gezwungen zu … / musste …“)',
      comparisonDe: 'Achten Sie auf den feinen Lautunterschied zwischen einfachem Passiv (待たれる „wird erwartet“) und verkürztem Kausativ-Passiv (待たされる „muss warten / wird warten gelassen“).',
    },
    englishBridgeEn: {
      pattern: 'Causative-passive 〜させられる / Godan short 〜される ("was made to...")',
      comparisonEn: 'Non-す Godan verbs commonly shorten 〜せられる to 〜される (待たされる "was kept waiting").',
    },
    examplesDe: {
      0: 'Als Kind wurde ich gezwungen, Gemüse zu essen, das ich nicht mochte.',
      1: 'Am Empfang des Krankenhauses musste ich über eine Stunde warten.',
      2: 'Dem älteren Kollegen zuzuhören brachte mich dazu, meine eigene Lernmethode zu überdenken.',
    },
  },
  'gram-b11-u07': {
    titleDe: 'Gehobenes Geben/Nehmen und höfliche Erlaubnis (〜ていただく・〜させていただく)',
    formationRuleDe: 'Vていただく / Vてくださる / Vてさしあげる | Vさせてください / Vさせていただきます',
    coreExplanationDe: 'Verbindet Höflichkeitsverben des Gebens und Nehmens (いただく, くださる) mit Kausativ-Bitten (〜させてください, 〜させていただきます), um Vorgesetzten und Kunden respektvoll zu danken und um Einverständnis zu bitten.',
    keyTipDe: '〜させていただきます klingt dann besonders stimmig, wenn tatsächlich die Zustimmung des Gegenübers im Spiel ist und der Sprecher davon profitiert (z. B. Prüfung, Vorstellung, Urlaub).',
    registerNoteDe: 'Unverzichtbar in Präsentationen, Kundenkontakt und geschäftlichen Situationen.',
    germanBridgeDe: {
      pattern: '〜させていただきます („erlaube ich mir / darf ich …“) · 〜てくださる („hat freundlicherweise …“)',
      comparisonDe: 'Entspricht dem gehobenen deutschen Höflichkeitsstil („Gestatten Sie mir, die Einzelheiten zu prüfen“ = 詳細を確認させていただきます).',
    },
    englishBridgeEn: {
      pattern: 'Vていただく (humbly receive) / Vてくださる (respectfully give) / Vさせていただきます ("allow me to")',
      comparisonEn: 'Polite business Japanese routinely frames speaker actions as humbly permitted favors using 〜させていただきます.',
    },
    examplesDe: {
      0: 'Könnten Sie mir ein wenig Zeit zum Nachdenken geben?',
      1: 'Bitte gestatten Sie mir, die genauen Inhalte zu überprüfen.',
      2: 'Mein Professor hat freundlicherweise ein Empfehlungsschreiben für mich verfasst.',
    },
  },
  'gram-b11-u08': {
    titleDe: 'Unerwarteter Gegensatz: 〜のに vs. 〜ても',
    formationRuleDe: 'Grundform (Nomen/な-Adj. + な) + のに | Vて / Adj.くて + も',
    coreExplanationDe: '〜のに knüpft an eine bestehende Tatsache an und drückt Enttäuschung, Überraschung oder Vorwurf aus („obwohl doch …“). 〜ても dagegen bezeichnet eine offene oder hypothetische Einräumung („selbst wenn / egal wie …“).',
    keyTipDe: 'Nach 〜のに stehen niemals Aufforderungen, Einladungen oder Absichten — für hypothetische Bedingungen wählen Sie stets 〜ても.',
    registerNoteDe: 'Neutrales Japanisch für mündliche wie schriftliche Kontraste.',
    germanBridgeDe: {
      pattern: 'のに = faktisches „obwohl“ (mit Enttäuschung) vs. ても = hypothetisches „selbst wenn / auch wenn“',
      comparisonDe: 'Entspricht exakt der deutschen Gegenüberstellung: „Obwohl er es versprochen hatte, kam er nicht“ (のに) vs. „Selbst wenn ich viel zu tun habe, frühstücke ich“ (ても).',
    },
    englishBridgeEn: {
      pattern: 'のに (factual "even though" + surprise/regret) vs. ても (hypothetical "even if")',
      comparisonEn: 'Do not place commands or intentions after のに; switch to ても for hypothetical concessions.',
    },
    examplesDe: {
      0: 'Obwohl er es versprochen hatte, ist er nicht gekommen.',
      1: 'Egal wie beschäftigt ich bin, ich frühstücke immer.',
    },
  },
  'gram-b11-u09': {
    titleDe: 'Erwartung, Gewissheit und Möglichkeit (はずだ・はずがない・にちがいない・かもしれない)',
    formationRuleDe: 'Grundform + はずだ/はずがない | Grundform (ohne だ) + にちがいない / かもしれない',
    coreExplanationDe: 'Stuft den Grad der eigenen Sicherheit präzise ab: logisch begründete Erwartung (はずだ), logische Unmöglichkeit (はずがない), starke Überzeugung (にちがいない) und offene Möglichkeit (かもしれない).',
    keyTipDe: 'Vor はずだ stehen Nomen mit の und な-Adjektive mit な (休みのはずだ); vor にちがいない und かもしれない fällt だ weg (間違いにちがいない).',
    registerNoteDe: 'Kernbestand epistemischer Modalität in Gespräch und Text.',
    germanBridgeDe: {
      pattern: 'はずだ („müsste eigentlich“) · はずがない („kann unmöglich“) · にちがいない („ist zweifellos“) · かもしれない („vielleicht“)',
      comparisonDe: 'Trifft die feine Abstufung deutscher Modalverben und -adverbien erstaunlich präzise: „müsste gleich ankommen“ vs. „besteht sicher“.',
    },
    englishBridgeEn: {
      pattern: 'はずだ ("should logically") / はずがない ("cannot possibly") / にちがいない ("must surely") / かもしれない ("might")',
      comparisonEn: 'Link nouns with の before はずだ, but drop だ directly before にちがいない and かもしれない.',
    },
    examplesDe: {
      0: 'Da sie sagten, sie hätten gerade den Bahnhof verlassen, müssten sie ganz bald eintreffen.',
      1: 'Obwohl ich sicher war, die Tür abgeschlossen zu haben, stand sie offen.',
      2: 'Nach so intensivem Üben bestehen sie ganz sicher.',
    },
  },
  'gram-b11-u10': {
    titleDe: 'Ansatz zur Handlung (〜ようとする) und Hörensagen (〜そうだ・〜とのことだ)',
    formationRuleDe: 'Vよう + とする | [Grundform] + そうだ (Hörensagen) | [Grundform] + とのことだ',
    coreExplanationDe: 'Volitiv + とする beschreibt den Augenblick, in dem jemand etwas versucht oder gerade beginnen will. Informationen aus zweiter Hand meldet man alltäglich mit 〜そうだ und geschäftlich-formell mit 〜とのことだ.',
    keyTipDe: 'Verneintes 「〜ようとしない」 bedeutet nachdrücklich „macht keinerlei Anstalten, … zu …“.',
    registerNoteDe: '〜とのことだ ist die erste Wahl für Telefonnotizen, E-Mails und formelle Weiterleitungen.',
    germanBridgeDe: {
      pattern: 'Vようとする („im Begriff sein / versuchen“) · とのことだ („wie mitgeteilt wurde / es heißt“)',
      comparisonDe: 'Im Deutschen entspricht とのことだ dem geschäftlichen Konjunktiv I („Abteilungsleiter Sato lasse ausrichten, er komme um 15 Uhr zurück“).',
    },
    englishBridgeEn: {
      pattern: 'Vようとする ("about to / attempt to") & とのことだ (formal hearsay report)',
      comparisonEn: 'Use とのことだ in workplace messages to report third-party statements politely and accurately.',
    },
    examplesDe: {
      0: 'Gerade als ich das Haus verlassen wollte, klingelte das Telefon.',
      1: 'Laut Wetterbericht soll es morgen Nachmittag sonnig werden.',
      2: 'Wie ich erfahren habe, kehrt Abteilungsleiter Sato um 15 Uhr zurück.',
    },
  },
  'gram-b11-u11': {
    titleDe: 'Evidentialität: そうだ・ようだ・らしい・みたいだ',
    formationRuleDe: 'Stamm + そうだ (Eindruck) | Grundform + そうだ (Hörensagen) | Grundform + ようだ/らしい/みたいだ',
    coreExplanationDe: 'Ordnet Vermutungen strikt nach ihrer Informationsquelle: direkter Blick/Anzeichen (Stamm + そうだ), Hörensagen (Grundform + そうだ), eigene sinnliche Schlussfolgerung (ようだ / umgangssprachlich みたいだ) und externe Hinweise oder Typizität (らしい).',
    keyTipDe: 'Die い-Adjektive いい und ない fügen vor Stamm-そうだ ausnahmsweise さ ein: 「よさそうだ」, 「なさそうだ」.',
    registerNoteDe: 'みたいだ ist umgangssprachlich, ようだ formeller/schriftsprachlich, らしい stilneutral.',
    germanBridgeDe: {
      pattern: 'Stamm + そうだ („sieht aus nach“) · ようだ („scheint mir“) · らしい („soll angeblich / typisch“)',
      comparisonDe: 'Wo im Deutschen oft ein einziges „scheint / wohl“ genügt, zwingt das Japanische zur klaren Angabe der Beweisquelle.',
    },
    englishBridgeEn: {
      pattern: 'Stem + そうだ (visual sign) vs. Plain + そうだ (hearsay) vs. ようだ/みたいだ (inference) vs. らしい (report/typical)',
      comparisonEn: 'Insert さ for the two irregulars before appearance そうだ: よさそうだ ("looks good") and なさそうだ ("seems absent").',
    },
    examplesDe: {
      0: 'Der Himmel verdunkelt sich, es sieht aus, als würde es gleich regnen.',
      1: 'Dem Wetterbericht zufolge soll es morgen sonnig sein.',
    },
  },
  'gram-b11-u12': {
    titleDe: 'Normatives Sollen und Zweckunterscheidung (べきだ・ように・ために)',
    formationRuleDe: 'Vる + べきだ (する→すべき) | Vる/Vない + ように | Vる/Nの + ために',
    coreExplanationDe: 'べきだ drückt moralische oder sachliche Gebotenheit aus („sollte unbedingt“). Bei Finalsätzen trennt das Japanische streng zwischen willentlichem Handlungsziel (ために) und angestrebtem Zustand/Vermeidung (ように).',
    keyTipDe: 'Bei する sind 「するべきだ」 und 「すべきだ」 korrekt; im gehobenen Stil wirkt 「すべきだ」 besonders knapp und elegant.',
    registerNoteDe: 'べきだ klingt verbindlich und eignet sich eher für Grundsätze als für direkte persönliche Belehrungen.',
    germanBridgeDe: {
      pattern: 'べきだ („sollte / gehört sich“) · ために („um … zu“) · ように („damit …“)',
      comparisonDe: 'Nach verneinten Verben („damit ich nicht zu spät komme“ = 遅れないように) ist ように zwingend; ために wäre ungrammatisch.',
    },
    englishBridgeEn: {
      pattern: 'Vる + べきだ ("ought to") & ために (volitional goal) vs. ように (non-volitional/negative goal)',
      comparisonEn: 'Use ように with negative or potential goals (遅れないように) and べきだ for principled obligations.',
    },
    examplesDe: {
      0: 'Damit ich nicht zu spät komme, habe ich zwei Wecker gestellt.',
      1: 'Bis die Ergebnisse vorliegen, sollten wir nicht aufgeben.',
    },
  },

  // ==================== B1.2 ====================
  'gram-b12-u01': {
    titleDe: 'Transitive und intransitive Verbpaare (自動詞・他動詞)',
    formationRuleDe: 'ドアが開く (intransitiv: が) vs. ドアを開ける (transitiv: を)',
    coreExplanationDe: 'Das Japanische unterscheidet konsequent über eigene Verbpaare, ob ein Vorgang von selbst abläuft (intransitiv + が) oder absichtlich von jemandem bewirkt wird (transitiv + を).',
    keyTipDe: 'Häufige Muster helfen beim Lernen: -aru ist meist intransitiv (決まる・閉まる), -eru oft transitiv (決める・閉める), -su fast immer transitiv (出す・消す・直す).',
    registerNoteDe: 'Durchgängig zentral; das Japanische bevorzugt oft intransitive Beschreibungen, wenn der Handelnde unwichtig ist.',
    germanBridgeDe: {
      pattern: 'Intransitiv („sich schließen“ = 閉まる) vs. Transitiv („schließen“ = 閉める)',
      comparisonDe: 'Anders als im Deutschen, wo oft das Reflexivpronomen „sich“ ausreicht („das Fenster schließt sich“ vs. „ich schließe das Fenster“), besitzt das Japanische dafür getrennte Verbstämme.',
    },
    englishBridgeEn: {
      pattern: 'Intransitive (spontaneous event + が) vs. Transitive (intentional action + を)',
      comparisonEn: 'English reuses one verb ("close/open/break") for both, whereas Japanese pairs separate intransitive and transitive verbs.',
    },
    examplesDe: {
      0: 'Das Fenster hat sich durch den Wind geschlossen.',
      1: 'Weil es kalt war, habe ich das Fenster geschlossen.',
    },
  },
  'gram-b12-u02': {
    titleDe: 'Vorbereiteter Zustand und zeitliche Entwicklung (〜てある・〜てくる・〜ていく)',
    formationRuleDe: 'Transitives Vて + ある | Vて + くる (bis heute) | Vて + いく (künftig weiter)',
    coreExplanationDe: 'Transitives Verb + てある zeigt einen gezielt vorbereiteten Zustand an; 〜てくる verfolgt eine Entwicklung bis in die Gegenwart, 〜ていく deren Fortsetzung in die Zukunft.',
    keyTipDe: 'Bei 「机の上に資料が並べてあります」 steht das vorbereitete Objekt gewöhnlich mit が statt を, um das fertige Ergebnis zu betonen.',
    registerNoteDe: 'Alltags- und Geschäftssprache, Ankündigungen und Vortragsabschlüsse.',
    germanBridgeDe: {
      pattern: 'Vてある („ist bereits vorbereitet worden“) · Vていく („werde auch künftig weiter …“)',
      comparisonDe: 'てある entspricht dem deutschen Zustandspassiv mit bewusster Vorarbeit („Die Unterlagen liegen bereits ordentlich bereit“).',
    },
    englishBridgeEn: {
      pattern: 'Transitive Vてある (prepared result) / Vてくる (emerging up to now) / Vていく (continuing ahead)',
      comparisonEn: 'Transitive Vてある marks an intentional prior action whose visible result remains.',
    },
    examplesDe: {
      0: 'Die Unterlagen sind ordentlich auf dem Schreibtisch ausgelegt.',
      1: 'Ich werde mein Japanischlernen auch künftig weiter fortsetzen.',
    },
  },
  'gram-b12-u03': {
    titleDe: 'Angefangen (〜かける), vollendet (〜終わる・〜切る) und Verbaspekt-Komposita',
    formationRuleDe: 'Vます-Stamm + かける / 終わる / 切る / 出す / 続ける',
    coreExplanationDe: 'Zusammengesetzte Verben am ます-Stamm steuern die genaue Handlungsphase: かける („anfangen / halb fertig / beinahe“), 出す („plötzlich beginnen“), 終わる („beenden“) und 切る („restlos bis zum Ende durchführen“).',
    keyTipDe: 'Als Attribut vor einem Nomen ist 「Vます-Stamm + かけの N」 überaus idiomatisch, z. B. 「読みかけの小説」 („ein halb gelesener Roman“).',
    registerNoteDe: 'Lebendiger Standard im gesprochenen wie geschriebenen Japanisch.',
    germanBridgeDe: {
      pattern: '読みかけ („halb gelesen“) · 書き切る („komplett zu Ende schreiben“) · 言い掛ける („ansetzen zu sagen“)',
      comparisonDe: 'Was im Deutschen über Vorsilben oder Adverbien („anlesen“, „zu Ende schreiben“, „plötzlich loslachen“) ausgedrückt wird, leisten im Japanischen nachgestellte Verbkomposita.',
    },
    englishBridgeEn: {
      pattern: 'V-stem + かける (half-done / about to), 終わる (finish), 切る (completely through)',
      comparisonEn: '切る adds stronger completeness or exhaustion than neutral 終わる.',
    },
    examplesDe: {
      0: 'Ein halb gelesener Roman liegt auf dem Schreibtisch.',
      1: 'Er setzte an, etwas zu sagen, und verstummte dann plötzlich.',
      2: 'Ich habe den langen Bericht endlich vollständig zu Ende geschrieben.',
    },
  },
  'gram-b12-u04': {
    titleDe: 'Grundlagen von Sonkeigo und Kenjōgo (尊敬語・謙譲語)',
    formationRuleDe: 'お + Vます-Stamm + になる (Sonkeigo) | お + Vます-Stamm + する (Kenjōgo)',
    coreExplanationDe: 'Führt die beiden produktiven Grundmuster des Keigo ein: お〜になる erhöht die Handlung einer respektierten Person, お〜する nimmt die eigene Handlung ihr gegenüber bescheiden zurück.',
    keyTipDe: 'Sinojapanische zweisilbige する-Nomen erhalten statt お das Präfix ご: ご案内する, ご確認になる.',
    registerNoteDe: 'Berufsalltag, Kundenservice und formelle Begegnungen.',
    germanBridgeDe: {
      pattern: 'お〜になる (Handlung des Gegenübers erhöhen) vs. お〜する (eigene Handlung zurücknehmen)',
      comparisonDe: 'Prüfen Sie vor jeder Keigo-Form zuerst: Wer ist Subjekt? Nur fremde Handlungen erhalten お〜になる, nur eigene Handlungen お〜する.',
    },
    englishBridgeEn: {
      pattern: 'お + V-stem + になる (respectful) vs. お + V-stem + する (humble)',
      comparisonEn: 'Use ご instead of お before Sino-Japanese compound nouns (ご案内する, ご確認になる).',
    },
    examplesDe: {
      0: 'Der Abteilungsleiter ist bereits nach Hause gegangen.',
      1: 'Darf ich Ihnen das schwere Gepäck abnehmen?',
    },
  },
  'gram-b12-u05': {
    titleDe: 'Quellenangabe und Informationsvermittlung (〜によると・〜によれば・〜ということだ)',
    formationRuleDe: '[Quelle] によると / によれば 〜 そうだ・とのことだ・ということだ',
    coreExplanationDe: 'によると und によれば nennen die Quelle („laut / zufolge“), während das Satzende mit そうだ, とのことだ oder ということだ die Aussage als übermittelte Information kennzeichnet.',
    keyTipDe: 'Ein Satz, der mit によると beginnt, verlangt am Ende zwingend einen Hörensagen-Marker (そうだ, らしい, とのことだ, ということだ).',
    registerNoteDe: 'Standard für Medienzusammenfassungen, Berichte und sachliche Weitergabe.',
    germanBridgeDe: {
      pattern: '[Quelle] によると 〜 そうだ („laut [Quelle] soll …“)',
      comparisonDe: 'Die japanische Klammer aus によると am Anfang und そうだ/ということだ am Ende entspricht der deutschen Kombination aus „laut …“ und Konjunktiv I bzw. „soll …“.',
    },
    englishBridgeEn: {
      pattern: '[Source] によると / によれば ... そうだ / ということだ ("According to...")',
      comparisonEn: 'Always close a によると/によれば sentence with a reportative ending rather than a plain factual assertion.',
    },
    examplesDe: {
      0: 'Laut der Umfrage scheint die Lesezeit bei jüngeren Generationen allmählich zuzunehmen.',
      1: 'Der Mitteilung zufolge wird die Ausstellung bis zum zehnten nächsten Monats verlängert.',
      2: 'Es hieß, die Besprechung werde ausschließlich online stattfinden.',
    },
  },
  'gram-b12-u06': {
    titleDe: 'Logische Folgerung und Teilverneinung (わけだ・わけではない・わけにはいかない)',
    formationRuleDe: 'Grundform (+ な) + わけだ / わけではない / わけにはいかない',
    coreExplanationDe: 'わけだ zieht eine folgerichtige Konsequenz („deshalb also / kein Wunder“), わけではない schränkt eine pauschale Deutung ein („es ist nicht so, dass …“) und わけにはいかない markiert moralische oder situative Unmöglichkeit („kann unmöglich …“).',
    keyTipDe: 'Alle drei nutzen わけ („Grund/Logik“), aber die Stellung der Negation verändert die Bedeutung grundlegend.',
    registerNoteDe: 'Zentrale logische Satzenden für Gespräche, Debatten und Sachtexte.',
    germanBridgeDe: {
      pattern: 'わけだ („kein Wunder / also“) · わけではない („nicht etwa, dass“) · わけにはいかない („kann unmöglich“)',
      comparisonDe: 'Lernen Sie alle drei als geschlossene Familie — insbesondere わけではない („nicht pauschal“) gegen わけにはいかない („sozial/moralisch unmöglich“).',
    },
    englishBridgeEn: {
      pattern: 'わけだ ("no wonder") / わけではない ("it’s not that...") / わけにはいかない ("cannot possibly...")',
      comparisonEn: 'Track where negation sits: わけではない softens a generalization, while わけにはいかない rules out an action out of duty.',
    },
    examplesDe: {
      0: 'Es ist nicht so, dass ich Japanisch nicht mag, aber Kanji sind schwierig.',
      1: 'Da ich es versprochen habe, kann ich unmöglich auf halbem Weg aufgeben.',
    },
  },
  'gram-b12-u07': {
    titleDe: 'System der Nominalisierung (こと vs. の)',
    formationRuleDe: '[Teilsatz in Grundform] こと / の + は・が・を・に',
    coreExplanationDe: 'Nominalisiert ganze Verbalsätze mit こと oder の: Vor Wahrnehmungs- und Situationsverben (見る・聞く・待つ・手伝う) steht の; in Definitionen (〜ことだ) sowie vor Sprach- und Entscheidungsverben steht こと.',
    keyTipDe: 'Steht der nominalisierte Satz direkt vor です (z. B. 「趣味は写真を撮ることです」), ist こと die Standardform.',
    registerNoteDe: 'Unentbehrliche Struktur für komplexe Sätze ab B1.',
    germanBridgeDe: {
      pattern: 'Teilsatz + の (unmittelbare Wahrnehmung) vs. Teilsatz + こと (Konzept/Definition/Mitteilung)',
      comparisonDe: 'Wo das Deutsche „zu + Infinitiv“ oder substantivierte Verben nutzt („jeden Morgen 30 Minuten zu gehen“), wählt das Japanische nach dem nachfolgenden Prädikat zwischen の und こと.',
    },
    englishBridgeEn: {
      pattern: 'Clause + の (perception/immediacy) vs. Clause + こと (abstract definition/speech/decisions)',
      comparisonEn: 'Choose の before 見る, 聞く, 待つ, and 手伝う; choose こと before です definitions and verbs like 決める or 伝える.',
    },
    examplesDe: {
      0: 'Jeden Morgen dreißig Minuten zu Fuß zu gehen ist das Geheimnis guter Gesundheit.',
      1: 'Ich kann die Kinder lebhaft im Garten spielen sehen.',
      2: 'Mir fiel auf, dass ich ein wichtiges Dokument zu Hause vergessen hatte.',
    },
  },
  'gram-b12-u08': {
    titleDe: 'Wertende und neutrale Kausalität (おかげで・せいで・ために)',
    formationRuleDe: 'Grundform / Nの + おかげで (positiv) | せいで (negativ) | ために (neutral)',
    coreExplanationDe: 'おかげで dankt einer Ursache für ein gutes Ergebnis („dank“), せいで macht eine Ursache für ein unerwünschtes Ergebnis verantwortlich („wegen / schuld daran“), und ために nennt neutral-formell den Grund („infolge / aufgrund“).',
    keyTipDe: 'Verwenden Sie せいで (außer ironisch) niemals für ein erfreuliches Ergebnis und おかげで nicht für ein Missgeschick.',
    registerNoteDe: 'おかげで und せいで sind alltagstauglich und formell; kausales ために wirkt sachlich-gehoben.',
    germanBridgeDe: {
      pattern: 'おかげで („dank“) · せいで („schuld / wegen [negativ]“) · ために („aufgrund [neutral]“)',
      comparisonDe: 'Entspricht dem feinen deutschen Bewertungsunterschied zwischen positivem „dank des täglichen Wiederholens“ (おかげで) und negativem „wegen Schlafmangels“ (せいで).',
    },
    englishBridgeEn: {
      pattern: 'おかげで ("thanks to") vs. せいで ("because of [blame]") vs. ために ("due to [neutral]")',
      comparisonEn: 'Match the connective’s polarity strictly to whether the outcome is favorable, unfavorable, or neutral.',
    },
    examplesDe: {
      0: 'Dank täglichen Wiederholens habe ich die Prüfung bestanden.',
      1: 'Wegen Schlafmangels konnte ich mich während der Besprechung nicht konzentrieren.',
    },
  },
  'gram-b12-u09': {
    titleDe: 'Einschränkung, Maß und Kernfunktionen von 〜ものだ',
    formationRuleDe: 'Nばかり / Vてばかり | Nしか〜ない vs. だけ | 〜ほど〜ない | 〜ものだ',
    coreExplanationDe: 'ばかり kritisiert Einseitigkeit („immer nur“), しか〜ない betont Mangel („nur / nichts als“), und 〜ものだ drückt allgemeine Lebensweisheiten („so ist das eben“), nostalgische Erinnerungen („pflegte damals …“) oder Staunen aus.',
    keyTipDe: 'だけ begrenzt sachlich-neutral, während しか + Verneinung spürbar betont, dass etwas zu wenig ist.',
    registerNoteDe: 'Sehr gebräuchlich in Gesprächen, Essays und persönlichen Reflexionen.',
    germanBridgeDe: {
      pattern: 'しか〜ない („nur / bloß [zu wenig]“) · Vたものだ („früher pflegte ich …“) · ものだ („liegt in der Natur der Sache“)',
      comparisonDe: 'Achten Sie darauf, dass しか zwingend ein verneintes Verb am Satzende fordert — im Deutschen übersetzt man die ganze Klammer einfach mit „nur / lediglich“.',
    },
    englishBridgeEn: {
      pattern: 'しか〜ない ("only / nothing but") & ものだ (general truth / nostalgic "used to")',
      comparisonEn: 'Always pair しか with a negative verb; use Vたものだ for fond memories of past habits.',
    },
    examplesDe: {
      0: 'In meinem Portemonnaie waren nur eintausend Yen.',
      1: 'Als Kind verbrachte ich die Sommerferien immer bei meiner Großmutter.',
      2: 'Durch wiederholte Rückschläge wachsen Menschen ganz natürlich Schritt für Schritt.',
    },
  },
  'gram-b12-u10': {
    titleDe: 'Feste Regeln und allmählicher Fortschritt (ことになっている・ようになる)',
    formationRuleDe: 'Vる/Vない + ことになっている | Vる/Vない + ようになる',
    coreExplanationDe: '〜ことになっている beschreibt Regeln, Vereinbarungen oder äußere Vorgaben („es ist festgelegt / man soll“), während 〜ようになってきた die schrittweise Entwicklung neuer Fähigkeiten zeigt.',
    keyTipDe: 'Gegenüberstellung: Selbst gewählte Routine = 「ことにしている」; von außen vorgegebene Regel = 「ことになっている」.',
    registerNoteDe: 'Standard für Hausordnungen, Firmenregeln und Lernfortschrittsberichte.',
    germanBridgeDe: {
      pattern: 'ことにしている (eigener Vorsatz) vs. ことになっている (geltende Regel / Abmachung)',
      comparisonDe: 'Im Deutschen entspricht ことになっている Formulierungen wie „Es ist vorgesehen, dass … / Der Müll ist an den festgelegten Tagen rauszustellen“.',
    },
    englishBridgeEn: {
      pattern: 'ことになっている ("is supposed to / scheduled") vs. ことにしている (personal habit)',
      comparisonEn: 'Use ことになっている for external rules and social conventions rather than personal resolutions.',
    },
    examplesDe: {
      0: 'Der Müll ist an den festgelegten Wochentagen rauszustellen.',
      1: 'Nach und nach kann ich die Nachrichten immer besser verstehen.',
    },
  },
  'gram-b12-u11': {
    titleDe: 'Überzeugen, höflicher Einwand und Relativierung (〜のではないか・〜といっても)',
    formationRuleDe: 'Grundform (Nomen/な-Adj. + な) + のではないか | [Aussage] といっても',
    coreExplanationDe: '〜のではないか bringt eigene Vorschläge diplomatisch vor („wäre es nicht besser, …?“), und 〜といっても schränkt eine Aussage ein, um überzogene Erwartungen zurechtzurücken („zwar sagt man …, aber tatsächlich nur …“).',
    keyTipDe: 'In Diskussionen überzeugt der Zweischritt 「確かに〜が、しかし〜」 („Zwar stimmt …, aber …“), weil er den Gesprächspartner zuerst würdigt.',
    registerNoteDe: 'Besprechungen, Debatten und sachliche Stellungnahmen.',
    germanBridgeDe: {
      pattern: 'のではないか („wäre es nicht sinnvoll …?“) · といっても („auch wenn es heißt …“)',
      comparisonDe: 'Entspricht der deutschen diplomatischen Diskussionskultur mit Konjunktiv-Fragen und relativierendem „zwar …, doch …“.',
    },
    englishBridgeEn: {
      pattern: 'のではないか ("wouldn’t it be...?") & といっても ("even though I say...")',
      comparisonEn: 'Use のではないか to propose opinions softly without sounding dogmatic.',
    },
    examplesDe: {
      0: 'Wäre es nicht besser, die Daten noch einmal zu überprüfen?',
      1: 'Auch wenn ich sage, dass ich kochen kann, sind es nur einfache Alltagsgerichte.',
      2: 'Effizienz ist gewiss wichtig, aber wenn die Qualität sinkt, verfehlt es den Zweck.',
    },
  },
  'gram-b12-u12': {
    titleDe: 'Eigenständige Meinungsbildung und Diskursmarker (〜に対して・〜にとって・〜について)',
    formationRuleDe: 'N + にとって (Standpunkt) | に対して (Ziel/Kontrast) | について (Thema)',
    coreExplanationDe: 'にとって benennt den Bewertungsstandpunkt („für … aus Sicht von …“), に対して richtet sich auf ein Gegenüber oder kontrastiert zwei Seiten („gegenüber / wohingegen“), und について steckt das Gesprächsthema ab („über / bezüglich“).',
    keyTipDe: 'にとって markiert stets eine Perspektive, aus der etwas beurteilt wird (wichtig, schwer, wertvoll) — nicht einfach den Empfänger einer Handlung.',
    registerNoteDe: 'Zentrale Diskursmarker in Aufsätzen, Vorträgen und Diskussionen.',
    germanBridgeDe: {
      pattern: 'にとって („für [aus Sicht von]“) · に対して („gegenüber / während hingegen“) · について („über [Thema]“)',
      comparisonDe: 'Trennt drei Funktionen sauber, die im Deutschen oft mit ähnlichen Präpositionen („für / über / gegenüber“) ausgedrückt werden.',
    },
    englishBridgeEn: {
      pattern: 'にとって ("for [from X’s standpoint]") / に対して ("toward / whereas") / について ("about")',
      comparisonEn: 'Pair にとって with evaluative predicates (important, difficult, essential) rather than concrete actions.',
    },
    examplesDe: {
      0: 'Für internationale Studierende ist die Wohnungssuche die erste große Herausforderung.',
      1: 'Während mein älterer Bruder vorsichtig ist, ist mein jüngerer Bruder entschlossen.',
      2: 'Die Anwohner berieten gemeinsam über lokale Katastrophenschutzmaßnahmen.',
    },
  },

  // ==================== B2.1 ====================
  'gram-b21-u01': {
    titleDe: 'Formelle Diskursrahmen (に関して・をめぐって・において)',
    formationRuleDe: 'N + に関して / をめぐって / において (vor Nomen: に関する / をめぐる / における)',
    coreExplanationDe: 'Tragende Funktionsausdrücke in Presse, Berichten und Wissenschaft: に関して verweist auf ein Themenfeld („bezüglich“), をめぐって auf einen Streit- oder Brennpunkt („rund um“), において auf den zeitlichen, örtlichen oder institutionellen Rahmen („im Rahmen von / in“).',
    keyTipDe: 'Vor einem Nomen ändern sich alle drei Endungen regelmäßig: に関して → に関する, をめぐって → をめぐる, において → における.',
    registerNoteDe: 'Formelle Schriftsprache, Nachrichten, offizielle Stellungnahmen.',
    germanBridgeDe: {
      pattern: 'に関して („bezüglich“) · をめぐって („rund um [Debatte]“) · において („in / im Bereich“)',
      comparisonDe: 'Beachten Sie die eigenen Attributformen vor Nomen (に関する・をめぐる・における), die ohne zusätzliches の direkt vor dem Nomen stehen.',
    },
    englishBridgeEn: {
      pattern: 'に関して ("regarding") / をめぐって ("surrounding") / において ("in/at [formal]")',
      comparisonEn: 'Switch to に関する, をめぐる, and における when modifying a noun directly.',
    },
    examplesDe: {
      0: 'Rund um die neue Umweltpolitik dauert eine intensive Debatte an.',
      1: 'In der modernen Gesellschaft ist Informationskompetenz unverzichtbar.',
    },
  },
  'gram-b21-u02': {
    titleDe: 'Vorsichtige Bejahung (〜ないことはない) und moralische Pflicht (〜ないわけにはいかない)',
    formationRuleDe: 'Vない/Adj.くない + ことはない | Vない + わけにはいかない | Vざるを得ない',
    coreExplanationDe: 'Die doppelte Verneinung 〜ないことはない räumt eine Möglichkeit vorsichtig ein („es ist nicht unmöglich, dass …“), während 〜ないわけにはいかない ausdrückt, dass Pflicht oder Anstand zum Handeln zwingen („man kann nicht umhin, zu …“).',
    keyTipDe: 'Verwechseln Sie niemals 「できることはない」 („es gibt nichts, was man tun kann“) mit 「できないことはない」 („es ist nicht unmöglich“).',
    registerNoteDe: 'Diplomatie, Geschäftsverhandlungen und abwägende Kommentare.',
    germanBridgeDe: {
      pattern: 'ないことはない („durchaus nicht ausgeschlossen“) · ないわけにはいかない („muss wohl oder übel“)',
      comparisonDe: 'Ähnlich der deutschen Litotes („nicht unmöglich“, „kann ich schwerlich ablehnen“), um Zurückhaltung und Höflichkeit zu wahren.',
    },
    englishBridgeEn: {
      pattern: 'ないことはない ("not impossible / not that... not") & ないわけにはいかない ("cannot avoid doing")',
      comparisonEn: 'Watch the double negative carefully: できないことはない concedes cautious possibility.',
    },
    examplesDe: {
      0: 'Es wird etwas Zeit brauchen, aber es ist nicht unmöglich, noch diese Woche fertig zu werden.',
      1: 'Da mich ein langjähriger Mentor gebeten hat, kann ich schlecht ablehnen.',
      2: 'Solange es nicht übermäßig scharf ist, kann ich scharfes Essen durchaus essen.',
    },
  },
  'gram-b21-u03': {
    titleDe: 'Starke Konzession und innerer Zwiespalt (にもかかわらず・ものの・つつも)',
    formationRuleDe: 'Grundform/N + にもかかわらず | Grundform + ものの | Vます-Stamm + つつも',
    coreExplanationDe: 'にもかかわらず setzt einen nachdrücklichen formellen Kontrast („trotz / ungeachtet“), ものの erkennt eine Tatsache an und wendet ein („zwar …, aber“), und つつも beleuchtet einen inneren Widerspruch derselben Person („obwohl man genau weiß …“).',
    keyTipDe: 'つつも passt besonders zu Selbstwidersprüchen („obwohl ich weiß, dass es ungesund ist, greife ich doch wieder zu Süßigkeiten“).',
    registerNoteDe: 'Schriftsprache, formelle Vorträge und reflektierte Essays.',
    germanBridgeDe: {
      pattern: 'にもかかわらず („trotz“) · ものの („zwar …, jedoch“) · つつも („wider besseres Wissen“)',
      comparisonDe: 'Präzise Abstufung von objektiver Tatsache (にもかかわらず) bis zur psychologischen Spannung im eigenen Handeln (つつも).',
    },
    englishBridgeEn: {
      pattern: 'にもかかわらず ("despite") / ものの ("although") / つつも ("even while knowing")',
      comparisonEn: 'つつも highlights an internal tension held by the same subject.',
    },
    examplesDe: {
      0: 'Trotz des heftigen Regens versammelten sich viele Menschen.',
      1: 'Obwohl ich weiß, dass es schlecht für die Gesundheit ist, esse ich doch immer wieder Süßigkeiten.',
    },
  },
  'gram-b21-u04': {
    titleDe: 'Gehobene Bedingungen und Geltungsgrenzen (〜ない限り・〜さえ〜ば・〜としたら)',
    formationRuleDe: 'Vない/Nでない + 限り | Nさえ + Vば | [Grundform] + としたら・とすれば',
    coreExplanationDe: '〜ない限り nennt eine strikte Ausschlussbedingung („sofern nicht“), 〜さえ〜ば hebt die eine ausreichende Mindestbedingung hervor („wenn nur …“), und 〜としたら entwirft ein hypothetisches Gedankenspiel („angenommen, dass …“).',
    keyTipDe: 'Nach bejahten Sätzen bedeutet 限り „solange …“ (体が丈夫な限り), nach verneinten Sätzen „sofern nicht …“ (連絡がない限り).',
    registerNoteDe: 'Formelle Gespräche, Bekanntmachungen, Politik- und Fachanalysen.',
    germanBridgeDe: {
      pattern: 'ない限り („sofern nicht“) · さえ〜ば („wenn nur / allein schon wenn“) · としたら („angenommen, dass“)',
      comparisonDe: 'Entspricht punktgenau den gehobenen deutschen Konditionalkonjunktionen „sofern nicht“, „sobald man nur …“ und „gesetzt den Fall, dass …“.',
    },
    englishBridgeEn: {
      pattern: 'ない限り ("unless") / さえ〜ば ("if only") / としたら ("supposing that")',
      comparisonEn: 'Check clause polarity before 限り: affirmative = "as long as", negative = "unless".',
    },
    examplesDe: {
      0: 'Sofern keine besondere Änderung eintritt, beginnen wir planmäßig um 10 Uhr.',
      1: 'Solange man das Kernprinzip erfasst, sind die Anwendungsaufgaben nicht schwer.',
      2: 'Angenommen, das neue System wird nächstes Frühjahr eingeführt, ist eine frühzeitige Information unerlässlich.',
    },
  },
  'gram-b21-u05': {
    titleDe: 'Proportionale Entwicklung und Grundlage (につれて・にしたがって・をもとに)',
    formationRuleDe: 'Vる/N + につれて・にしたがって | N + をもとに(して)',
    coreExplanationDe: 'につれて und にしたがって schildern zwei parallel fortschreitende Entwicklungen („je mehr / im Zuge von“), während をもとに die sachliche Basis eines Plans oder Werks nennt („auf Grundlage von / basierend auf“).',
    keyTipDe: 'Bei につれて und にしたがって müssen beide Satzteile einen allmählichen Wandel beschreiben; sie passen nicht zu einmaligen Aufforderungen.',
    registerNoteDe: 'Sachtexte, Nachrichten und geschäftliche Präsentationen.',
    germanBridgeDe: {
      pattern: 'につれて・にしたがって („mit fortschreitendem … / je mehr …“) · をもとに („auf Basis von“)',
      comparisonDe: 'Entspricht dem deutschen „Im Laufe der Jahreszeit wird die Luft kühler“ bzw. „Auf Grundlage der Umfrage entwickelten wir einen Plan“.',
    },
    englishBridgeEn: {
      pattern: 'につれて / にしたがって ("as X progresses, Y changes") & をもとに ("based on")',
      comparisonEn: 'Both clauses of につれて/にしたがって should express gradual, correlated change.',
    },
    examplesDe: {
      0: 'Mit dem Fortschreiten der Jahreszeit ist die Luft morgens und abends kühl geworden.',
      1: 'Auf Grundlage der Umfrage haben wir einen neuen Plan entworfen.',
    },
  },
  'gram-b21-u06': {
    titleDe: 'Beleg, Übermaß und langer Abschluss (〜ことから・〜あまり・〜末に)',
    formationRuleDe: '[Grundform] + ことから | Nの/Vる + あまり | Nの/Vた + 末に',
    coreExplanationDe: 'ことから führt das objektive Indiz für einen Schluss oder Namen an („aus der Tatsache, dass …“), あまり schildert eine unwillkürliche Folge übermäßiger Gefühle („vor lauter …“), und 末に bezeichnet das Ergebnis eines langen Ringens („nach langem … schließlich“).',
    keyTipDe: 'Auf あまり folgt stets eine spontane, schwer steuerbare Reaktion (Tränen, Schlaflosigkeit, Fehler), kein nüchterner Plan.',
    registerNoteDe: 'Formelle Erläuterungen, Reportagen und analytische Texte.',
    germanBridgeDe: {
      pattern: 'ことから („daraus, dass“) · あまり („vor lauter“) · 末に („am Ende eines langen …“)',
      comparisonDe: 'あまり trifft idiomatisch genau das deutsche „vor lauter Freude / vor lauter Aufregung“.',
    },
    englishBridgeEn: {
      pattern: 'ことから ("from the fact that") / あまり ("so overwhelmed by") / 末に ("after long...")',
      comparisonEn: 'Follow あまり with an involuntary reaction caused by excess emotion or effort.',
    },
    examplesDe: {
      0: 'Aus der Tatsache, dass das Fenster offen stand, lässt sich schließen, dass jemand es eilig hatte.',
      1: 'Vor lauter Freude über das Bestehen brachen mir an Ort und Stelle die Tränen aus.',
      2: 'Nach dreimonatigen Beratungen wurde die neue Satzung endgültig verabschiedet.',
    },
  },
  'gram-b21-u07': {
    titleDe: 'Erstreckung, Vermittlung und ironische Zuspitzung (〜にわたって・〜を通じて・〜に限って)',
    formationRuleDe: 'N + にわたって/にわたる | N + を通じて・を通して | N + に限って',
    coreExplanationDe: 'にわたって umspannt eine große zeitliche oder räumliche Ausdehnung („über … hinweg“), を通じて bezeichnet Mittel oder die gesamte Dauer („durch / hindurch“), und に限って hebt einen ironischen oder ausnahmsweisen Fall heraus („ausgerechnet an …“).',
    keyTipDe: 'Halten Sie に限らず („nicht beschränkt auf“ = Ausweitung) und に限って („ausgerechnet bei“ = Ausnahme/Ironie) streng auseinander.',
    registerNoteDe: 'Presse, Wissenschaft und pointierte gehobene Alltagssprache.',
    germanBridgeDe: {
      pattern: 'にわたって („über … hinweg“) · を通じて („durch / über“) · に限って („ausgerechnet“)',
      comparisonDe: 'に限って fängt exakt die deutsche Nuance von „ausgerechnet an einem Morgen, an dem man es eilig hat …“ ein.',
    },
    englishBridgeEn: {
      pattern: 'にわたって ("spanning over") / を通じて ("through/throughout") / に限って ("of all times/people")',
      comparisonEn: 'Contrast に限って (ironic exception) with に限らず (broad inclusion).',
    },
    examplesDe: {
      0: 'Diese Studie wurde über einen Zeitraum von fünf Jahren hinweg fortlaufend durchgeführt.',
      1: 'Durch ehrenamtliche Arbeit konnte ich ein tiefes Verständnis für lokale Probleme gewinnen.',
      2: 'Ausgerechnet an Morgen, an denen man es eilig hat, verspätet sich der Zug.',
    },
  },
  'gram-b21-u08': {
    titleDe: 'Unvermeidbarkeit, Risiko und diplomatische Absage (かねない・かねる・ざるを得ない)',
    formationRuleDe: 'Vます-Stamm + かねない (Gefahr) | かねる (Ablehnung) | Vない-Stamm + ざるを得ない (unvermeidlich)',
    coreExplanationDe: 'かねない warnt vor einer drohenden negativen Folge, かねる lehnt im formellen Kontext diplomatisch ab, und ざるを得ない (bei する: せざるを得ない) drückt aus, dass keine andere Wahl bleibt.',
    keyTipDe: 'Merke die Umkehrung: かねない (mit ない) bejaht eine Gefahr („könnte leicht …“), かねる (ohne ない) verneint höflich („kann leider nicht …“).',
    registerNoteDe: 'Geschäftskorrespondenz, Journalismus und Politikberichte.',
    germanBridgeDe: {
      pattern: 'かねない („könnte leicht führen zu“) · かねる („ist mir leider nicht möglich“) · ざるを得ない („kommt nicht umhin“)',
      comparisonDe: 'ざるを得ない entspricht stilistisch exakt dem gehobenen deutschen „sah sich gezwungen / kam nicht umhin, abzusagen“.',
    },
    englishBridgeEn: {
      pattern: 'かねない ("could well lead to") / かねる ("unable to politely") / ざるを得ない ("have no choice but to")',
      comparisonEn: 'Note the irregular form for する: せざるを得ない.',
    },
    examplesDe: {
      0: 'Eine kleine Unachtsamkeit könnte leicht zu einem schweren Unfall führen.',
      1: 'Aus Sicherheitsgründen blieb uns nichts anderes übrig, als die Veranstaltung abzusagen.',
    },
  },
  'gram-b21-u09': {
    titleDe: 'Indirekte Sprache, höfliche Ablehnung und Risikomilderung (〜かねる・〜というわけではない・〜おそれがある)',
    formationRuleDe: 'Vます-Stamm + かねる | [Grundform] + というわけではない | Vる/Nの + おそれがある',
    coreExplanationDe: 'Bündelt die wichtigsten Strategien japanischer Rücksichtnahme im Berufsleben: diplomatische Ablehnung (かねる), behutsame Klarstellung (というわけではない) und sachliche Risikowarnung (おそれがある).',
    keyTipDe: 'おそれがある ist der sachliche Standard in Behörden-, Wetter- und Sicherheitsmeldungen.',
    registerNoteDe: 'Geschäftskommunikation, offizielle Bekanntmachungen, Verhandlungen.',
    germanBridgeDe: {
      pattern: 'かねる („leider nicht in der Lage“) · というわけではない („heißt nicht etwa“) · おそれがある („es besteht die Gefahr“)',
      comparisonDe: 'Anstelle eines harten „Nein“ kombiniert die japanische Diplomatie Einschränkung und sachliche Begründung.',
    },
    englishBridgeEn: {
      pattern: 'かねる (polite refusal) / というわけではない (nuanced partial negation) / おそれがある ("there is a risk of")',
      comparisonEn: 'Combine these structures to communicate objections, refusals, and risk warnings professionally.',
    },
    examplesDe: {
      0: 'Da es sich um personenbezogene Daten handelt, kann ich leider keine Einzelheiten mitteilen.',
      1: 'Es ist nicht so, dass ich gegen den neuen Vorschlag bin, allerdings bereiten mir die Kosten Sorge.',
      2: 'Wegen starken Windes besteht die Gefahr, dass die Nachmittagsfähre ausfällt.',
    },
  },
  'gram-b21-u10': {
    titleDe: 'Ausweitung und rhetorische Steigerung (ばかりか・のみならず・に限らず)',
    formationRuleDe: 'Grundform/N + ばかりか〜も | N/Grundform + のみならず | N + に限らず',
    coreExplanationDe: 'ばかりか und das noch formellere のみならず erweitern eine Aussage über das Erwartete hinaus („nicht nur …, sondern auch“); に限らず hebt eine Beschränkung auf („nicht beschränkt auf“).',
    keyTipDe: 'Auf ばかりか und のみならず antwortet im zweiten Satzteil fast immer eine verstärkende Partikel wie 「〜も」 oder 「〜まで」.',
    registerNoteDe: 'のみならず ist gehoben schriftsprachlich; に限らず und ばかりか passen breit.',
    germanBridgeDe: {
      pattern: 'ばかりか・のみならず („nicht nur …, sondern sogar“) · に限らず („nicht nur bei …, sondern auch“)',
      comparisonDe: 'Die japanische Klammer entspricht unmittelbar dem deutschen „nicht nur im Inland, sondern auch im Ausland“.',
    },
    englishBridgeEn: {
      pattern: 'ばかりか / のみならず ("not only... but also") & に限らず ("not limited to")',
      comparisonEn: 'Pair ばかりか and のみならず with も or まで in the following clause for balanced emphasis.',
    },
    examplesDe: {
      0: 'Dieses Werk genießt nicht nur im Inland, sondern auch im Ausland hohes Ansehen.',
      1: 'Dieser Kurs ist nicht nur bei Studierenden, sondern auch bei Berufstätigen beliebt.',
    },
  },
  'gram-b21-u11': {
    titleDe: 'Komplexe vorangestellte Attribute (〜をめぐる・〜に伴う・〜に基づく・〜における)',
    formationRuleDe: 'N + をめぐる N | に伴う N | に基づく N | における N',
    coreExplanationDe: 'Systematisiert die wichtigsten formellen Attributausdrücke aus Presse und Wissenschaft, um lange, informationsdichte Nominalphrasen sicher nach Kernnomen und Modifikatoren zu gliedern.',
    keyTipDe: 'Suchen Sie bei langen Satzanfängen zuerst das tragende Bezugsnomen am Ende der Nominalgruppe und ordnen Sie をめぐる・に伴う・に基づく schrittweise davor ein.',
    registerNoteDe: 'Zeitungsartikel, Gutachten, Fach- und Politiksprache.',
    germanBridgeDe: {
      pattern: 'をめぐる („rund um“) · に伴う („einhergehend mit“) · に基づく („gestützt auf“) · における („in“)',
      comparisonDe: 'Vergleichbar mit kompakten deutschen Partizipialattributen in der Fachpresse („die mit der Bahnhofseröffnung einhergehende Neuordnung des Verkehrsnetzes“).',
    },
    englishBridgeEn: {
      pattern: 'Adnominal discourse phrases: をめぐる / に伴う / に基づく / における + Noun',
      comparisonEn: 'Identify the head noun at the end of the phrase first, then unpack each preceding formal modifier.',
    },
    examplesDe: {
      0: 'Eine Neuordnung des Verkehrsnetzes im Zuge der Eröffnung des neuen Bahnhofs wurde angekündigt.',
      1: 'Wir reichten einen konkreten Verbesserungsvorschlag auf Grundlage von Feldforschung ein.',
      2: 'Die Debatte rund um Geburtenrückgang und Überalterung erstreckt sich sowohl auf Bildung als auch auf Beschäftigung.',
    },
  },
  'gram-b21-u12': {
    titleDe: 'Bewertung am Maßstab und Schlussfolgerung (にしては・わりには・ことから)',
    formationRuleDe: 'Grundform/N + にしては | Grundform/Nの + わりには | Grundform + ことから',
    coreExplanationDe: 'にしては bewertet ein überraschendes Ergebnis gemessen an einer Ausgangstatsache („für jemanden, der …“), わりには gemessen am Verhältnis („im Verhältnis zum Preis“), und ことから nennt das objektive Beweismerkmal.',
    keyTipDe: 'にしては bezieht sich auf einen konkreten Maßstab („dafür, dass es das erste Mal war“), わりには eher auf ein graduelles Verhältnis („für den Preis“).',
    registerNoteDe: 'Bewertungen, Rezensionen und erklärende Texte.',
    germanBridgeDe: {
      pattern: 'にしては („dafür, dass“) · わりには („im Verhältnis zu / für“) · ことから („daraus, dass“)',
      comparisonDe: 'Sehr nahe am idiomatischen deutschen „Dafür, dass du es zum ersten Mal gemacht hast, ist es großartig gelungen!“.',
    },
    englishBridgeEn: {
      pattern: 'にしては ("for [a given standard]") vs. わりには ("considering / for the price")',
      comparisonEn: 'Use にしては against a concrete category or baseline and わりには for proportional comparisons.',
    },
    examplesDe: {
      0: 'Dafür, dass du es zum ersten Mal gemacht hast, ist es sehr köstlich geworden.',
      1: 'Das Lokal am Bahnhof bietet für den Preis großzügige Portionen.',
    },
  },

  // ==================== B2.2 ====================
  'gram-b22-u01': {
    titleDe: 'Berufliche Diskursverknüpfung (を踏まえて・にあたって・に際して)',
    formationRuleDe: 'N + を踏まえて | Vる/N + にあたって・に際して',
    coreExplanationDe: 'を踏まえて baut gezielt auf früheren Ergebnissen oder Erfahrungen auf („aufbauend auf / unter Berücksichtigung von“), にあたって eröffnet einen wichtigen Neubeginn („anlässlich / vor Beginn“), und に際して markiert formell den Zeitpunkt („bei“).',
    keyTipDe: 'を踏まえて ist einer der elegantesten Einstiege für Besprechungsbeiträge und Berichte, wenn man Vorarbeiten einbezieht.',
    registerNoteDe: 'Geschäftsbesprechungen, Projektpläne und formelle Ansprachen.',
    germanBridgeDe: {
      pattern: 'を踏まえて („unter Einbeziehung von“) · にあたって („im Vorfeld von“) · に際して („anlässlich“)',
      comparisonDe: 'Passt nahtlos in die deutsche formelle Projekt- und Protokollsprache.',
    },
    englishBridgeEn: {
      pattern: 'を踏まえて ("taking into account") / にあたって ("on launching") / に際して ("on the occasion of")',
      comparisonEn: 'Use を踏まえて to ground proposals in prior lessons, data, or stakeholder feedback.',
    },
    examplesDe: {
      0: 'Unter Berücksichtigung unserer früheren Erfahrungen haben wir ein neues Verfahren ausgearbeitet.',
      1: 'Anlässlich des Starts des neuen Projekts möchte ich unsere Richtlinie bestätigen.',
    },
  },
  'gram-b22-u02': {
    titleDe: 'Gehobenes Keigo: Teineigo/Kenjōgo II und sprachliche Polster (丁重語・クッション言葉)',
    formationRuleDe: 'ご + Sinojap. Nomen + いたします | 恐れ入りますが〜 | 〜のほどよろしくお願いいたします',
    coreExplanationDe: 'Vermittelt die höfliche Gesamtabsenkung (参る・申す・いたす・存じる) sowie höfliche Einleitungsformeln („Kissenwörter“ wie 恐れ入りますが, お手数ですが), die Bitten und Rückfragen spürbar abmildern.',
    keyTipDe: 'Vermeiden Sie doppeltes Keigo (z. B. おっしゃられる oder ご覧になられる) — korrekt sind einfaches おっしゃる und ご覧になる.',
    registerNoteDe: 'Formelles Geschäftsjapanisch, Kundenbetreuung und E-Mail-Verkehr.',
    germanBridgeDe: {
      pattern: '„Kissenwörter“ (恐れ入りますが = „Es tut mir sehr leid, Sie zu bemühen, aber …“)',
      comparisonDe: 'Entspricht höflichen deutschen Einleitungsformeln wie „Verzeihen Sie die Umstände, dürfte ich …“, doch im japanischen Geschäftsalltag gehören sie fest zum Standardton.',
    },
    englishBridgeEn: {
      pattern: 'Polite humble verbs (参る・申す・いたす・存じる) & cushion phrases (恐れ入りますが)',
      comparisonEn: 'Avoid double honorifics (二重敬語) and soften requests with cushion openers before stating the ask.',
    },
    examplesDe: {
      0: 'Es tut mir außerordentlich leid, aber dürfte ich noch einmal nach Ihrem Namen fragen?',
      1: 'Bezüglich der Einzelheiten werde ich mich noch einmal per E-Mail bei Ihnen melden.',
    },
  },
  'gram-b22-u03': {
    titleDe: 'Geschäftliche Bitten, E-Mail-Stil und Höflichkeitsformeln (〜いただけますでしょうか・恐れ入りますが)',
    formationRuleDe: '恐れ入りますが〜 | お手数をおかけしますが〜 | ご〜いただけますでしょうか | 〜存じます',
    coreExplanationDe: 'Systematisiert erprobte Formeln professioneller japanischer E-Mails: rücksichtsvolle Bitten (〜ていただけますでしょうか / 〜いただけますと幸いです) und bescheidene Meinungsäußerung (〜と存じます).',
    keyTipDe: 'Statt direktem 「〜してください」 wirken 「〜ていただけますでしょうか」 oder 「〜ていただけますと幸いです」 („es wäre mir eine Freude, wenn …“) deutlich professioneller.',
    registerNoteDe: 'Standard für externe Geschäftskorrespondenz und formelle E-Mails.',
    germanBridgeDe: {
      pattern: '〜ていただけますと幸いです („ich wäre Ihnen sehr verbunden, wenn Sie …“)',
      comparisonDe: 'Entspricht dem gehobenen deutschen Geschäftsbriefstil mit Konjunktiv II („Wären Sie so freundlich, das beigefügte Dokument zu prüfen?“).',
    },
    englishBridgeEn: {
      pattern: 'ご〜いただけますでしょうか ("could you kindly...") & 〜と存じます ("I humbly believe")',
      comparisonEn: 'Replace 〜してください with 〜ていただけますでしょうか or 〜いただけますと幸いです in formal emails.',
    },
    examplesDe: {
      0: 'Ich entschuldige mich für die Mühe, aber könnten Sie das beigefügte Dokument freundlicherweise prüfen?',
      1: 'Falls es Ihnen keine Umstände bereitet, teilen Sie uns bitte einen für Sie passenden Termin mit.',
      2: 'Wir bitten aufrichtig um Ihre weiterhin wohlwollende Unterstützung.',
    },
  },
  'gram-b22-u04': {
    titleDe: 'Schriftsprache vs. gesprochene Sprache (である・〜にあたり・連用中止形)',
    formationRuleDe: 'Nである | Vます-Stamm als Satzbrücke (連用中止) | 〜にあたり / 〜に際し | 〜ではなく〜である',
    coreExplanationDe: 'Überträgt höfliches です und 〜て in prägnante formelle Schriftsprache mit である und der satzverbindenden Stammform (連用中止形: 行い、確認し、…), wie sie in Berichten, Aufsätzen und Satzungen üblich ist.',
    keyTipDe: 'Mischen Sie innerhalb desselben Textes niemals den 「です・ます」-Stil mit dem 「だ・である」-Stil — wählen Sie eine Ebene konsequent von Anfang bis Ende.',
    registerNoteDe: 'Formelle Schriftsprache für Berichte, Essays, Facharbeiten und Vorschriften.',
    germanBridgeDe: {
      pattern: 'である (schriftsprachliche Kopula) + Verbstamm-Reihung statt て-Form',
      comparisonDe: 'Wie das Deutsche zwischen mündlichem Perfekt und sachlichem Berichtsstil unterscheidet, wechselt japanische Sachtextprosa zu である und knappen Stammverknüpfungen.',
    },
    englishBridgeEn: {
      pattern: 'Formal written である & stem-chaining (連用中止形) instead of て-form',
      comparisonEn: 'Maintain register consistency throughout a document: never mix です・ます with だ・である.',
    },
    examplesDe: {
      0: 'Dieser Bericht ordnet die gegenwärtige Lage und legt künftige Herausforderungen dar.',
      1: 'Beim Start des neuen Plans werden wir die Zusammenarbeit mit allen zuständigen Stellen weiter stärken.',
      2: 'Den Stimmen aus der Praxis zuzuhören und rasch Gegenmaßnahmen zu ergreifen ist unverzichtbar.',
    },
  },
  'gram-b22-u05': {
    titleDe: 'Analytisches Urteil und logischer Schluss (から見て・と言わざるを得ない・に違いない)',
    formationRuleDe: 'N + から見て・からすれば | Grundform + と言わざるを得ない / に違いない',
    coreExplanationDe: 'から見て benennt den Blickwinkel einer Analyse („betrachtet aus … / den Daten nach“), während と言わざるを得ない ein nüchternes, unausweichliches Urteil formuliert („man muss leider sagen, dass …“).',
    keyTipDe: 'と言わざるを得ない dient nicht emotionaler Polemik, sondern sachlich begründeter, maßvoller Kritik.',
    registerNoteDe: 'Kommentare, Gutachten, Berichte und analytische Redebeiträge.',
    germanBridgeDe: {
      pattern: 'から見て („betrachtet man …“) · と言わざるを得ない („man kommt nicht umhin zu sagen“)',
      comparisonDe: 'Passt wortgenau zum sachlich-kritischen Ton deutscher Pressekommentare und Prüfberichte.',
    },
    englishBridgeEn: {
      pattern: 'から見て ("judging from") & と言わざるを得ない ("one cannot help but say")',
      comparisonEn: 'Use と言わざるを得ない for measured, evidence-based criticism rather than emotional blame.',
    },
    examplesDe: {
      0: 'Betrachtet man die Statistik, lässt sich dieser Trend als landesweites Phänomen bezeichnen.',
      1: 'Das Ergebnis zwingt zu der Feststellung, dass die Vorbereitung unzureichend war.',
    },
  },
  'gram-b22-u06': {
    titleDe: 'Belege, Quellenbindung und sachliche Distanz (〜とされている・〜とみられる・〜に照らして)',
    formationRuleDe: '[Teilsatz] とされている / とみられる / と指摘されている | N + に照らして',
    coreExplanationDe: 'とされている zitiert herrschende Lehrmeinung („gilt allgemein als“), とみられる gibt Einschätzungen von Fachleuten oder Medien wieder („dürfte / wird eingeschätzt als“), und に照らして prüft anhand eines Maßstabs („im Lichte von“).',
    keyTipDe: 'Objektive Sachprosa trennt konsequent zwischen eigener Behauptung und zugeschriebener Lehrmeinung oder Schätzung.',
    registerNoteDe: 'Qualitätsjournalismus, Wissenschaft, Recht und Politikprüfung.',
    germanBridgeDe: {
      pattern: 'とされている („gilt als“) · とみられる („es wird erwartet/angenommen“) · に照らして („im Lichte von“)',
      comparisonDe: 'Übernimmt im Japanischen dieselbe distanzierende Quellenfunktion wie im Deutschen der journalistische Konjunktiv I und Passiv („es wird davon ausgegangen, dass …“).',
    },
    englishBridgeEn: {
      pattern: 'とされている ("is held to be") / とみられる ("is expected to") / に照らして ("in light of")',
      comparisonEn: 'Maintain objective academic and journalistic distance by distinguishing attributed consensus from personal opinion.',
    },
    examplesDe: {
      0: 'Dieser Baustil gilt allgemein als in der mittleren Edo-Zeit herausgebildet.',
      1: 'Diese Neuregelung dürfte auch erhebliche Auswirkungen auf kleine und mittlere Unternehmen haben.',
      2: 'Im Lichte früherer Präzedenzfälle überprüften wir die Angemessenheit des aktuellen Verfahrens.',
    },
  },
  'gram-b22-u07': {
    titleDe: 'Nachdrückliche Verneinung und scharfer Kontrast (どころではない・わけがない・ものか)',
    formationRuleDe: 'N/Vる + どころではない | Grundform + わけがない | Grundform + ものか',
    coreExplanationDe: 'どころではない schließt eine Tätigkeit mangels Spielraum aus („an … ist gar nicht zu denken“), わけがない weist eine Annahme logisch zurück („unmöglich“), und ものか betont emotional-rhetorisch Ablehnung („auf keinen Fall!“).',
    keyTipDe: 'Achten Sie auf die Satzposition: どころではない schließt den Satz ab, どころか kontrastiert zwei Satzteile („geschweige denn / ganz im Gegenteil“).',
    registerNoteDe: 'Gespräch und Kommentar; ものか (gesprochen もんか) ist stark emphatisch.',
    germanBridgeDe: {
      pattern: 'どころではない („nicht im Traum an … zu denken“) · どころか („ganz im Gegenteil“) · わけがない („kann unmöglich sein“)',
      comparisonDe: 'Starke, farbige Ausdrucksmittel, die sich direkt mit deutschen idiomatischen Zuspitzungen decken.',
    },
    englishBridgeEn: {
      pattern: 'どころではない ("no time for") / どころか ("far from") / わけがない ("no way that...")',
      comparisonEn: 'Use どころではない clause-finally and どころか mid-sentence to contrast two extremes.',
    },
    examplesDe: {
      0: 'Da die Frist unmittelbar bevorsteht, ist nicht einmal ans Mittagessen zu denken.',
      1: 'Von kühl konnte keine Rede sein — dieser Sommer war der heißeste seit Beginn der Aufzeichnungen.',
    },
  },
  'gram-b22-u08': {
    titleDe: 'Formelle Logikverknüpfungen (〜のみならず・〜にとどまらず・〜ゆえに・〜したがって)',
    formationRuleDe: 'N/Grundform + のみならず〜も | N + にとどまらず | N/Grundform + ゆえに | したがって',
    coreExplanationDe: 'Verbindet formelle Ausweitung (のみならず „nicht nur“, にとどまらず „nicht bei … stehen bleiben“) mit schriftsprachlicher Kausalität und Folgerung (ゆえに „eben weil / daher“, したがって „folglich“).',
    keyTipDe: 'ゆえに gehört ausschließlich in gehobene Schrift-, Fach- oder Redekontexte und nicht in lockere Alltagsgespräche.',
    registerNoteDe: 'Formelle Schriftsprache, wissenschaftliche Texte und offizielle Berichte.',
    germanBridgeDe: {
      pattern: 'のみならず („nicht allein“) · にとどまらず („beschränkt sich nicht auf“) · ゆえに („eben darum / da“) · したがって („folglich“)',
      comparisonDe: 'Spiegelt präzise den logischen Satzbau deutscher Gutachten und Fachpublikationen.',
    },
    englishBridgeEn: {
      pattern: 'のみならず ("not only") / にとどまらず ("not stopping at") / ゆえに ("precisely because") / したがって ("therefore")',
      comparisonEn: 'Reserve ゆえに for elevated prose and speeches to give causal weight.',
    },
    examplesDe: {
      0: 'Diese Technologie kommt nicht nur in der Medizin, sondern auch in der Katastrophenhilfe zum Einsatz.',
      1: 'Stadterneuerung beschränkt sich nicht auf die Sanierung von Gebäuden, sondern belebt auch die lokale Gemeinschaft.',
      2: 'Gerade weil die Informationen unzureichend sind, ist ein vorsichtiges Urteil geboten.',
    },
  },
  'gram-b22-u09': {
    titleDe: 'Gewichtige Voraussetzungen und Verantwortung (ないことには・た以上は・からには)',
    formationRuleDe: 'Vない + ことには〜ない | Vた + 以上(は) | Grundform + からには',
    coreExplanationDe: '〜ないことには stellt eine unverzichtbare Vorbedingung auf („ohne dass …, lässt sich nicht …“); 〜た以上は und 〜からには betonen die daraus erwachsende Pflicht oder Entschlossenheit („nun, da man … hat“).',
    keyTipDe: 'Auf 以上は und からには folgt typischerweise eine Willens-, Pflicht- oder Entschlussäußerung (〜べきだ, 〜たい, 〜ざるを得ない).',
    registerNoteDe: 'Formelle Gespräche, berufliche Verbindlichkeit und Kommentare.',
    germanBridgeDe: {
      pattern: 'ないことには〜ない („solange man nicht …, kann man nicht …“) · 以上は・からには („nun, da …“)',
      comparisonDe: 'Entspricht dem verbindlichen deutschen „Nun, da ich zugesagt habe, will ich es auch bis zum Ende durchziehen“.',
    },
    englishBridgeEn: {
      pattern: 'ないことには〜ない ("unless...") & 以上は / からには ("now that...")',
      comparisonEn: 'Follow 以上は and からには with commitment, duty, or resolve rather than neutral trivia.',
    },
    examplesDe: {
      0: 'Ohne den Ort tatsächlich selbst in Augenschein zu nehmen, können wir keine Entscheidung treffen.',
      1: 'Nun, da ich die Aufgabe übernommen habe, möchte ich sie verantwortungsvoll zu Ende führen.',
    },
  },
  'gram-b22-u10': {
    titleDe: 'Formelles Zusammenfassen und Fokussieren (要するに・つまり・に関して言えば)',
    formationRuleDe: '要するに〜ということだ | N + に関して言えば | 〜をまとめると | 〜に集約される',
    coreExplanationDe: 'Verdichtet lange Berichte und Debatten auf den Kern: 要するに („kurz gesagt“), つまり („das heißt“), に集約される („läuft hinaus auf / bündelt sich in“) sowie das eingrenzende に関して言えば („was speziell … betrifft“).',
    keyTipDe: 'Ein mit 要するに eingeleiteter Satz schließt besonders rund mit 「〜ということだ」.',
    registerNoteDe: 'Briefings, Managementberichte und akademische Zusammenfassungen.',
    germanBridgeDe: {
      pattern: '要するに („kurz gesagt“) · に関して言えば („was speziell … anbelangt“) · に集約される („läuft auf … hinaus“)',
      comparisonDe: 'Strukturiert komplexe Vorträge nach denselben klaren Ordnungsprinzipien wie im Deutschen.',
    },
    englishBridgeEn: {
      pattern: '要するに ("in short") / に関して言えば ("speaking specifically of") / に集約される ("converges on")',
      comparisonEn: 'Close 要するに summaries cleanly with 〜ということだ for executive clarity.',
    },
    examplesDe: {
      0: 'Kurz gesagt liegt das derzeitige Problem nicht im Personalmangel, sondern in der Aufgabenverteilung.',
      1: 'Was rein die Sicherheit betrifft, erfüllt es die geltenden Standards vollständig.',
      2: 'Die drei Empfehlungen laufen letztlich auf einen Punkt hinaus: nutzerzentrierte Gestaltung.',
    },
  },
  'gram-b22-u11': {
    titleDe: 'Wendepunkte und sofortige Anschlussreaktion (を機に・をきっかけに・次第だ)',
    formationRuleDe: 'N + を機に(して) | Vます-Stamm + 次第 | N + 次第だ',
    coreExplanationDe: 'を機に hebt einen bedeutsamen Wendepunkt hervor („zum Anlass nehmend“), Vます-Stamm + 次第 kündigt eine unmittelbare Folgemaßnahme an („sobald …“), und N + 次第だ benennt den entscheidenden Faktor („hängt ab von“).',
    keyTipDe: 'Auf Vます-Stamm + 次第 folgt niemals ein vergangenes Ereignis, sondern stets eine unmittelbare künftige Handlung (ご連絡いたします).',
    registerNoteDe: 'Geschäftskorrespondenz, Mitteilungen und Krisenkommunikation.',
    germanBridgeDe: {
      pattern: 'を機に („zum Anlass nehmend“) · V次第 („sobald … umgehend“) · N次第だ („hängt ganz von … ab“)',
      comparisonDe: 'Beachten Sie die zwei völlig verschiedenen Bedeutungen von 次第 je nach Wortart davor: Verbstamm = „sobald“, Nomen = „abhängig von“.',
    },
    englishBridgeEn: {
      pattern: 'を機に ("taking as a turning point") / V-stem + 次第 ("as soon as") / N + 次第だ ("depends on")',
      comparisonEn: 'Always follow V-stem + 次第 with an immediate future action, never a past event.',
    },
    examplesDe: {
      0: 'Wir nahmen diese Störung zum Anlass, unser Prüfsystem grundlegend zu überarbeiten.',
      1: 'Sobald der Zeitplan feststeht, setze ich mich umgehend mit Ihnen in Verbindung.',
    },
  },
  'gram-b22-u12': {
    titleDe: 'Begründete Stellungnahme und ausgewogenes Fazit (〜を踏まえた上で・〜と言えよう・〜べきである)',
    formationRuleDe: 'N + を踏まえた上で | [Grundform] + と言えよう | [Grundform] + と結論づけられる',
    coreExplanationDe: 'を踏まえた上で verankert eine Empfehlung auf sorgfältiger Vorprüfung („aufbauend auf …“), während das schriftsprachliche と言えよう („man darf wohl sagen“) starke Thesen besonnen und seriös abschließt.',
    keyTipDe: 'と言えよう ist die gehobene schriftsprachliche Variante von 「と言えるだろう」 und verleiht Schlussfolgerungen akademische Autorität.',
    registerNoteDe: 'Strategiepapiere, Abschlusskapitel wissenschaftlicher Arbeiten und Leitartikel.',
    germanBridgeDe: {
      pattern: 'を踏まえた上で („unter Berücksichtigung von“) · と言えよう („lässt sich wohl sagen / dürfte gelten“)',
      comparisonDe: 'Entspricht dem abgewogenen deutschen Fazitstil („Aus langfristiger Sicht lässt sich durchaus sagen, dass …“).',
    },
    englishBridgeEn: {
      pattern: 'を踏まえた上で ("having factored in") & と言えよう ("one may well say")',
      comparisonEn: 'Use と言えよう as a formal written conclusion marker equivalent to と言えるだろう.',
    },
    examplesDe: {
      0: 'Unter Berücksichtigung der Belastung vor Ort sollten wir einen schrittweisen Übergangsplan erarbeiten.',
      1: 'Aus langfristiger Perspektive lässt sich durchaus sagen, dass die Anfangsinvestition erheblichen Nutzen bietet.',
      2: 'Es ist wünschenswert, bei ausgewogener Wahrung beiderseitiger Interessen einen hochtransparenten Betrieb anzustreben.',
    },
  },
};
