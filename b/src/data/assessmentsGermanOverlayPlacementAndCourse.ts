/**
 * Bunshō 3.1.1 — German Localization Overlay for Held-Out Placement & Course Assessments
 *
 * Covers 125 strictly held-out assessment items:
 * - 25 Placement Diagnostic Questions (`pl-*`, including 12 English-option reading items)
 * - 60 Course Transfer Objective Items (`ho-*`, including 19 English-option reading items)
 * - 20 Course Transfer Open Production Tasks (`ho-*-open`, `ho-*-open-2`)
 * - 20 Course Constrained Japanese Production Items (`cp-*`, including diagnostic mismatch/error reasons)
 *
 * HELD-OUT ISOLATION CONTRACT:
 * - Preserves all canonical IDs, Japanese passages/options/models, and answer indices verbatim.
 * - Explanations and model-answer translations remain gated behind post-submission state.
 */
import type { AssessmentItemGermanOverlay } from '../utils/localePacks';

export const ASSESSMENTS_GERMAN_PLACEMENT_AND_COURSE: Record<string, AssessmentItemGermanOverlay> = {
  // ==================== PLACEMENT DIAGNOSTIC (25) ====================
  'pl-g-a11': {
    promptDe: 'Markiere das direkte Objekt in einem einfachen höflichen Satz: 毎朝、りんご（　）食べます。',
    explanationDe: '「を」 markiert das direkte Objekt transitiver Verben wie 「食べます」.',
  },
  'pl-g-a1': {
    promptDe: 'Wähle die korrekte höfliche verneinte Vergangenheit: きのうはテレビを（　）。',
    explanationDe: 'Die höfliche verneinte Vergangenheit von Verben lautet 「〜ませんでした」.',
  },
  'pl-g-a21': {
    promptDe: 'Frage höflich, ob du dich setzen darfst: ここに（　）もいいですか。',
    explanationDe: 'Das Godan-Verb 「座る」 bildet die て-Form 「座って」 → 「座ってもいいですか」.',
  },
  'pl-g-a2': {
    promptDe: 'Wähle die natürliche Verbindung für zwei gleichzeitige Handlungen: 音楽を（　）、料理を作ります。',
    explanationDe: 'Verbstamm + 「ながら」 drückt zwei gleichzeitig ausgeführte Handlungen derselben Person aus.',
  },
  'pl-g-b11': {
    promptDe: 'Drücke Hörensagen aus dem Bericht eines Freundes aus: 友だちの話によると、あの映画はとても面白い（　）。',
    explanationDe: 'Grundform (「面白い」) + 「そうだ」 gibt Informationen aus einer anderen Quelle wieder.',
  },
  'pl-g-b1': {
    promptDe: 'Wähle die Form für einen absichtlich vorbereiteten Ergebniszustand: テーブルの上に資料が（　）。',
    explanationDe: 'Transitives Verb + 「てある」 beschreibt einen absichtlich im Voraus hergestellten Zustand.',
  },
  'pl-g-b12': {
    promptDe: 'Wähle den Ausdruck für einen allmählich fortschreitenden Wandel: 地域の空き家を活用する取り組みが各地に広がり（　）。',
    explanationDe: 'ます-Stamm + 「つつある」 bezeichnet einen allmählichen, gegenwärtig ablaufenden Wandel.',
  },
  'pl-g-b21': {
    promptDe: 'Weise eine pauschale Verallgemeinerung zurück: 長時間勉強すれば必ず合格できる（　）。',
    explanationDe: '「必ず〜とは限らない」 schränkt pauschale Aussagen ein („nicht unbedingt / nicht zwangsläufig“).',
  },
  'pl-g-b2': {
    promptDe: 'Wähle die passende bescheiden-höfliche Geschäftsformulierung: 確認の上、明日までに（　）。',
    explanationDe: '「ご連絡いたします」 senkt die eigene Handlung gegenüber dem Empfänger bescheiden ab (Kenjōgo).',
  },
  'pl-g-b22': {
    promptDe: 'Wähle die korrekte respektvolle Form für „wissen“ gegenüber Kunden: こちらの件はすでにご（　）でしょうか。',
    explanationDe: '「ご存じ」 ist der respektvolle Ausdruck für das Wissen des Gegenübers.',
  },
  'pl-g-c1': {
    promptDe: 'Wähle die gehobene Wendung für „gezwungen sein zu“: 予算削減により、計画の縮小（　）。',
    explanationDe: '「〜を余儀なくされる」 drückt aus, dass äußere Umstände eine unvermeidbare Maßnahme erzwingen.',
  },
  'pl-g-c11': {
    promptDe: 'Wähle den formellen Maßstabsausdruck („im Lichte der geltenden Satzung“): 現行規約（　）、本申請を適正と判断した。',
    explanationDe: '「〜に照らして」 prüft einen Sachverhalt anhand einer formellen Norm oder Vorschrift.',
  },
  'pl-g-c12': {
    promptDe: 'Wähle die abgewogene Bewertung (G389): 長期の検証に耐えたその理論は、今なお傾聴（　）。',
    explanationDe: '「傾聴に値する」 („verdient aufmerksames Gehör“) formuliert eine differenzierte Anerkennung.',
  },
  'pl-r-a11': {
    promptDe: 'An welchen Tagen geht Yamada zur Universität?',
    optionsDe: ['Montag und Mittwoch', 'Dienstag und Donnerstag', 'Jeden Tag', 'Samstag und Sonntag'],
    explanationDe: '「月曜日と水曜日」 bedeutet Montag und Mittwoch.',
  },
  'pl-r-a1': {
    promptDe: 'Wann hat dieses Geschäft geschlossen?',
    optionsDe: ['Jeden Montag', 'Jeden Sonntag', 'Nach 10 Uhr morgens', 'Jeden Dienstag'],
    explanationDe: '「毎週月曜日が休みです」 bedeutet, dass jeden Montag Ruhetag ist.',
  },
  'pl-r-a21': {
    promptDe: 'Was musst du tun, bevor du Karten offline ansehen kannst?',
    optionsDe: ['Eine monatliche Gebühr bezahlen', 'Die Daten vorab herunterladen', 'Das Telefon ausschalten', 'Die App löschen'],
    explanationDe: '「先にデータをダウンロードする必要があります」 besagt, dass die Daten zuerst heruntergeladen werden müssen.',
  },
  'pl-r-a2': {
    promptDe: 'Warum sollte man es vermeiden, erst am Nachmittag hinzugehen?',
    optionsDe: [
      'Die Bäckerei hat nachmittags geschlossen',
      'Beliebte Brotsorten sind am Nachmittag oft bereits ausverkauft',
      'Die Preise verdoppeln sich nach Mittag',
      'Der Bahnhof ist zu weit entfernt',
    ],
    explanationDe: '「売り切れていることが多いです」 besagt, dass das Lieblingsbrot nachmittags häufig schon ausverkauft ist.',
  },
  'pl-r-b11': {
    promptDe: 'Warum war der Sprecher erleichtert?',
    optionsDe: [
      'Es hat überhaupt nicht geregnet',
      'Ein Ladenbesitzer lieh ihm ein Handtuch, nachdem er durchnässt worden war',
      'Er hatte doch an seinen Regenschirm gedacht',
      'Ein Freund fuhr ihn mit dem Auto nach Hause',
    ],
    explanationDe: '「店の人がタオルを貸してくれたので本当に助かった」 erklärt die erfahrene Hilfsbereitschaft.',
  },
  'pl-r-b1': {
    promptDe: 'Wie veränderten sich die Gefühle des Verfassers im Laufe der Zeit?',
    optionsDe: [
      'Er hörte auf, weil er sich einsam fühlte',
      'Die anfängliche Unsicherheit verwandelte sich in Vorfreude, als Gleichgesinnte dazukamen',
      'Er zog es vor, für immer allein zu üben',
      'Das wöchentliche Training wurde zu anstrengend',
    ],
    explanationDe: '「最初は…不安だったが…続けていくうちに…楽しみになった」 zeichnet den Wandel von Unsicherheit zu Freude nach.',
  },
  'pl-r-b21': {
    promptDe: 'Warum wird ein schrittweiser Übergang empfohlen?',
    optionsDe: [
      'Das neue System ist langsamer als das alte',
      'Trotz höherer Geschwindigkeit bestehen noch Kompatibilitätsprobleme mit vorhandenen Daten',
      'Die Nutzer lehnten jede Schulung ab',
      'Die bestehenden Daten wurden bereits gelöscht',
    ],
    explanationDe: '「既存データとの互換性に課題が残るため」 nennt den ausdrücklichen Grund für die stufenweise Umstellung.',
  },
  'pl-r-b2': {
    promptDe: 'Welche Warnung spricht der Autor aus?',
    optionsDe: [
      'Effizienz sollte niemals gemessen werden',
      'Wer Effizienz so maßlos verfolgt, dass die Kundenbetreuung leidet, verfehlt den eigentlichen Zweck',
      'Die Situation einzelner Kunden ist geschäftlich irrelevant',
      'Effizienz steigert automatisch das Einfühlungsvermögen',
    ],
    explanationDe: '「追求するあまり…疎かになってしまっては本末転倒」 warnt davor, übertriebener Effizienz den Kernzweck zu opfern.',
  },
  'pl-r-b22': {
    promptDe: 'Was wird der Absender innerhalb dieser Woche tun?',
    optionsDe: [
      'Ein neues Vorstellungsgespräch ansetzen',
      'Die beiden angesprochenen Punkte intern beraten und einen überarbeiteten Entwurf senden',
      'Die Vereinbarung kündigen',
      'Morgen das Büro des Kunden besuchen',
    ],
    explanationDe: '「社内協議の上、今週中に改訂案をお送りいたします」 kündigt nach interner Abstimmung eine revidierte Fassung an.',
  },
  'pl-r-c11': {
    promptDe: 'Was prognostiziert der Autor, wenn unterschiedliche Grundannahmen ungeklärt bleiben?',
    optionsDe: [
      'Eine oberflächliche Einigung löst alle Spannungen dauerhaft',
      'In der Umsetzungsphase werden Konflikte unvermeidlich erneut aufbrechen',
      'Die Umsetzung wird vor dem Zeitplan abgeschlossen',
      'Beide Seiten werden die Vereinbarung vergessen',
    ],
    explanationDe: '「実行段階で再び対立が顕在化するのは避けがたい」 warnt vor dem unvermeidlichen Wiederaufbrechen des Konflikts.',
  },
  'pl-r-c1': {
    promptDe: 'Was ist laut Autor der aussagekräftigere Maßstab für institutionelle Gestaltung?',
    optionsDe: [
      'Ausschließlich reibungslose Abläufe im Normalbetrieb',
      'Nicht nur Alltagseffizienz, sondern wie flexibel im Ernstfall nachgesteuert werden kann',
      'Das vollständige Ausschließen unvorhergesehener Ereignisse',
      'Der gänzliche Verzicht auf institutionelle Planung',
    ],
    explanationDe: '「のみならず…によってこそ測られるべき」 hebt die Anpassungsfähigkeit in unvorhergesehenen Lagen hervor.',
  },
  'pl-r-c12': {
    promptDe: 'Wie kritisiert und erweitert der Autor die bisherige Forschung?',
    optionsDe: [
      'Indem er wirtschaftliche Kennzahlen vollständig verwirft',
      'Indem er eine Überbetonung wirtschaftlicher Kennzahlen rügt und fordert, sie mit nicht-wirtschaftlichen Werten zu verbinden',
      'Indem er regionale Belebung für unmöglich erklärt',
      'Indem er zustimmt, dass wirtschaftliche Kennzahlen allein ausreichen',
    ],
    explanationDe: '「経済的指標のみ…きらいがある」 kritisiert die Einseitigkeit; 「非経済的価値と相まってこそ」 verbindet beide Dimensionen.',
  },

  // ==================== COURSE OBJECTIVE ITEMS (60) ====================
  // A1.1
  'ho-a11-01': {
    promptDe: 'Wähle die passende Partikel für einen Handlungsort: 毎週、市民センターの和室（　）書道を習います。',
    explanationDe: '「で」 markiert den Ort, an dem eine Handlung (「習います」) stattfindet; 「に」 markiert statische Existenz oder ein Ziel.',
  },
  'ho-a11-02': {
    promptDe: 'Wo wird der Verfasser morgen um 10:00 Uhr sein?',
    optionsDe: ['In Osaka', 'In Konferenzraum A', 'Zu Hause', 'Am Bahnhof'],
    explanationDe: '「午前九時から十一時まで、会議室Ａにいます」 besagt, dass er von 9 bis 11 Uhr in Konferenzraum A ist.',
  },
  'ho-a11-03': {
    promptDe: 'Wähle die natürliche Zielpartikel: 土曜日に友だちと京都（　）行きます。',
    explanationDe: '「へ」 (oder 「に」) markiert das Ziel von Bewegungsverben wie 「行きます」.',
  },
  'ho-a11-04': {
    promptDe: 'Wähle die korrekte höfliche Verneinung von きれいな町です: この町はあまり（　）。',
    explanationDe: '「きれい」 ist trotz der Endung い ein な-Adjektiv; seine höfliche Verneinung lautet 「きれいではありません」.',
  },
  'ho-a11-05': {
    promptDe: 'Wähle das passende Existenzverb: テーブルの上に新しい雑誌が三冊（　）。',
    explanationDe: 'Unbelebte Gegenstände wie Zeitschriften verlangen das Existenzverb 「あります」.',
  },
  'ho-a11-06': {
    promptDe: 'Wann kannst du die Post besuchen?',
    optionsDe: ['Sonntagvormittag', 'Samstagnachmittag', 'Mittwoch um 14:00 Uhr', 'Freitag um 18:30 Uhr'],
    explanationDe: '「平日は九時から五時まで」 (werktags 9–17 Uhr) und 「土日は休み」 (Wochenende geschlossen) → Mittwoch 14:00 Uhr passt.',
  },
  // A1.2
  'ho-a12-01': {
    promptDe: 'Wähle die korrekte höfliche verneinte Vergangenheit von 忙しい (beschäftigt): 先週はあまり（　）。',
    explanationDe: 'Bei い-Adjektiven ersetzt man das auslautende 「い」 für die höfliche verneinte Vergangenheit durch 「くなかったです」.',
  },
  'ho-a12-02': {
    promptDe: 'Warum blieb der Sprecher gestern zu Hause?',
    optionsDe: ['Weil er krank war', 'Weil es geregnet hat', 'Weil der Park geschlossen war', 'Weil er eine Besprechung hatte'],
    explanationDe: '「きのうは雨が降りましたから」 nennt den Regen als Grund dafür, nicht in den Park gegangen zu sein.',
  },
  'ho-a12-03': {
    promptDe: 'Drücke den Wunsch aus, Sushi zu essen: 今晩、おすしを（　）。',
    explanationDe: 'ます-Stamm + 「たいです」 drückt den eigenen Wunsch aus, eine Handlung auszuführen.',
  },
  'ho-a12-04': {
    promptDe: 'Wähle das korrekte Vergleichsmuster: バスより電車の（　）速いです。',
    explanationDe: '「AよりBのほうが」 hebt B als den höheren Grad in einem Zweiervergleich hervor.',
  },
  'ho-a12-05': {
    promptDe: 'Verbinde morgendliche Handlungen nacheinander: 朝六時に（　）、コーヒーを飲みます。',
    explanationDe: 'Das Ichidan-Verb 「起きる」 verliert 「る」 und erhält 「て」 → 「起きて」.',
  },
  'ho-a12-06': {
    promptDe: 'Welche Reihenfolge der Aktivitäten ist für Samstagabend geplant?',
    optionsDe: ['Zuerst Abendessen, dann Kino', 'Zuerst ins Kino, danach Udon am Bahnhof essen', 'Nur Udon zum Abendessen', 'Nur ein Film am Vormittag'],
    explanationDe: '「終わってから…食べましょう」 bedeutet, nach dem Film am Bahnhof Udon zu essen.',
  },
  // A2.1
  'ho-a21-01': {
    promptDe: 'Welcher Satz bittet höflich um Erlaubnis, in einer ruhigen Ausstellung mit Blitz zu fotografieren?',
    explanationDe: '「〜てもいいですか」 bittet um Erlaubnis („Darf ich …?“), während 「てはいけません」 ein Verbot ausdrückt.',
  },
  'ho-a21-02': {
    promptDe: 'Was hat der Absender bereits erledigt?',
    optionsDe: ['Zu Mittag gegessen', 'Die Museumstickets gekauft', 'Das neue Museum besucht', 'Einen Tisch im Café reserviert'],
    explanationDe: '「チケットはもう買いました」 sagt aus, dass die Eintrittskarten bereits gekauft wurden.',
  },
  'ho-a21-03': {
    promptDe: 'Wähle die korrekte Potentialform von 読む („lesen können“): この漢字は辞書なしで（　）。',
    explanationDe: 'Bei Godan-Verben auf -む wechselt die Endung zu -め + る → 「読める」.',
  },
  'ho-a21-04': {
    promptDe: 'Drücke eine persönliche Absicht für nächsten Monat aus: 来月は北海道を一人旅する（　）です。',
    explanationDe: 'Wörterbuchform + 「つもりです」 drückt eine konkrete persönliche Absicht aus.',
  },
  'ho-a21-05': {
    promptDe: 'Formuliere eine Museumsregel („Exponate dürfen nicht berührt werden“): 展示品には絶対に（　）。',
    explanationDe: 'Verb て-Form + 「はいけません」 drückt ein klares Verbot aus.',
  },
  'ho-a21-06': {
    promptDe: 'Wo dürfen Besucher essen oder trinken?',
    optionsDe: ['Überall in der Bibliothek', 'Nur in der Lobby im Erdgeschoss', 'Nirgendwo im Gebäude', 'Nur in der Nähe der Computer'],
    explanationDe: '「飲食は一階のロビーでしかできません」 beschränkt Essen und Trinken ausschließlich auf die Lobby im 1. Stock (EG).',
  },
  // A2.2
  'ho-a22-01': {
    promptDe: 'Dein Kollege hat DIR ein Souvenir aus Kyoto geschenkt. Welches Verb entspricht der Sprecherperspektive?',
    explanationDe: '「くれる」 wird verwendet, wenn jemand dem Sprecher oder seiner Eigengruppe etwas gibt; 「あげる」 ist für den Sprecher als Empfänger ausgeschlossen.',
  },
  'ho-a22-02': {
    promptDe: 'Was ist mit der Bento-Box passiert?',
    optionsDe: [
      'Der Sprecher hat sie seiner Mutter gegeben',
      'Der Sprecher hat sie versehentlich im Zug liegen lassen',
      'Das Fundbüro am Bahnhof hat sie zubereitet',
      'Der Sprecher hat sie im Zug gegessen',
    ],
    explanationDe: '「母が作ってくれたお弁当」 (das Bento, das meine Mutter mir gemacht hat) wurde im Zug vergessen (「忘れてしまった」).',
  },
  'ho-a22-03': {
    promptDe: 'Drücke aus, etwas Neues auszuprobieren („Ich versuche, Miso-Suppe zu kochen“): 今週末、初めてみそ汁を作って（　）。',
    explanationDe: 'Verb て-Form + 「みる」 drückt aus, etwas probeweise zu tun, um das Ergebnis zu erleben.',
  },
  'ho-a22-04': {
    promptDe: 'Bette eine Ja/Nein-Frage ein: 彼女がパーティーに参加する（　）まだ聞いていません。',
    explanationDe: 'Grundform-Teilsatz + 「かどうか」 bettet eine Entscheidungsfrage („ob … oder nicht“) ein.',
  },
  'ho-a22-05': {
    promptDe: 'Drücke eine neu erworbene Fähigkeit aus: 毎日音読して、長い文も速く（　）ようになった。',
    explanationDe: 'Potentialverb + 「ようになる」 beschreibt den Erwerb einer neuen Fähigkeit.',
  },
  'ho-a22-06': {
    promptDe: 'Was hat der Verfasser bereits erledigt und was will er am Vortag tun?',
    optionsDe: [
      'Bereits geübt; erstellt die Folien erst am Vortag',
      'Die Folien im Voraus erstellt; will am Vortag einmal zur Probe üben',
      'Die Präsentation absagen',
      'Einen Freund um die Erstellung der Folien gebeten',
    ],
    explanationDe: '「作っておきました」 (im Voraus vorbereitet) und 「前日に一度練習してみるつもりです」 (will am Vortag einmal proben).',
  },
  // B1.1
  'ho-b11-01': {
    promptDe: 'Unterscheide Anschein vs. Hörensagen: 天気予報によると、今夜は雪が（　）。',
    explanationDe: '「天気予報によると」 („laut Wetterbericht“) verlangt Hörensagen-「そうだ」 nach der Grundform (「降るそうだ」), nicht Anschein am Stamm (「降りそうだ」).',
  },
  'ho-b11-02': {
    promptDe: 'Kam der Sprecher tatsächlich zu spät zur Besprechung?',
    optionsDe: [
      'Ja, er verpasste die Besprechung vollständig',
      'Nein, er wäre beinahe zu spät gekommen, erreichte aber noch den nächsten Schnellzug und kam rechtzeitig',
      'Ja, weil der Schnellzug ausfiel',
      'Der Text nennt das Ergebnis nicht',
    ],
    explanationDe: '「遅れそうになった」 („wäre fast zu spät gekommen“) wird durch 「次の急行に乗れたので間に合った」 („kam rechtzeitig an“) aufgelöst.',
  },
  'ho-b11-03': {
    promptDe: 'Unterscheide Finalsätze („damit man es auch hinten hört“): 後ろの席にも聞こえる（　）、マイクを使ってください。',
    explanationDe: 'Das nicht-intentionale Wahrnehmungsverb 「聞こえる」 verlangt 「〜ように」 (nicht 「ために」).',
  },
  'ho-b11-04': {
    promptDe: 'Wähle das korrekte Kausativ-Passiv („wurde zum Aufräumen gezwungen“): 子どものころ、毎週兄に部屋を（　）。',
    explanationDe: '「する」 bildet das Kausativ-Passiv 「させられる」 → 「掃除させられた」.',
  },
  'ho-b11-05': {
    promptDe: 'Drücke starke logische Unmöglichkeit aus („kann unmöglich zu spät sein“): 彼は一時間前に家を出たのだから、遅れる（　）。',
    explanationDe: '「〜はずがない」 schließt eine Möglichkeit aus logischen Gründen entschieden aus.',
  },
  'ho-b11-06': {
    promptDe: 'Was ist laut Mitteilung noch nicht endgültig entschieden?',
    optionsDe: [
      'Ob Gleitzeit überhaupt eingeführt wird',
      'Wie die Kernarbeitszeit gehandhabt wird',
      'Wann der nächste Monat beginnt',
      'Ob Mitarbeitende Meinungen eingereicht haben',
    ],
    explanationDe: '「コアタイムの運用についてはまだ調整中らしい」 zeigt, dass die Ausgestaltung der Kernarbeitszeit noch abgestimmt wird.',
  },
  // B1.2
  'ho-b12-01': {
    promptDe: 'Du betrittst einen Konferenzraum und siehst Stühle absichtlich für Gäste bereitgestellt: 会議室にいすがきれいに（　）。',
    explanationDe: 'Transitives Verb + 「てある」 (「並べてある」) beschreibt einen von jemandem gezielt vorbereiteten Zustand.',
  },
  'ho-b12-02': {
    promptDe: 'Welcher Nominalisierer ist vor dem Wahrnehmungsverb 聞こえる erforderlich? 隣の部屋からピアノを弾く（　）が聞こえる。',
    explanationDe: 'Verben direkter Sinneswahrnehmung (「見る・聞く・聞こえる」) verlangen 「の」 statt des abstrakten 「こと」.',
  },
  'ho-b12-03': {
    promptDe: 'Drücke eine unerwünschte wiederkehrende Tendenz aus: 一人暮らしを始めると、どうしても外食が増え（　）。',
    explanationDe: 'ます-Stamm + 「がちだ」 bezeichnet eine unerwünschte Neigung, die leicht immer wieder auftritt.',
  },
  'ho-b12-04': {
    promptDe: 'Drücke aus, eine schwierige Aufgabe vollständig bis zum Ende durchzuziehen (G185): 困難な交渉だったが、最後までやり（　）。',
    explanationDe: '「やり切る」 (ます-Stamm + 「切る」, G185) bedeutet, eine anspruchsvolle Aufgabe restlos zu Ende zu führen.',
  },
  'ho-b12-05': {
    promptDe: 'Wähle die korrekte Form für kontrafaktisches Bedauern: 傘を持って出れば（　）。駅でずぶ濡れになった。',
    explanationDe: '「〜ばよかった」 drückt Bedauern über eine unterlassene Handlung in der Vergangenheit aus.',
  },
  'ho-b12-06': {
    promptDe: 'Welche pragmatische Schlussfolgerung schlägt der Kolumnist vor?',
    optionsDe: [
      'Gedruckte Bücher vollständig abschaffen',
      'E-Books für ernsthaftes Lernen verbieten',
      'E-Books und gedruckte Bücher je nach Einsatzzweck gezielt kombinieren',
      'Jedes E-Book ausdrucken',
    ],
    explanationDe: '「用途によって使い分けるのが現実的ではないだろうか」 empfiehlt den zweckabhängigen Einsatz beider Medien.',
  },
  // B2.1
  'ho-b21-01': {
    promptDe: 'Wähle den treffenden Ausdruck, um eine Verallgemeinerung zurückzuweisen („Teure Dinge sind nicht zwangsläufig hochwertig“): 高いものが必ずしも品質が良い（　）。',
    explanationDe: '「必ずしも〜とは限らない」 schränkt pauschale Aussagen präzise ein („nicht zwangsläufig“).',
  },
  'ho-b21-02': {
    promptDe: 'Welche Haltung nimmt der Autor gegenüber dem neuen Vorschlag ein?',
    optionsDe: [
      'Bedingungslose Zustimmung wegen der Kostenersparnis',
      'Er erkennt Kostenvorteile an, warnt aber vor sinkender Produktivität, wenn die Mehrbelastung im Betrieb ignoriert wird',
      'Er behauptet, der Vorschlag spare überhaupt kein Geld',
      'Er erklärt, der Vorschlag sei bereits gescheitert',
    ],
    explanationDe: '「利点があるものの」 räumt den Vorteil ein, während 「落ちかねない」 vor einem ernsten Produktivitätsrisiko warnt.',
  },
  'ho-b21-03': {
    promptDe: 'Wähle die vorsichtige doppelte Verneinung (G228) im Sinne von „unter Bedingungen nicht unmöglich“: 人手を増やせば、来週までに終わらせ（　）。',
    explanationDe: '「〜ないことはない」 (G228) drückt eine eingeschränkte Möglichkeit aus („es ist nicht unmöglich“).',
  },
  'ho-b21-04': {
    promptDe: 'Lehne eine Anfrage wegen der Vorschriften höflich ab: 大変恐れ入りますが、規定外のご対応はいたし（　）。',
    explanationDe: '「いたしかねます」 lehnt eine Anfrage aus Regel- oder Positionsgründen formell und höflich ab.',
  },
  'ho-b21-05': {
    promptDe: 'Modifiziere ein Nomen mit dem formellen Lokativ において: 災害時（　）迅速な情報共有が命を救う。',
    explanationDe: 'Vor einer Nominalgruppe steht in formeller Schriftsprache die attributive Form 「〜における」.',
  },
  'ho-b21-06': {
    promptDe: 'Welches Risiko benennt der Leitartikel?',
    optionsDe: [
      'Arbeitssparende Werkzeuge funktionieren niemals',
      'Übertriebene Automatisierung im Kundenkontakt könnte langjährige Kunden vertreiben',
      'Langjährige Kunden bevorzugen rein mechanische Antworten',
      'Effizienz und menschliche Wärme sind identisch',
    ],
    explanationDe: '「進めるあまり…顧客離れを招きかねない」 warnt, dass maßlose Automatisierung treue Kunden verprellen könnte.',
  },
  // B2.2
  'ho-b22-01': {
    promptDe: 'Du möchtest einem Kunden per E-Mail schreiben: „Ich habe die von Ihnen gesandten Unterlagen eingesehen.“ Welche Formulierung ist korrekt?',
    explanationDe: '「拝見いたしました」 senkt das eigene Lesen bescheiden ab (Kenjōgo); 「ご覧になる」 erhöht hingegen die Handlung des Gegenübers.',
  },
  'ho-b22-02': {
    promptDe: 'Wozu verpflichtet sich der Absender bis nächsten Dienstag?',
    optionsDe: [
      'Das Projekt abzubrechen',
      'Nach Abstimmung mit den zuständigen Abteilungen eine formelle Antwort zu geben',
      'Den Besprechungstermin einseitig zu verlegen',
      'Dem Kunden eine Rechnung zu schicken',
    ],
    explanationDe: '「関係部署との調整を踏まえた上で…ご回答申し上げます」 sagt eine Rückmeldung nach interner Abstimmung zu.',
  },
  'ho-b22-03': {
    promptDe: 'Wähle die korrekte respektvolle Form für 来る beim Empfang eines Ehrengasts: 遠方より（　）いただき、誠にありがとうございます。',
    explanationDe: '「お越しいただく」 würdigt das Kommen des Gastes respektvoll.',
  },
  'ho-b22-04': {
    promptDe: 'Drücke unmittelbare Abfolge aus („sobald die Prüfung abgeschlossen ist“): 入金が確認でき（　）、商品を発送いたします。',
    explanationDe: 'ます-Stamm + 「次第」 bedeutet formell „sobald … abgeschlossen ist“.',
  },
  'ho-b22-05': {
    promptDe: 'Vollende die nachdrückliche formelle These: この改革の成否は、現場の主体性に掛かっていると言わざるを得ず、単なる形式変更（　）。',
    explanationDe: '「にとどまるべきではない」 („darf nicht bei bloßen … stehen bleiben“) passt exakt zum formellen Gutachtenstil.',
  },
  'ho-b22-06': {
    promptDe: 'Unter welcher Bedingung gilt eine Ausnahme von der 10-Tage-Kündigungsfrist?',
    optionsDe: [
      'Immer wenn ein Nutzer telefonisch anfragt',
      'Wenn eine Systemstörung den Abschluss des Verfahrens verhinderte',
      'An gesetzlichen Feiertagen',
      'Es gibt unter keinen Umständen Ausnahmen',
    ],
    explanationDe: '「ただし…システム障害により手続きが不能であった場合はこの限りではない」 formuliert die einzige ausdrückliche Ausnahme.',
  },
  // C1.1
  'ho-c11-01': {
    promptDe: 'Wähle die formelle Wendung für „nicht bloß X, sondern bis hin zu Y“: 今回の改革は業務効率の向上（　）、組織文化そのものの見直しを迫るものだ。',
    explanationDe: '「〜にとどまらず」 („nicht auf X beschränkt“) verbindet sich treffend mit weitreichenden organisatorischen Folgen.',
  },
  'ho-c11-02': {
    promptDe: 'Welche unausgesprochene Prämisse liegt der Kritik des Autors zugrunde?',
    optionsDe: [
      'Statistische Durchschnittswerte sind vollständig erfunden',
      'Echter politischer Erfolg muss neben Gesamtdurchschnitten auch regionale Ausgewogenheit berücksichtigen',
      'Regionale Unterschiede sind bereits verschwunden',
      'Zahlen sollten überhaupt nicht mehr erhoben werden',
    ],
    explanationDe: 'Durch den Kontrast zwischen verbessertem Durchschnitt und wachsenden regionalen Gefällen setzt der Autor regionale Gerechtigkeit als Erfolgsbedingung voraus.',
  },
  'ho-c11-03': {
    promptDe: 'Wähle die Wendung für „selbst wenn man X versucht, nützt es nichts“: 表面的な数値だけを取り繕っ（　）、構造的な赤字は解消されない。',
    explanationDe: '「〜たところで」 räumt eine Maßnahme hypothetisch ein und erklärt sie zugleich für wirkungslos.',
  },
  'ho-c11-04': {
    promptDe: 'Prüfe einen Sachverhalt anhand früherer Rechtsprechung: 過去の判例（　）、本件の妥当性を慎重に検証する。',
    explanationDe: '「〜に照らして」 misst einen Fall an einer formellen Norm oder an Präzedenzfällen.',
  },
  'ho-c11-05': {
    promptDe: 'Löse die schriftsprachliche Verweisstruktur: 短期施策と長期投資は補完関係にある。前者が即効性を担う一方、（　）が持続的基盤を築く。',
    explanationDe: '「後者」 („Letzteres“) bildet das exakte schriftsprachliche Gegenstück zu 「前者」 („Ersteres“).',
  },
  'ho-c11-06': {
    promptDe: 'Welchen methodischen Mangel kritisiert der Rezensent?',
    optionsDe: [
      'Das Buch verwendet zu viele ländliche Beispiele',
      'Es verallgemeinert landesweite Trends allein auf Basis städtischer Fallbeispiele',
      'Sein Schreibstil ist völlig unlesbar',
      'Es vermeidet jegliche Aussage',
    ],
    explanationDe: '「都市部の事例のみに依拠して全国的傾向を断じるきらいがある」 benennt die Überverallgemeinerung aus rein städtischen Daten.',
  },
  // C1.2
  'ho-c12-01': {
    promptDe: 'Wähle die abgewogene Einschränkung („trotz Mängeln lässt es sich kaum als Fehlschlag bezeichnen“): 課題は残るものの、今回の試みが失敗だった（　）。',
    explanationDe: '「〜とまでは言えない」 erkennt Defizite an, weist aber eine extreme Bewertung zurück.',
  },
  'ho-c12-02': {
    promptDe: 'Wie führt der Text die Positionen von Sprecher A und Sprecher B zusammen?',
    optionsDe: [
      'Er weist Sprecher Bs Bedenken als unbegründet zurück',
      'Er zeigt, dass beide trotz scheinbaren Gegensatzes darin übereinstimmen, dass Umschulungsinvestitionen im Übergang unverzichtbar sind',
      'Er behauptet, weder Automatisierung noch Umschulung seien wichtig',
      'Er unterstellt beiden Ablehnung von Produktivitätsgewinnen',
    ],
    explanationDe: '「一見対立しているようだが…点では一致している」 legt die gemeinsame Basis hinter unterschiedlichen Schwerpunkten frei.',
  },
  'ho-c12-03': {
    promptDe: 'Wähle die differenzierte Wertung (G389) für „einer eingehenden Prüfung würdig“: 現場の知見に基づくその提言は、十分な検討（　）。',
    explanationDe: '「〜に値する」 (G389) bewertet einen Vorschlag als aufrichtige Aufmerksamkeit oder Prüfung wert.',
  },
  'ho-c12-04': {
    promptDe: 'Wähle den literarischen Vergleich (G405): 長い沈黙を破る（　）、遠くで鐘の音が響いた。',
    explanationDe: '「〜かのごとく」 (G405) drückt einen gehobenen literarischen Vergleich („als ob“) aus.',
  },
  'ho-c12-05': {
    promptDe: 'Wähle die angemessene wissenschaftliche Zurückhaltung für empirische Befunde: 本分析の結果は、学習頻度と定着率の間に有意な関係があることを（　）。',
    explanationDe: '「〜を示唆する」 („deutet darauf hin / legt nahe“) berichtet empirische Zusammenhänge ohne unzulässige Überbehauptung.',
  },
  'ho-c12-06': {
    promptDe: 'Warum kombinierten die Forschenden quantitative Daten mit qualitativen Interviews?',
    optionsDe: [
      'Weil quantitative Daten nicht verfügbar waren',
      'Angesichts der Grenzen einzelner Kennzahlen, um Praxisprobleme sichtbar zu machen, die in bloßen Zahlen nicht hervortreten',
      'Um jede qualitative Forschung durch Zahlen zu ersetzen',
      'Um den Fragebogen zu verkürzen',
    ],
    explanationDe: '「従来評価の限界に鑑み…数値には表れにくい運用上の課題が明らかになった」 begründet den Mixed-Methods-Ansatz.',
  },

  // ==================== COURSE OPEN PRODUCTION TASKS (20) ====================
  'ho-a11-open': {
    promptDe: 'Schreibe 2 höfliche Sätze, in denen du dich vorstellst und angibst, wo du gewöhnlich lernst oder arbeitest.',
    constraintsDe: 'Verwende höflichen ます/です-Stil und die korrekte Handlungsort-Partikel 「で」.',
    rubricCriteriaDe: [
      'Verwendet durchgehend höfliche です-/ます-Endungen',
      'Nutzt 「は」 für das Thema und 「で」 für den Handlungsort',
      'Erfüllt beide Aufgabenteile (Vorstellung und Lern-/Arbeitsort)',
    ],
    modelAnswerDe: 'Freut mich, ich bin Kim. Jeden Tag lerne ich im Café Japanisch.',
  },
  'ho-a11-open-2': {
    promptDe: 'Beschreibe 2 Dinge in deinem Zimmer oder auf deinem Schreibtisch mit あります / います und Ortsangaben (上・下・中・隣).',
    constraintsDe: 'Verwende 「に」 für den Standort und 「が」 vor 「あります／います」.',
    rubricCriteriaDe: [
      'Nutzt 「に」 für den Ort und 「が」 für das vorhandene Objekt',
      'Wählt 「あります」 für Unbelebtes (oder 「います」 für Lebewesen)',
      'Klare, höfliche です-/ます-Endungen',
    ],
    modelAnswerDe: 'Auf dem Schreibtisch steht ein Laptop. Neben dem Stuhl liegt eine kleine Tasche.',
  },
  'ho-a12-open': {
    promptDe: 'Beschreibe ein Restaurant oder einen Ort, den du kürzlich besucht hast, mit mindestens einem い-Adjektiv und einem な-Adjektiv.',
    constraintsDe: 'Höfliches Register und korrekte Nomenmodifikation (「な」 vor dem Nomen bei な-Adjektiven).',
    rubricCriteriaDe: [
      'Beugt Verb und Adjektiv korrekt in der Vergangenheit',
      'Setzt 「な」 zwischen な-Adjektiv und Nomen',
      'Klare, natürliche Satzstruktur auf A1.2-Niveau',
    ],
    modelAnswerDe: 'Letzte Woche war ich in einem ruhigen Restaurant vor dem Bahnhof. Das Essen war sehr lecker.',
  },
  'ho-a12-open-2': {
    promptDe: 'Vergleiche zwei Jahreszeiten, Speisen oder Getränke und begründe kurz, was du lieber magst.',
    constraintsDe: 'Verwende 「〜のほうが」 und eine einfache Begründung mit 「から」.',
    rubricCriteriaDe: [
      'Setzt 「AよりBのほうが」 korrekt ein',
      'Verbindet den Grund natürlich mit 「から」',
      'Korrekte höfliche Adjektivformen auf A1.2-Niveau',
    ],
    modelAnswerDe: 'Ich mag den Herbst lieber als den Sommer. Weil es kühl ist, kann man angenehm spazieren gehen.',
  },
  'ho-a21-open': {
    promptDe: 'Schreibe eine kurze Nachricht, in der du eine befreundete Person am Wochenende zu einer Aktivität einlädst und fragst, ob sie kommen kann.',
    constraintsDe: 'Baue eine て-Form-Abfolge oder eine Einladung mit 「〜ませんか」 ein.',
    rubricCriteriaDe: [
      'Verwendet eine natürliche Einladungsform (「〜ませんか」)',
      'Bildet て-Form-Reihung oder Potentialverb korrekt',
      'Trifft den freundlich-höflichen Ton einer Nachricht',
    ],
    modelAnswerDe: 'Wollen wir diesen Sonntag erst im Park spazieren gehen und danach Kaffee trinken? Kannst du um 14 Uhr kommen?',
  },
  'ho-a21-open-2': {
    promptDe: 'Beschreibe eine Erfahrung, die du bereits gemacht hast, und etwas, das du dieses Jahr vorhast.',
    constraintsDe: 'Verwende 「〜たことがある」 sowie 「〜つもりだ」 oder 「〜ようと思う」.',
    rubricCriteriaDe: [
      'Verwendet 「Verb た-Form + ことがある」 korrekt',
      'Verwendet 「Verb Grundform + つもりだ」 oder Volitional + 「と思う」 korrekt',
      'Hält durchgängig höfliches oder neutrales Register ein',
    ],
    modelAnswerDe: 'Letztes Jahr war ich zum ersten Mal in Kyoto. Dieses Jahr habe ich vor, nach Kanazawa zu reisen.',
  },
  'ho-a22-open': {
    promptDe: 'Ein Freund sagt, er könne in letzter Zeit schlecht schlafen. Gib ihm einen praktischen Rat mit kurzer Begründung.',
    constraintsDe: 'Verwende 「〜ほうがいい」 und 「から」 oder 「ので」.',
    rubricCriteriaDe: [
      'Bildet 「〜ほうがいい」 korrekt mit der Grundform des Verbs',
      'Verknüpft die Begründung natürlich mit 「ので」 oder 「から」',
      'Angemessener, wohlwollender Tonfall',
    ],
    modelAnswerDe: 'Vor dem Schlafengehen solltest du lieber nicht aufs Handy schauen. Da die Augen müde werden, probiere doch warmen Tee.',
  },
  'ho-a22-open-2': {
    promptDe: 'Beschreibe einen Lieblingsgegenstand oder -ort mit einem Relativsatz (z. B. „das Buch, das ich letzte Woche gekauft habe“) und erkläre, warum er dir wichtig ist.',
    constraintsDe: 'Verwende einen Relativsatz in der Grundform und 「が」 (nicht 「は」) für das innere Subjekt.',
    rubricCriteriaDe: [
      'Grundform modifiziert das Nomen direkt ohne の/な-Fehler',
      'Nutzt 「が」 im Relativsatz und ggf. die Perspektive von 「くれる」',
      'Natürlicher Begründungszusammenhang mit 「ので」 oder 「から」',
    ],
    modelAnswerDe: 'Das ist eine Tasse, die meine ältere Schwester mir zum Geburtstag geschenkt hat. Weil sie leicht und handlich ist, benutze ich sie jeden Morgen.',
  },
  'ho-b11-open': {
    promptDe: 'Beschreibe in 2–3 Sätzen ein unerwartetes Missgeschick mit Passiv oder 「〜てしまう」.',
    constraintsDe: 'Stelle die Betroffenheitsperspektive und das Ergebnis klar dar.',
    rubricCriteriaDe: [
      'Korrekte Bildung von indirektem Passiv oder 「〜てしまう」',
      'Schlüssiger zeitlicher Ablauf',
      'Einheitliches Register (Grund- oder Höflichkeitsform) im gesamten Text',
    ],
    modelAnswerDe: 'Als ich gestern ohne Schirm aus dem Haus ging, geriet ich plötzlich in starken Regen. Ich rannte zum Bahnhof, doch meine Kleidung wurde völlig durchnässt.',
  },
  'ho-b11-open-2': {
    promptDe: 'Erkläre eine eigene Lern- oder Gesundheitsgewohnheit, die du dir vorgenommen hast, und nenne das Ziel dahinter.',
    constraintsDe: 'Verwende 「〜ことにしている／〜ようにしている」 sowie 「〜ために」 oder 「〜ように」.',
    rubricCriteriaDe: [
      'Unterscheidet 「ために」 (willentlich) von 「ように」 (Potential/nicht-willentlich)',
      'Bildet 「〜ことにしている」 oder 「〜ようにしている」 korrekt',
      'Klare Ziel-Gewohnheit-Verknüpfung',
    ],
    modelAnswerDe: 'Damit ich lange Texte mühelos lesen kann, habe ich es mir zur Regel gemacht, jeden Abend vor dem Schlafen zehn Minuten lang einen Artikel zu lesen.',
  },
  'ho-b12-open': {
    promptDe: 'Formuliere eine kurze Stellungnahme zu Homeoffice oder Fernstudium mit einem Vorteil und einem Nachteil.',
    constraintsDe: 'Verwende einen kontrastierenden Konnektor wie 「一方で」 oder 「ながらも」.',
    rubricCriteriaDe: [
      'Wägt beide Seiten mit 「一方で／ながらも／けれど」 aus',
      'Korrekte Verb- und Adjektivmodifikation',
      'Schlüssige Einbettung der eigenen Meinung',
    ],
    modelAnswerDe: 'Während Homeoffice die Pendelzeit verkürzt, bringt es meiner Ansicht nach auch die Herausforderung mit sich, dass man sich schwerer zwanglos mit Kollegen beraten kann.',
  },
  'ho-b12-open-2': {
    promptDe: 'Beschreibe in 2–3 Sätzen eine Veränderung in deiner Stadt oder deinem Alltag und teile einen Wunsch oder ein Bedauern dazu.',
    constraintsDe: 'Verwende 「〜つつある」 oder 「〜がちだ」 sowie 「〜おかげで／〜せいで」 oder 「〜ばよかった」.',
    rubricCriteriaDe: [
      'Setzt B1.2-Aspekt- oder Tendenzgrammatik natürlich ein',
      'Verbindet sachliche Beobachtung mit persönlicher Einschätzung',
      'Registerkonsistenz und korrekte Beugung',
    ],
    modelAnswerDe: 'Bargeldloses Bezahlen breitet sich rapide aus. So bequem das ist, gerate ich andererseits in kleinen Geschäften, die nur Bargeld annehmen, leicht ins Stocken.',
  },
  'ho-b21-open': {
    promptDe: 'Antworte höflich und differenziert auf die pauschale Behauptung: „Übersetzungstools machen Fremdsprachenlernen überflüssig.“',
    constraintsDe: 'Nutze mindestens eine B2-Relativierung (「〜わけではない／〜とは限らない／〜からといって」).',
    rubricCriteriaDe: [
      'Setzt B2-Einschränkungsmuster präzise ein',
      'Vermeidet Schwarz-Weiß-Aussagen bei klarer eigener These',
      'Natürliche formelle/erörternde Textkohäsion',
    ],
    modelAnswerDe: 'Nur weil Übersetzungswerkzeuge praktisch geworden sind, heißt das nicht, dass Sprachenlernen überflüssig wird. Feine Nuancen und Vertrauen entstehen nämlich erst im unmittelbaren Gespräch.',
  },
  'ho-b21-open-2': {
    promptDe: 'Verfasse eine diplomatische Nachricht, in der du eine Zusatzaufgabe wegen einer laufenden Frist ablehnst und eine Alternative anbietest.',
    constraintsDe: 'Verwende 「〜かねる」 oder 「〜わけにはいかない」 zusammen mit einer abfedernden Höflichkeitsfloskel.',
    rubricCriteriaDe: [
      'Nutzt indirekte Ablehnung (「〜かねる／〜わけにはいかない」) treffend',
      'Verbindet Höflichkeitsfloskel mit konstruktivem Alternativvorschlag',
      'Professioneller, respektvoller Umgangston',
    ],
    modelAnswerDe: 'Es tut mir sehr leid, aber da sich diese Woche Fristen eines anderen Projekts überschneiden, kann ich dies heute leider nicht übernehmen. Ab kommenden Dienstag stehe ich Ihnen jedoch gern zur Verfügung.',
  },
  'ho-b22-open': {
    promptDe: 'Formuliere diese informelle Nachricht in einen höflichen Geschäfts-E-Mail-Satz um: 「明日の打ち合わせ、三時からに変更してもいい？」',
    constraintsDe: 'Verwende eine angemessene formelle Bitte (「〜ていただけますでしょうか／〜させていただいてもよろしいでしょうか」).',
    rubricCriteriaDe: [
      'Erhöht Kunden/Empfänger korrekt und senkt eigene Bitte ab',
      'Bewahrt alle Fakten exakt (morgige Besprechung → 15:00 Uhr)',
      'Wahrt durchgängiges Geschäfts-E-Mail-Register',
    ],
    modelAnswerDe: 'Ich bitte vielmals um Entschuldigung für die Umstände, aber wäre es in Ordnung, die morgige Besprechung auf 15:00 Uhr zu verlegen?',
  },
  'ho-b22-open-2': {
    promptDe: 'Schreibe diese mündliche Äußerung in formellen Berichtsstil (である-Stil) um: 「みんなに聞いたら、この手順はわかりにくいっていう意見がすごく多かったよ。」',
    constraintsDe: 'Nutze den である-Stil, formellen Wortschatz (「調査・指摘・多数」) und keine Umgangssprache.',
    rubricCriteriaDe: [
      'Entfernt sämtliche Umgangssprache (「っていう・すごく・よ」)',
      'Verwendet korrekte Schriftsprache (「である／実施した結果／指摘」)',
      'Bewahrt den ursprünglichen Inhalt unverfälscht',
    ],
    modelAnswerDe: 'Als Ergebnis einer Befragung der Beteiligten gingen zahlreiche Hinweise ein, dass das derzeitige Verfahren schwer verständlich sei.',
  },
  'ho-c11-open': {
    promptDe: 'Formuliere diesen schriftsprachlichen Satz in klares, neutrales Japanisch um, ohne seine Einschränkung zu verlieren: 「従来の枠組みを踏襲するだけでは、変化の激しい市場環境に対応し得ないと言わざるを得ない。」',
    constraintsDe: 'Bewahre sowohl die Bedingung („bloßes Fortführen alter Rahmen“) als auch die abgewogene Notwendigkeit.',
    rubricCriteriaDe: [
      'Bewahrt Kernaussage und Geltungsbereich genau',
      'Überträgt gehobene Wendungen (「踏襲・得ない・ざるを得ない」) geschmeidig in klare neutrale Prosa',
      'Verzerrt den Gewissheitsgrad des Sprechers nicht',
    ],
    modelAnswerDe: 'Man kann sagen, dass man allein durch das unveränderte Fortführen bisheriger Methoden einem sich rasch wandelnden Markt nicht gerecht werden kann.',
  },
  'ho-c11-open-2': {
    promptDe: 'Schreibe eine 2–3 Sätze lange kritische Erwiderung auf das Argument, höhere Testergebnisse allein bewiesen Bildungserfolg.',
    constraintsDe: 'Verwende mindestens eine C1.1-Struktur (「〜に過ぎない／〜にとどまらず／〜きらいがある」).',
    rubricCriteriaDe: [
      'Setzt C1.1-Umfangs- oder Haltungsgrammatik korrekt ein',
      'Legt die unausgesprochene Prämisse sachlich ohne Zuspitzung offen',
      'Kohärentes, gehobenes Essay-Register',
    ],
    modelAnswerDe: 'Testergebnisse sind lediglich ein Indikator für eine einzelne Facette von Leistung; allein anhand ihrer über den gesamten Bildungserfolg zu urteilen, ist voreilig. Man sollte den Blick nicht nur auf schwer messbare Kompetenzen wie Denken und Zusammenarbeit richten, sondern auch auf den Erhalt der Lernmotivation.',
  },
  'ho-c12-open': {
    promptDe: 'Verfasse eine 3-Satz-Synthese, die zwei Sichtweisen auf wachsenden Städtetourismus gegenüberstellt und mit einer abgewogenen Empfehlung schließt.',
    constraintsDe: 'Trenne zugeschriebene Meinungen klar vom eigenen Fazit; nutze vorsichtige Abschwächung (「〜とも言い難い／〜を踏まえると」).',
    rubricCriteriaDe: [
      'Schreibt widerstreitende Positionen präzise und unvermischt zu',
      'Vertritt eine abgewogene Position statt unbelegter Absolutheit',
      'Wahrt durchgehend publikationsreife formelle Prosa',
    ],
    modelAnswerDe: 'Während einerseits betont wird, dass steigende Touristenzahlen die lokale Wirtschaft beleben, bleiben andererseits Sorgen über die Belastung des Wohnumfelds der Anwohner stark. Unter Berücksichtigung beider Perspektiven lässt sich ein bloßes Ausweiten der Besucherzahlen kaum als nachhaltig bezeichnen. Ratsam ist es, die Aufnahmestruktur auszubauen und zugleich Maßnahmen zur räumlichen Entzerrung des Tourismus voranzutreiben.',
  },
  'ho-c12-open-2': {
    promptDe: 'Vermittle dieselbe Nachricht („Der Start verzögert sich zur Sicherheitsprüfung um zwei Wochen“) in ZWEI Registern: (1) knappe Kollegen-Notiz und (2) offizielle Kundenmitteilung.',
    constraintsDe: 'Halte die Fakten exakt deckungsgleich und wechsle das Register sauber zwischen beiden Fassungen.',
    rubricCriteriaDe: [
      'Bewahrt alle Kernfakten (2 Wochen Verzögerung wegen Sicherheitsprüfung)',
      'Zeigt klaren, authentischen Kontrast zwischen kollegial-höflichem und externem Keigo-Register',
      'Keine Rollenverwechslung bei der Höflichkeitssprache',
    ],
    modelAnswerDe: '[Kollegen] Wegen der Sicherheitsprüfung verschiebt sich der Start um zwei Wochen. Einzelheiten folgen in Kürze. [Kunden] Wir danken Ihnen herzlich für Ihr fortwährendes Vertrauen. Um eine lückenlose Sicherheitsprüfung zu gewährleisten, sehen wir uns leider veranlasst, den Starttermin um zwei Wochen zu verschieben.',
  },

  // ==================== COURSE CONSTRAINED PRODUCTION (20) ====================
  'cp-a11-01': {
    promptDe: 'Übersetze ins höfliche Japanisch (です／ます): „Neben der Post gibt es eine Bäckerei.“ (Verwende 郵便局のとなりに / パン屋 / あります)',
    constraintsDe: 'Verwende höfliche ます-Form, die Ortspartikel 「に」 und das Existenzverb 「あります」 für Unbelebtes.',
    explanationDe: 'Statische Existenz wird mit 「Ort に Subjekt が あります」 (oder topikalisiert 「Subjekt は Ort に あります」) gebildet.',
    constraintMismatchReasonsDe: [
      'Verwendet die Grundform (ある) statt der geforderten höflichen Form (あります).',
      'Verwendet die Grundform (ある) statt der geforderten höflichen Form (あります).',
    ],
    knownErrorReasonsDe: [
      'Bei Existenzverben steht für statische Orte 「に」 (nicht 「で」).',
      'Eine Bäckerei ist unbelebt und verlangt 「あります」, nicht 「います」.',
    ],
  },
  'cp-a11-02': {
    promptDe: 'Übersetze ins höfliche Japanisch: „Ich trinke im Café Kräutertee.“ (Verwende カフェ / ハーブティー / 飲みます)',
    constraintsDe: 'Nutze die Handlungsort-Partikel 「で」, die Objektpartikel 「を」 und das höfliche 「飲みます」.',
    explanationDe: 'Der Handlungsort nimmt 「で」 (「カフェで」), das direkte Objekt 「を」 (「ハーブティーを飲みます」).',
    constraintMismatchReasonsDe: [
      'Verwendet die Grundform (飲む) statt des geforderten höflichen 「飲みます」.',
    ],
    knownErrorReasonsDe: [
      'Für einen Handlungsort ist 「で」 erforderlich, nicht 「に」.',
      'Das direkte Objekt von 「飲みます」 nimmt 「を」, nicht 「が」.',
    ],
  },
  'cp-a12-01': {
    promptDe: 'Bilde die höfliche verneinte Vergangenheit: „Der Küstenweg war nicht kalt.“ (Verwende 海辺の道は / 寒い)',
    constraintsDe: 'Verwende die höfliche verneinte Vergangenheit des い-Adjektivs (〜くなかったです / 〜くありませんでした).',
    explanationDe: 'Streiche 「い」 und hänge 「くなかったです」 oder 「くありませんでした」 an.',
    constraintMismatchReasonsDe: [
      'Die höfliche Endung (です / ありませんでした) fehlt.',
    ],
    knownErrorReasonsDe: [
      'Die Polarität ist umgekehrt: 「寒かったです」 bedeutet „war kalt“ (bejaht).',
      'い-Adjektive werden mit 「〜くなかったです」 verneint, niemals mit 「寒いじゃありませんでした」.',
    ],
  },
  'cp-a12-02': {
    promptDe: 'Übersetze ins höfliche Japanisch: „Der Herbst ist kühler als der Sommer.“ (Verwende 夏 / 秋 / 涼しい)',
    constraintsDe: 'Verwende das Vergleichsmuster 「AよりBのほうが + Adjektiv + です」.',
    explanationDe: 'Sowohl 「夏より秋のほうが涼しいです」 als auch 「秋のほうが夏より涼しいです」 sind korrekte Wortstellungen.',
    constraintMismatchReasonsDe: [
      'Grundform verwendet; höfliches 「です」 war vorgegeben.',
    ],
    knownErrorReasonsDe: [
      'Die Vergleichsrichtung ist umgekehrt (besagt, der Sommer sei kühler als der Herbst).',
    ],
  },
  'cp-a21-01': {
    promptDe: 'Formuliere eine höfliche Regel: „Man darf die Keramik nicht berühren.“ (Verwende 陶器に / 触る)',
    constraintsDe: 'Verwende die Godan-て-Form von 「触る」 (触って) + 「はいけません」.',
    explanationDe: 'Das Godan-Verb 「触る」 bildet 「触って」 + 「はいけません」 für höfliche Verbote.',
    constraintMismatchReasonsDe: [
      'Verwendet die Grundform 「いけない」 statt des höflichen 「いけません」.',
    ],
    knownErrorReasonsDe: [
      'Bedeutung umgekehrt: drückt Erlaubnis statt Verbot aus.',
      '「触る」 ist ein Godan-Verb, daher braucht die て-Form das kleine っ: 「触って」.',
    ],
  },
  'cp-a21-02': {
    promptDe: 'Formuliere höflich: „Ich habe den Fuji einmal bestiegen.“ (Verwende 富士山に / 一度 / 登る)',
    constraintsDe: 'Verwende die た-Form von 「登る」 (登った) + 「ことがあります」.',
    explanationDe: 'Erfahrungen mit 「〜たことがあります」 verlangen die た-Form (「登った」); 「一度」 kann vor oder nach 「富士山に」 stehen.',
    constraintMismatchReasonsDe: [
      'Grundform statt des geforderten höflichen 「あります」 verwendet.',
    ],
    knownErrorReasonsDe: [
      'Wörterbuchform + 「ことがある」 bedeutet „kommt gelegentlich vor“, nicht vergangene Erfahrung (erfordert 「登った」).',
    ],
  },
  'cp-a22-01': {
    promptDe: 'Übersetze ins höfliche Japanisch: „Mein älterer Kollege hat mir einen Reiseführer geliehen.“ (Verwende 先輩が / ガイドブックを / 貸す + くれる)',
    constraintsDe: 'Verwende 「〜てくれました」 (Sprecher ist Empfänger; nicht 「あげました」).',
    explanationDe: 'Wenn ein Außenstehender dem Sprecher einen Gefallen tut, steht 「〜てくれました」 (「私に」 ist optional).',
    constraintMismatchReasonsDe: [
      'Grundform verwendet; höfliches 「くれました」 war vorgegeben.',
    ],
    knownErrorReasonsDe: [
      'Falsche Geben/Nehmen-Perspektive: 「あげる」 darf nicht verwendet werden, wenn der Sprecher Empfänger ist.',
    ],
  },
  'cp-a22-02': {
    promptDe: 'Übersetze ins höfliche Japanisch: „Ich habe die Fährtickets im Voraus reserviert.“ (Verwende フェリーの切符を / 予約する + ておく)',
    constraintsDe: 'Verwende die vorbereitende höfliche Vergangenheit 「〜ておきました」.',
    explanationDe: '「予約しておきました」 drückt bewusste Vorausplanung für eine bevorstehende Reise aus.',
    constraintMismatchReasonsDe: [
      'Verwendet die Grundform 「おいた」 statt des höflichen 「おきました」.',
    ],
    knownErrorReasonsDe: [
      '「てしまう」 drückt Bedauern/Abschluss aus statt gezielter Vorbereitung (「ておく」).',
    ],
  },
  'cp-b11-01': {
    promptDe: 'Übersetze in die neutrale Vergangenheit (Grundform): „Auf dem Heimweg geriet ich in einen plötzlichen Regenguss.“ (Verwende 帰り道に / 急な雨に / 降る im Passiv)',
    constraintsDe: 'Nutze das neutrale Vergangenheits-Passiv 「降られた」 mit Agenspartikel 「に」.',
    explanationDe: 'Das intransitive Betroffenheitspassiv markiert die Ursache der Unannehmlichkeit mit 「に」: 「急な雨に降られた」.',
    constraintMismatchReasonsDe: [
      'Verwendet höfliches 「降られました」 statt der geforderten Grundform.',
    ],
    knownErrorReasonsDe: [
      'Im Betroffenheitspassiv ist der Regen der Auslöser und verlangt 「に」 (「雨に降られた」), nicht 「が」.',
    ],
  },
  'cp-b11-02': {
    promptDe: 'Vervollständige in der Grundform: „Ich sprach langsam, damit mich alle hören konnten.“ (Verwende みんなに聞こえる / ゆっくり話した)',
    constraintsDe: 'Nutze 「〜ように」 (nicht 「〜ために」), da 「聞こえる」 nicht-intentional ist.',
    explanationDe: 'Nicht-willentliche Wahrnehmungs-/Potentialverben wie 「聞こえる」 verlangen im Finalsatz 「〜ように」.',
    constraintMismatchReasonsDe: [
      'Höfliches 「話しました」 verwendet, obwohl die Grundform gefordert war.',
    ],
    knownErrorReasonsDe: [
      '「聞こえる」 ist nicht-intentional und verlangt 「ように」, niemals 「ために」.',
    ],
  },
  'cp-b12-01': {
    promptDe: 'Formuliere höflich: „Die Stühle im Konferenzraum sind im Voraus aufgestellt.“ (Verwende 会議室の椅子が / 並べる + てある)',
    constraintsDe: 'Verwende transitives 「並べる」 in höflicher 「〜てあります」-Form.',
    explanationDe: '「〜てある」 tritt ausschließlich an transitive Verben (「並べてあります」) und zeigt bewusste vorherige Herrichtung an.',
    constraintMismatchReasonsDe: [
      'Grundform verwendet; höfliches 「並べてあります」 war gefordert.',
    ],
    knownErrorReasonsDe: [
      '「てある」 verlangt ein transitives Verb (「並べてあります」), niemals intransitives 「並んであります」.',
    ],
  },
  'cp-b12-02': {
    promptDe: 'Übersetze in der Grundform: „Wegen des dichten Nebels hatte die Fähre Verspätung.“ (Verwende 濃い霧 / せいで / フェリーが遅れた)',
    constraintsDe: 'Verbinde Nomen + 「のせいで」 sauber mit dem negativen Ergebnis.',
    explanationDe: 'Nomen verbinden sich über 「のせいで」 (「濃い霧のせいで」), wenn sie eine unerwünschte Ursache benennen.',
    constraintMismatchReasonsDe: [
      'Höfliches 「遅れました」 statt der Grundform 「遅れた」 verwendet.',
    ],
    knownErrorReasonsDe: [
      '「おかげで」 dient positiven/dankbaren Ursachen; bei unerwünschter Verspätung steht 「せいで」.',
      'Zwischen dem Nomen 「霧」 und 「せいで」 fehlt die Verbindungspartikel 「の」.',
    ],
  },
  'cp-b21-01': {
    promptDe: 'Formuliere im formellen Grundstil: „Da das Budget gekürzt wurde, bleibt uns nichts anderes übrig, als das Projekt zu verschieben.“ (Verwende 予算が削減されたため / 計画を延期する mit der formellen Unvermeidbarkeitsform)',
    constraintsDe: 'Verwende die unregelmäßige する-Form 「延期せざるを得ない」 (nicht 「しざるを得ない」).',
    explanationDe: 'Sino-japanische する-Verben bilden für Unvermeidbarkeit stets 「せざるを得ない」 (「延期せざるを得ない」).',
    constraintMismatchReasonsDe: [
      'Höfliches 「得ません」 statt des geforderten formellen Grundstils (得ない) verwendet.',
    ],
    knownErrorReasonsDe: [
      '「する」 wird unregelmäßig zu 「せざるを得ない」, niemals 「しざるを得ない」.',
    ],
  },
  'cp-b21-02': {
    promptDe: 'Formuliere die formelle Nominalgruppe: „Katastrophenvorsorge in Küstenstädten ist wichtig.“ (Verwende 沿岸の町 / における / 防災対策は重要だ)',
    constraintsDe: 'Setze attributives 「における」 (nicht 「において」) direkt vor 「防災対策」.',
    explanationDe: '「沿岸の町における防災対策」 verknüpft den formellen Bereich über attributives 「における」 direkt mit dem Bezugsnomen.',
    constraintMismatchReasonsDe: [
      'Höfliches 「です」 verwendet; formelles 「だ／である」 war gefordert.',
    ],
    knownErrorReasonsDe: [
      'Direkt vor einer Nominalgruppe steht attributives 「における」, nicht adverbiales 「において」.',
    ],
  },
  'cp-b22-01': {
    promptDe: 'Formuliere eine formelle geschäftliche Empfangsbestätigung: „Ich habe die von Ihnen gesandten Unterlagen aufmerksam gelesen.“ (Verwende お送りいただいた資料を / 拝見する in höflicher Vergangenheit)',
    constraintsDe: 'Nutze bescheidenes 「拝見いたしました」 oder 「拝見しました」 (niemals respektvolles 「ご覧になりました」 für das eigene Lesen).',
    explanationDe: '「拝見いたしました／拝見しました」 senkt das eigene Lesen von Unterlagen eines Kunden oder Vorgesetzten korrekt ab.',
    constraintMismatchReasonsDe: [
      'Zu neutral für formelle Geschäftskorrespondenz; verwende bescheidenes 「拝見いたしました」.',
    ],
    knownErrorReasonsDe: [
      '「ご覧になる」 ist respektvoll (für die Handlung Höhergestellter) und niemals für die eigene Handlung zulässig.',
    ],
  },
  'cp-b22-02': {
    promptDe: 'Formuliere im formellen Berichtsstil (である／だ): „Auf Grundlage der Umfrageergebnisse haben wir den Fahrplan überarbeitet.“ (Verwende 調査結果 / に基づいて / 時刻表を見直した)',
    constraintsDe: 'Verbinde 「調査結果」 über 「〜に基づいて」 mit 「時刻表を見直した」.',
    explanationDe: 'Sowohl 「〜に基づいて」 als auch die schriftsprachliche Stammform 「〜に基づき」 sind korrekte formelle Varianten.',
    constraintMismatchReasonsDe: [
      'Höfliches 「見直しました」 verwendet; formeller Grundstil war gefordert.',
    ],
    knownErrorReasonsDe: [
      '「に反して」 bedeutet „entgegen“ und kehrt die geforderte Bedeutung „auf Grundlage von“ um.',
    ],
  },
  'cp-c11-01': {
    promptDe: 'Formuliere im gehobenen Schriftstil: „Die Auswirkungen blieben nicht auf die lokale Landwirtschaft beschränkt, sondern griffen auch auf den Tourismus über.“ (Verwende 影響は地元農業 / 観光業にも広がった mit dem formellen „nicht beschränkt auf“-Muster)',
    constraintsDe: 'Verbinde 「〜にとどまらず」 mit inklusivem 「も」 im zweiten Teilsatz.',
    explanationDe: '「〜にとどまらず…にも」 drückt die Ausweitung über einen ersten Bereich hinaus sauber aus.',
    constraintMismatchReasonsDe: [
      'Höfliches 「広がりました」 statt des geforderten gehobenen Grundstils verwendet.',
    ],
    knownErrorReasonsDe: [
      '「にすぎず」 verkleinert („lediglich“), statt den Geltungsbereich auszuweiten (「にとどまらず」).',
    ],
  },
  'cp-c11-02': {
    promptDe: 'Formuliere im formellen Schriftstil: „Wir bewerten den Vorschlag im Lichte der geltenden Richtlinien.“ (Verwende 現行の指針 / に照らして / 提案を評価する)',
    constraintsDe: 'Verwende 「〜に照らして」 (oder die Stammform 「〜に照らし」) im neutralen Berichtsstil.',
    explanationDe: 'Sowohl 「〜に照らして」 als auch 「〜に照らし」 drücken die Prüfung anhand eines formellen Maßstabs präzise aus.',
    constraintMismatchReasonsDe: [
      'Höfliches 「評価します」 statt des geforderten formellen Grundstils verwendet.',
    ],
    knownErrorReasonsDe: [
      '「をよそに」 bedeutet „ungeachtet/trotz“ — das Gegenteil einer Prüfung anhand der Richtlinien.',
    ],
  },
  'cp-c12-01': {
    promptDe: 'Formuliere in gehobener Erörterungsprosa: „Ohne das Vertrauen der Bürger kann eine langfristige Reform nicht gelingen.“ (Verwende 市民の信頼 / なくして / 長期的な改革は成功しない)',
    constraintsDe: 'Kombiniere 「〜なくして（は）」 mit einem verneinten Prädikat.',
    explanationDe: '「Xなくして（は）Yない」 verbindet eine unverzichtbare Voraussetzung mit einem formellen verneinten Prädikat.',
    constraintMismatchReasonsDe: [
      'Höfliches 「成功しません」 statt des geforderten gehobenen Grundstils verwendet.',
    ],
    knownErrorReasonsDe: [
      'Polaritätsfehler: 「〜なくして」 verlangt zwingend ein verneintes Prädikat (「成功しない / 成功し得ない」).',
    ],
  },
  'cp-c12-02': {
    promptDe: 'Formuliere in akademischer Prosa: „Die derzeitige Beleglage lässt sich kaum als ausreichend bezeichnen.“ (Verwende 現行の根拠は / 十分 mit dem abgewogenen Kritikmuster „kaum zu bezeichnen als“)',
    constraintsDe: 'Schließe 「とは言い難い」 sauber an 「十分」 (oder 「十分だ」) ohne höfliche Endung an.',
    explanationDe: 'Sowohl 「十分とは言い難い」 als auch 「十分だとは言い難い」 (mit Kanji oder Hiragana 「いいがたい」) sind natürliche gehobene Wertungen.',
    constraintMismatchReasonsDe: [
      'Höfliches 「です」 bricht das Register; akademischer Grundstil war gefordert.',
    ],
    knownErrorReasonsDe: [
      'Verkehrt die beabsichtigte kritische Zurückhaltung in ausdrückliches Lob.',
    ],
  },
};
