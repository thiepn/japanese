import type { PracticeItemGermanOverlay } from '../utils/localePacks';

/**
 * Complete idiomatic German localization overlays for the 40 preserved Bunshō 3.0
 * supplementary practice items:
 * - 20 Contextual Grammar Cloze items (`gc-a11-01` .. `gc-c12-02`)
 * - 10 Authored Pragmatic Transformations (`tr-a11-01` .. `tr-c12-01`)
 * - 10 Sentence Variation Prompts (`var-a11-01` .. `var-c12-01`)
 */
export const PRACTICE_GERMAN_OVERLAY_30: Record<string, PracticeItemGermanOverlay> = {
  // === 20 Bunshō 3.0 Contextual Grammar Cloze Items ===
  'gc-a11-01': {
    translationDe: 'Entschuldigung, ist der Eingang der Bibliothek dort drüben?',
    explanationDe: 'Höfliche Fragen mit Nomen oder Demonstrativa hängen ですか direkt an das Prädikatsnomen oder Demonstrativpronomen an.',
  },
  'gc-a11-02': {
    translationDe: 'Jeden Abend nach dem Abendessen lese ich ein wenig in einem japanischen Buch.',
    explanationDe: 'Gewohnheitsmäßige Handlungen in der höflichen Gegenwart stehen in der ます-Form (読む → 読みます).',
  },
  'gc-a12-01': {
    translationDe: 'Gestern Abend war die Bäckerei vor dem Bahnhof schon geschlossen.',
    explanationDe: 'Höfliche Vergangenheit bei Nomen-Prädikaten wird mit でした gebildet (休み → 休みでした).',
  },
  'gc-a12-02': {
    translationDe: 'Weil diese Suppe nicht sehr scharf ist, können sogar Kinder sie essen.',
    explanationDe: 'い-Adjektive werden verneint, indem das abschließende い durch くない ersetzt wird (辛い → 辛くない).',
  },
  'gc-a21-01': {
    translationDe: 'Darf ich das Fenster ein wenig öffnen? Es ist etwas warm.',
    explanationDe: 'Um höflich um Erlaubnis zu bitten, verwendet man die て-Form + もいいですか (開ける → 開けてもいいですか).',
  },
  'gc-a21-02': {
    translationDe: 'Ich bin schon einmal in Hokkaido gewesen.',
    explanationDe: 'Lebenserfahrungen in der Vergangenheit verlangen die einfache た-Form vor ことがあります.',
  },
  'gc-a22-01': {
    translationDe: 'Da wir morgen früh zeitig aufbrechen, solltest du heute Abend lieber früh schlafen gehen.',
    explanationDe: 'Ein positiver Ratschlag wird mit der た-Form + ほうがいい ausgedrückt (寝る → 寝たほうがいい).',
  },
  'gc-a22-02': {
    translationDe: 'Es sieht aus, als würde es gleich regnen, also nehmen wir lieber einen Regenschirm mit.',
    explanationDe: 'Ein unmittelbar bevorstehender Eindruck anhand sichtbarer Anzeichen wird mit ます-Stamm + そう gebildet (降りそう).',
  },
  'gc-b11-01': {
    translationDe: 'Wenn ich Zeit habe, habe ich vor, auf dem Rückweg in der Buchhandlung am Bahnhof vorbeizuschauen.',
    explanationDe: 'Die Absichtsform つもりです schließt direkt an die Wörterbuchform (oder die ない-Form) des Verbs an.',
  },
  'gc-b11-02': {
    translationDe: 'In der überfüllten Bahn hat mir ein Fremder leider auf den Fuß getreten.',
    explanationDe: 'Das Betroffenheits-Passiv (踏む → 踏まれる) verbindet sich mit てしまう, um eine unangenehme Beeinträchtigung auszudrücken.',
  },
  'gc-b12-01': {
    translationDe: 'Da die Vorbereitungen für die Präsentation abgeschlossen sind, habe ich die Unterlagen schon einmal auf dem Tisch ausgelegt.',
    explanationDe: 'ておく markiert eine bewusste vorbereitende Handlung für ein bevorstehendes Ereignis.',
  },
  'gc-b12-02': {
    translationDe: 'Vorhin kam die Versandbenachrichtigung, also müsste es bis morgen ankommen.',
    explanationDe: 'はずです drückt eine begründete Erwartung aus, die sich auf konkrete Anhaltspunkte stützt.',
  },
  'gc-b21-01': {
    translationDe: 'Auch wenn es Budgetbeschränkungen gibt, dürfen wir bei den Sicherheitsstandards keinerlei Kompromisse eingehen.',
    explanationDe: 'とはいえ räumt eine reale Tatsache ein, setzt ihr im Hauptsatz aber eine noch entschiedenere Position entgegen.',
  },
  'gc-b21-02': {
    translationDe: 'Dieser Plan hat zu komplizierte Abläufe und könnte vor Ort durchaus Verwirrung stiften.',
    explanationDe: 'ます-Stamm + かねない warnt vor dem realistischen Risiko einer unerwünschten Folge.',
  },
  'gc-b22-01': {
    translationDe: 'Hat die Abteilungsleitung die Unterlagen bereits durchgesehen?',
    explanationDe: 'ご覧になる ist das respektvolle Gegenstück (Sonkeigo) zu 見る, während 拝見する die bescheidene Form (Kenjōgo) für eigenes Tun ist.',
  },
  'gc-b22-02': {
    translationDe: 'Unser Vorgehen besteht darin, zunächst sorgfältig die Stimmen vor Ort einzuholen und darauf aufbauend den Endentwurf zu erstellen.',
    explanationDe: 'た-Form + うえで bezeichnet einen notwendigen Vorbereitungsschritt, nach dessen Abschluss die Haupthandlung folgt.',
  },
  'gc-c11-01': {
    translationDe: 'Nachdem derart eindeutige Beweise vorliegen, bleibt uns nichts anderes übrig, als einen Kurswechsel einzuräumen.',
    explanationDe: 'ざるを得ない drückt eine unausweichliche Notwendigkeit unter objektiven Zwängen aus.',
  },
  'gc-c11-02': {
    translationDe: 'Diese institutionelle Reform beschränkte sich nicht nur auf die Großstädte, sondern beeinflusste auch die regionale Gesundheitsversorgung erheblich.',
    explanationDe: 'にとどまらず („nicht auf X beschränkt, sondern sich auch auf Y erstreckend“) erweitert den Geltungsbereich in gehobener Schriftsprache.',
  },
  'gc-c12-01': {
    translationDe: 'Die über Jahrzehnte gereifte Handwerkskunst verdient es, an die nächste Generation weitergegeben zu werden.',
    explanationDe: 'に値する bewertet eine Sache oder Leistung im gehobenen Stil als wahrhaft wertvoll und würdig.',
  },
  'gc-c12-02': {
    translationDe: 'Sie sprach selbst einen Gast, den sie zum ersten Mal traf, so sanft an, als wäre er ein langjähriger Freund.',
    explanationDe: 'かのごとく ist die gehobene literarische Entsprechung zu かのように („als ob“).',
  },

  // === 10 Bunshō 3.0 Pragmatic Transformations ===
  'tr-a11-01': {
    sourceDe: 'Das ist mein Regenschirm.',
    instructionDe: 'Formen Sie den Satz in eine höfliche Verneinung um („Das ist nicht mein Regenschirm.“).',
    explanationDe: 'Das höfliche です wird mit ではありません (oder im Gespräch じゃありません) verneint.',
    knownErrorReasonsDe: [
      'Nach じゃない darf kein ます angehängt werden.',
      'です wird als ではありません / じゃありません verneint, nicht als ですない.',
    ],
  },
  'tr-a12-01': {
    sourceDe: 'Der gestrige Film ist interessant. (ins Präteritum setzen)',
    instructionDe: 'Formen Sie den Satz in die höfliche Vergangenheit um („Der gestrige Film war interessant.“).',
    explanationDe: 'Für die höfliche Vergangenheit von い-Adjektiven wird das letzte い durch かったです ersetzt (面白い → 面白かったです).',
    knownErrorReasonsDe: [
      'い-Adjektive bilden die höfliche Vergangenheit auf 〜かったです, niemals auf 〜いでした.',
    ],
  },
  'tr-a21-01': {
    sourceDe: 'Ich mache hier Fotos.',
    instructionDe: 'Formen Sie den Satz in eine höfliche Bitte um („Bitte machen Sie hier ein Foto.“).',
    explanationDe: 'Das Godan-Verb とる bildet die て-Form mit Gemination: とって + ください.',
    knownErrorReasonsDe: [
      'Vor ください steht die て-Form (とって), nicht die ます-Form.',
    ],
  },
  'tr-a22-01': {
    sourceDe: 'Morgen Nachmittag gehe ich in die Bibliothek.',
    instructionDe: 'Wandeln Sie den Satz in den natürlichen einfachen Stil (informelle Sprache) um.',
    explanationDe: 'In der einfachen bejahten Nicht-Vergangenheit wird 行きます auf die Wörterbuchform 行く zurückgeführt.',
    constraintMismatchReasonsDe: [
      'Verwenden Sie die einfache Form (行く) anstelle der höflichen Form 行きます.',
    ],
  },
  'tr-b11-01': {
    sourceDe: 'Die Lehrkraft hat meinen Aufsatz gelobt.',
    instructionDe: 'Formen Sie den Satz aus der Sicht des Schreibenden in einen höflichen Passivsatz um („Ich wurde von der Lehrkraft für meinen Aufsatz gelobt.“).',
    explanationDe: 'Die handelnde Person wird mit に (先生に) markiert und das Ichidan-Verb ほめる ins Passiv ほめられました gesetzt.',
    knownErrorReasonsDe: [
      'Verwenden Sie die Passivform ほめられました statt der Aktivform ほめました.',
    ],
  },
  'tr-b12-01': {
    sourceDe: 'Du übst mehr. Du kannst gut spielen.',
    instructionDe: 'Verbinden Sie beide Sätze mit dem ば-Konditional („Wenn du mehr übst, wirst du gut spielen können.“).',
    explanationDe: 'する-Verben bilden den ば-Konditional als すれば (練習する → 練習すれば).',
  },
  'tr-b21-01': {
    sourceDe: 'Weil wir keine Zeit haben, überarbeiten wir den Plan.',
    instructionDe: 'Heben Sie die Aussage in einen formellen schriftsprachlichen Stil mit unausweichlicher Notwendigkeit (〜ざるを得ない) an.',
    explanationDe: 'Das Godan-Verb 見直す hängt ざるを得ない an seinen ない-Stamm an: 見直さ + ざるを得ない.',
  },
  'tr-b22-01': {
    sourceDe: 'Morgen sende ich die Unterlagen.',
    instructionDe: 'Formulieren Sie den Satz in bescheidener Geschäfts-Höflichkeitssprache (Kenjōgo) mit お送りいたします um.',
    explanationDe: 'Bescheidenes お + ます-Stamm + いたします senkt die eigene Handlung gegenüber Kundschaft oder Vorgesetzten ab.',
    constraintMismatchReasonsDe: [
      'お〜になる ist respektvoll (für Handlungen anderer), nicht bescheiden für die eigene Handlung.',
    ],
  },
  'tr-c11-01': {
    sourceDe: 'Obwohl die Konjunktur schwach ist, nehmen neue Geschäfte zu.',
    instructionDe: 'Formen Sie den Satz in den gehobenen schriftsprachlichen Konzessivstil mit 〜にもかかわらず um.',
    explanationDe: 'にもかかわらず drückt in journalistischer und wissenschaftlicher Prosa eine formelle Einräumung („trotz / ungeachtet“) aus.',
  },
  'tr-c12-01': {
    sourceDe: 'Diese Forschung hat für die Gesellschaft eine sehr große Bedeutung.',
    instructionDe: 'Formen Sie den Satz in akademische Schriftsprache mit 極めて大きい oder 計り知れない um.',
    explanationDe: 'Die akademische Schriftsprache ersetzt umgangssprachliches とても大きい durch nominalisiertes 社会的意義 + 極めて大きい / 計り知れない.',
  },

  // === 10 Bunshō 3.0 Sentence Variations ===
  'var-a11-01': {
    sourceDe: 'Jeden Morgen kaufe ich am Bahnhof Kaffee.',
    promptDe: 'Ändern Sie die Zeitangabe zu „jedes Wochenende“ (毎週末) sowie Ort und Objekt zu „im Supermarkt Brot kaufen“.',
    instructionDe: 'Ändern Sie die Zeitangabe zu „jedes Wochenende“ (毎週末) sowie Ort und Objekt zu „im Supermarkt Brot kaufen“.',
    rubricDe: [
      'Verwendet で für den Handlungsort (スーパーで)',
      'Verwendet を für das direkte Objekt (パンを)',
      'Behält das höfliche ます-Prädikat bei',
    ],
  },
  'var-a12-01': {
    sourceDe: 'Ich mag süßes Gebäck.',
    promptDe: 'Variieren Sie den Satz so, dass Sie heißen Tee gegenüber Kaffee bevorzugen (mit より〜のほうが).',
    instructionDe: 'Variieren Sie den Satz so, dass Sie heißen Tee gegenüber Kaffee bevorzugen (mit より〜のほうが).',
    rubricDe: [
      'Markiert den Vergleichsmaßstab mit より',
      'Markiert das bevorzugte Element mit のほうが',
      'Verwendet die Struktur が好きです',
    ],
  },
  'var-a21-01': {
    sourceDe: 'An freien Tagen höre ich Musik, gehe spazieren und Ähnliches.',
    promptDe: 'Passen Sie den Satz an, um zwei eigene Wochenendaktivitäten mit 〜たり〜たりします zu beschreiben.',
    instructionDe: 'Passen Sie den Satz an, um zwei eigene Wochenendaktivitäten mit 〜たり〜たりします zu beschreiben.',
    rubricDe: [
      'Verwendet für beide Tätigkeiten die た-Form + り',
      'Schließt die Aufzählung mit します ab',
    ],
  },
  'var-a22-01': {
    sourceDe: 'Ich bin nach und nach fähig geworden, japanische Zeitungen zu lesen.',
    promptDe: 'Variieren Sie den Satz für eine andere Fähigkeit, die Sie durch Übung erworben haben (Potentialform + ようになりました).',
    instructionDe: 'Variieren Sie den Satz für eine andere Fähigkeit, die Sie durch Übung erworben haben (Potentialform + ようになりました).',
    rubricDe: [
      'Verwendet die Potentialform des Verbs korrekt',
      'Verwendet ようになりました für eine allmähliche Veränderung der Fähigkeit',
    ],
  },
  'var-b11-01': {
    sourceDe: 'Weil ich es eilig hatte, bin ich aus dem Haus gegangen und habe die Geldbörse auf dem Tisch liegen lassen.',
    promptDe: 'Variieren Sie Objekt und Raum (z. B. das Fenster offen lassen oder das Licht angelassen haben mit 〜たまま).',
    instructionDe: 'Variieren Sie Objekt und Raum (z. B. das Fenster offen lassen oder das Licht angelassen haben mit 〜たまま).',
    rubricDe: [
      'Hängt まま an die einfache た-Form an',
      'Verknüpft den unveränderten Zustand natürlich mit der Haupthandlung',
    ],
  },
  'var-b12-01': {
    sourceDe: 'Diese Stadt ist nicht nur ruhig, sondern auch verkehrstechnisch günstig gelegen.',
    promptDe: 'Variieren Sie den Satz, um ein Buch, einen Kurs oder einen Arbeitsplatz anhand zweier Stärken mit 〜だけでなく〜も zu loben.',
    instructionDe: 'Variieren Sie den Satz, um ein Buch, einen Kurs oder einen Arbeitsplatz anhand zweier Stärken mit 〜だけでなく〜も zu loben.',
    rubricDe: [
      'Korrekter Anschluss vor だけでなく',
      'Verwendet die additive Partikel も im zweiten Teilsatz',
    ],
  },
  'var-b21-01': {
    sourceDe: 'Während Kosten anfallen, lassen sich andererseits auch langfristige Effekte erwarten.',
    promptDe: 'Variieren Sie den Satz, um mit 一方で zwei gegensätzliche Seiten von Homeoffice oder digitalem Lernen abzuwägen.',
    instructionDe: 'Variieren Sie den Satz, um mit 一方で zwei gegensätzliche Seiten von Homeoffice oder digitalem Lernen abzuwägen.',
    rubricDe: [
      'Stellt zwei gegensätzliche Perspektiven mit 一方で ausgewogen gegenüber',
      'Hält ein einheitliches Register (einfach oder höflich) ein',
    ],
  },
  'var-b22-01': {
    sourceDe: 'Ich bitte vielmals um Entschuldigung für die Störung trotz Ihrer vielen Arbeit und danke Ihnen für Ihre Prüfung.',
    promptDe: 'Passen Sie diese geschäftliche Schlussformel an, um um eine Rückmeldung bis Freitag (金曜日までにご返信) zu bitten.',
    instructionDe: 'Passen Sie diese geschäftliche Schlussformel an, um um eine Rückmeldung bis Freitag (金曜日までにご返信) zu bitten.',
    rubricDe: [
      'Enthält eine höfliche Abfederungsfloskel (恐れ入りますが / 恐縮ですが)',
      'Verwendet eine angemessene respektvolle/bescheidene Bittformel',
    ],
  },
  'var-c11-01': {
    sourceDe: 'Statt bei bloßer Effizienzsteigerung stehen zu bleiben, sollte man die Nachhaltigkeit im Blick behalten.',
    promptDe: 'Variieren Sie den Satz zu dem Argument, dass Sprachenlernen über Prüfungsergebnisse hinaus auf echte Kommunikation abzielen sollte.',
    instructionDe: 'Variieren Sie den Satz zu dem Argument, dass Sprachenlernen über Prüfungsergebnisse hinaus auf echte Kommunikation abzielen sollte.',
    rubricDe: [
      'Verwendet にとどまらず präzise in formeller Prosa',
      'Formuliert im Hauptsatz eine schlüssige weiterführende These',
    ],
  },
  'var-c12-01': {
    sourceDe: 'Wie das regionale Gedächtnis weitergegeben wird, ist nichts anderes als eine Aufgabe für uns Heutige.',
    promptDe: 'Variieren Sie den Satz zu der Aussage, dass der Aufbau von Vertrauen im Team nichts anderes ist als täglicher aufrichtiger Dialog.',
    instructionDe: 'Variieren Sie den Satz zu der Aussage, dass der Aufbau von Vertrauen im Team nichts anderes ist als täglicher aufrichtiger Dialog.',
    rubricDe: [
      'Verwendet 〜にほかならない für eine nachdrückliche formelle Definition',
      'Nominalisiert den Teilsatz sauber vor にほかならない',
    ],
  },
};
