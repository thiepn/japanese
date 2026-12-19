import {
  registerLegacyA1DialoguesAsReadingsDe,
  registerReadingDeBand,
  type CompactReadingDeTuple,
} from './readingsGermanOverlayHelper';

/**
 * Bunshō 3.1.1 — Complete German Reading Academy Overlay for A1 (A1.1 + A1.2)
 * - 20 Legacy A1 Unit Dialogues (`a11-u01..a12-u10`, via UNIT_DIALOGUES_GERMAN_OVERLAY)
 * - 10 Extra A1 Passages (`read-a11-ex01..05`, `read-a12-ex01..05`)
 * Total A1 coverage: 30/30 passages, 120/120 blocks, 40/40 questions, 30/30 writing prompts.
 */
export const READINGS_GERMAN_OVERLAY_A1_EXTRA: CompactReadingDeTuple[] = [
  [
    'read-a11-ex01',
    'Schild & Speisekarte der Bahnhofsbäckerei',
    'Eine Kreidetafel vor einer kleinen Nachbarschaftsbäckerei nahe dem Bahnhof.',
    [
      'Dies ist die Bäckerei Sakura. Sie liegt vor dem Bahnhof.',
      'Sie ist von 7:00 Uhr morgens bis 18:00 Uhr abends geöffnet. Sonntags ist Ruhetag.',
      'Melonenbrot kostet 200 Yen. Kaffee kostet 300 Yen.',
      'Die Sandwiches sind ebenfalls lecker. Kommen Sie gern vorbei.',
    ],
    [
      [
        'An welchem Tag hat die Bäckerei Sakura geschlossen?',
        ['Samstag', 'Sonntag', 'Montag'],
        '「日曜日は休みです」 besagt, dass am Sonntag Ruhetag ist.',
      ],
      [
        'Wie viel kosten ein Melonenbrot und ein Kaffee zusammen?',
        ['400 Yen', '500 Yen', '600 Yen'],
        'Melonenbrot kostet 200 Yen (二百円) und Kaffee 300 Yen (三百円), zusammen 500 Yen.',
      ],
    ],
  ],
  [
    'read-a11-ex02',
    'Auf meinem Schreibtisch und im Lernzimmer',
    'Eine kurze Notiz einer lernenden Person über die Dinge in ihrem Arbeitszimmer.',
    [
      'Mein Zimmer ist klein, aber sehr ruhig.',
      'In der Nähe des Fensters steht ein weißer Schreibtisch.',
      'Auf dem Schreibtisch liegen ein Japanischwörterbuch und ein Notizbuch.',
      'Auf dem Bett liegt eine Katze. Sie heißt „Momo“.',
    ],
    [
      [
        'Wo steht der weiße Schreibtisch?',
        ['In der Küche', 'In der Nähe des Fensters', 'Neben der Tür'],
        '「窓の近くに白い机があります」 gibt an, dass der weiße Schreibtisch nahe dem Fenster steht.',
      ],
      [
        'Warum verwendet der letzte Satz 「います」 statt 「あります」?',
        ['Weil Momo ein lebendes Tier (eine Katze) ist', 'Weil das Bett groß ist', 'Weil der Satz verneint ist'],
        'Für Lebewesen wie Menschen und Tiere wird 「います」 verwendet.',
      ],
    ],
  ],
  [
    'read-a11-ex03',
    'Öffnungszeiten der Stadtbibliothek',
    'Eine Informationskarte für neue Nutzerinnen und Nutzer der Stadtbibliothek.',
    [
      'Die Stadtbibliothek ist von Dienstag bis Sonntag geöffnet.',
      'Die Öffnungszeiten sind von 9:00 Uhr morgens bis 20:00 Uhr abends. Montags ist geschlossen.',
      'Im Erdgeschoss (1. Stock) gibt es Zeitungen und Zeitschriften. Im 2. Stock befinden sich fremdsprachige Bücher.',
      'Im 3. Stock gibt es einen ruhigen Lernraum.',
    ],
    [
      [
        'In welchem Stockwerk befinden sich die fremdsprachigen Bücher?',
        ['Im 1. Stock', 'Im 2. Stock', 'Im 3. Stock'],
        '「二階に外国語の本があります」 verortet die fremdsprachigen Bücher im 2. Stock.',
      ],
      [
        'Um wie viel Uhr schließt die Bibliothek?',
        ['18:00 Uhr', '20:00 Uhr', '21:00 Uhr'],
        '「午後八時までです」 gibt an, dass sie bis 20:00 Uhr geöffnet bleibt.',
      ],
    ],
  ],
  [
    'read-a11-ex04',
    'Kurznachricht: Treffpunkt am Bahnhof',
    'Eine kurze Chatnachricht eines Kommilitonen zur morgendlichen Verabredung.',
    [
      'Guten Morgen, Ken. Gehst du heute um 10:00 Uhr zur Universität?',
      'Ich fahre um 9:30 Uhr mit dem Zug zum Bahnhof.',
      'Wollen wir im Café vor dem Bahnhof zusammen Kaffee trinken?',
      'Yuna kommt auch mit. Treffen wir uns später!',
    ],
    [
      [
        'Womit fährt die schreibende Person zum Bahnhof?',
        ['Mit dem Bus', 'Mit dem Zug', 'Mit dem Fahrrad'],
        '「電車で駅へ行きます」 besagt, dass sie mit dem Zug fährt.',
      ],
      [
        'Wer kommt noch mit?',
        ['Yuna', 'Ein Professor', 'Kens Bruder'],
        '「ユナさんも一緒に来ます」 zeigt, dass Yuna ebenfalls mitkommt.',
      ],
    ],
  ],
  [
    'read-a11-ex05',
    'Meine Gastfamilie in Nara',
    'Eine kurze Postkarte, die eine herzliche Gastfamilie in Nara vorstellt.',
    [
      'Alle in meiner Gastfamilie in Nara sind sehr freundlich.',
      'Die Mutter kann sehr gut kochen. Jeden Tag bereitet sie ein köstliches Abendessen zu.',
      'Der Vater mag Geschichte. Am Wochenende besucht er oft alte Tempel.',
      'Nara ist eine ruhige und schöne Stadt. Ich liebe Nara sehr.',
    ],
    [
      [
        'Wofür interessiert sich der Gastvater?',
        ['Tennis', 'Geschichte', 'Musik'],
        '「お父さんは歴史が好きです」 besagt, dass der Vater Geschichte mag.',
      ],
      [
        'Wie beschreibt die schreibende Person Nara?',
        ['Laut und riesig', 'Ruhig und schön', 'Kalt und weit weg'],
        '「奈良は静かできれいな町です」 beschreibt Nara als ruhig und schön.',
      ],
    ],
  ],
  [
    'read-a12-ex01',
    'Postkarte vom Schneefestival in Sapporo',
    'Eine fröhliche Winter-Reisepostkarte aus Hokkaidō.',
    [
      'Letzten Samstag bin ich nach Sapporo gefahren. Das Wetter war sehr kalt.',
      'Im Park gab es viele große Schneeskulpturen. Die abendliche Beleuchtung war wunderschön.',
      'Zum Mittagessen habe ich warme Miso-Ramen gegessen. Sie waren nicht sehr scharf.',
      'Es war eine schöne Reise. Ich habe dir Schokolade als Souvenir mitgebracht!',
    ],
    [
      [
        'Wie waren die Miso-Ramen?',
        ['Viel zu scharf zum Essen', 'Warm und nicht sehr scharf', 'Kalt und salzig'],
        '「温かいみそラーメンを食べました。あまり辛くなかったです」 besagt, dass sie warm und nicht sehr scharf waren.',
      ],
      [
        'Welches Souvenir hat die schreibende Person gekauft?',
        ['Grünen Tee', 'Schokolade', 'Einen Schal'],
        '「お土産のチョコレートを買いましたよ」 nennt Schokolade als Mitbringsel.',
      ],
    ],
  ],
  [
    'read-a12-ex02',
    'Hinweise der Hotelrezeption beim Check-in',
    'Eine kurze Begrüßungskarte im Zimmer eines japanischen Businesshotels.',
    [
      'Willkommen im Kyoto Hotel. Ihr Zimmerschlüssel ist eine Schlüsselkarte.',
      'Das Frühstück wird im Restaurant im 1. Stock von 7:00 bis 9:30 Uhr serviert.',
      'Wenn Sie das Hotel verlassen, geben Sie die Karte bitte an der Rezeption ab.',
      'Falls etwas unklar ist, rufen Sie bitte jederzeit an der Rezeption an.',
    ],
    [
      [
        'Wo wird das Frühstück serviert?',
        ['Auf dem Zimmer', 'Im Restaurant im 1. Stock', 'Auf der Dachterrasse'],
        '「朝ごはんは一階のレストランで」 gibt das Restaurant im 1. Stock an.',
      ],
      [
        'Was sollen Gäste beim Ausgehen mit der Schlüsselkarte tun?',
        ['Sie an der Rezeption abgeben', 'Sie in den Briefkasten werfen', 'Sie im Restaurant abgeben'],
        '「カードをフロントに預けてください」 bittet darum, die Karte an der Rezeption zu hinterlegen.',
      ],
    ],
  ],
  [
    'read-a12-ex03',
    'Bestellen in einem traditionellen Soba-Lokal',
    'Zwei Freundinnen bestellen ihr Mittagessen in einem kleinen Soba-Nudelrestaurant.',
    [
      'Herzlich willkommen! Haben Sie sich schon entschieden?',
      'Ja. Bitte zweimal kalte Soba und einmal Tempura.',
      'Möchten Sie etwas dazu trinken? Wir haben auch kalten grünen Tee.',
      'Dann bitte zwei Gläser Tee. Vielen Dank.',
    ],
    [
      [
        'Wie viele Portionen kalte Soba bestellt Hana?',
        ['Eine', 'Zwei', 'Drei'],
        '「冷たいそばを二つ」 bedeutet zwei Portionen kalte Soba.',
      ],
      [
        'Welches Getränk bestellt Hana?',
        ['Zwei Gläser kalten grünen Tee', 'Einen Eiskaffee', 'Zwei Tassen Miso-Suppe'],
        '「お茶を二杯お願いします」 bestellt zwei Gläser Tee.',
      ],
    ],
  ],
  [
    'read-a12-ex04',
    'Kurzgeschichte: Der vergessene Regenschirm',
    'Eine kleine A1.2-Geschichte über einen abendlichen Regenschauer und eine hilfsbereite Nachbarin.',
    [
      'Weil heute Morgen schönes Wetter war, bin ich ohne Regenschirm aus dem Haus gegangen.',
      'Doch als ich am Abend den Bahnhof verließ, regnete es draußen.',
      'Ich wollte schnell nach Hause, aber der nächste Convenience Store war weit weg.',
      'In diesem Moment lieh mir meine Nachbarin Frau Sato einen Schirm. Ich war sehr froh.',
    ],
    [
      [
        'Warum nahm die erzählende Person morgens keinen Regenschirm mit?',
        ['Sie hatte ihn gestern verloren', 'Morgens war das Wetter schön', 'Sie besitzt keinen Schirm'],
        '「今日の朝はいい天気でしたから」 erklärt, dass es am Morgen schön war.',
      ],
      [
        'Wie wurde das Problem gelöst?',
        ['Sie kaufte einen Schirm im Convenience Store', 'Ihre Nachbarin Frau Sato lieh ihr einen Schirm', 'Sie wartete drei Stunden'],
        '「近所の佐藤さんが傘を貸してくれました」 berichtet, dass Frau Sato aus der Nachbarschaft einen Schirm verlieh.',
      ],
    ],
  ],
  [
    'read-a12-ex05',
    'Jahreszeiten in Japan im Vergleich',
    'Ein kleiner Kurzvortrag im Anfängerkurs über Frühling, Sommer, Herbst und Winter.',
    [
      'In Japan gibt es vier Jahreszeiten: Frühling, Sommer, Herbst und Winter.',
      'Der Sommer ist sehr heiß, aber das Meer und die Feuerwerke machen Spaß.',
      'Ich mag den Herbst lieber als den Sommer, weil es angenehm kühl ist und das Obst köstlich schmeckt.',
      'Im ganzen Jahr mag ich den Oktober am liebsten. Ich möchte die Herbstfärbung in den Bergen anschauen gehen.',
    ],
    [
      [
        'Warum zieht die sprechende Person den Herbst dem Sommer vor?',
        ['Weil es schneit', 'Weil es kühl ist und das Obst lecker schmeckt', 'Weil die Schule geschlossen ist'],
        '「涼しくて、果物がおいしいからです」 nennt beide Gründe.',
      ],
      [
        'Welcher Monat ist der Lieblingsmonat im gesamten Jahr?',
        ['April', 'August', 'Oktober'],
        '「一年の中で十月が一番好きです」 nennt den Oktober als Lieblingsmonat.',
      ],
    ],
  ],
];

export function registerReadingsGermanOverlayA1(): void {
  registerLegacyA1DialoguesAsReadingsDe();
  registerReadingDeBand(READINGS_GERMAN_OVERLAY_A1_EXTRA);
}
