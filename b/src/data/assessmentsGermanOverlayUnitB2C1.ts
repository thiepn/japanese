import type { AssessmentItemGermanOverlay } from '../utils/localePacks';

/**
 * German localization overlay for all 195 B2.1–C1.2 held-out unit assessment items:
 * - 88 baseline unit checks (B2.1: 24, B2.2: 24, C1.1: 20, C1.2: 20)
 * - 62 Bunshō 2.7 B2 target-completion items (B2.1: 31, B2.2: 31)
 * - 45 Bunshō 2.7 C1 target-completion items (C1.1: 25, C1.2: 20)
 */
export const ASSESSMENTS_GERMAN_OVERLAY_UNIT_B2_C1: Record<string, AssessmentItemGermanOverlay> = {
  // ==================== B2.1 Baseline (24) ====================
  'uc-b21-u01-01': {
    promptDe: 'Übereilte Verallgemeinerung zurückweisen: 有名な大学を出たからといって、仕事ができる（　）。',
    explanationDe: '「〜とは限らない」 („nicht zwangsläufig / nicht unbedingt“) weist pauschale Verallgemeinerungen zurück.',
  },
  'uc-b21-u01-02': {
    promptDe: 'Abgeschwächte doppelte Verneinung (G228): 時間が掛かってもよければ、自分で直せ（　）。',
    explanationDe: '「〜ないことはない」 (G228) drückt eine vorsichtige, bedingte Möglichkeit aus („es ist nicht unmöglich“).',
  },
  'uc-b21-u02-01': {
    promptDe: 'Unvermeidliche Notwendigkeit mit する: 予算が尽きた以上、計画を中断（　）。',
    explanationDe: 'する bildet unregelmäßig 「せざるを得ない」 („kann nicht umhin zu …“).',
  },
  'uc-b21-u02-02': {
    promptDe: 'Soziale oder moralische Unmöglichkeit („kann es mir nicht leisten abzusagen“): 皆が待っているので、今さら中止する（　）。',
    explanationDe: '「〜わけにはいかない」 drückt aus, dass man etwas aus sozialer oder moralischer Verpflichtung nicht tun kann.',
  },
  'uc-b21-u03-01': {
    promptDe: 'Formelle Gefahrenwarnung: 強風により、交通機関が乱れる（　）。',
    explanationDe: '「〜おそれがある」 warnt in formellen Meldungen vor einer unerwünschten Gefahr oder einem Risiko.',
  },
  'uc-b21-u03-02': {
    promptDe: 'Unerwünschte Möglichkeit („könnte Missverständnisse hervorrufen“): 軽率な発言は誤解を招き（　）。',
    explanationDe: 'Verbstamm + 「かねない」 warnt davor, dass ein unerwünschtes Ergebnis eintreten könnte.',
  },
  'uc-b21-u04-01': {
    promptDe: 'Einzige hinreichende Bedingung („wenn man nur X beherrscht“): 基礎（　）身につければ、応用も楽になる。',
    explanationDe: '「〜さえ〜ば」 hebt eine einzige hinreichende Voraussetzung hervor.',
  },
  'uc-b21-u04-02': {
    promptDe: 'Strenge negative Bedingungsgrenze („solange sich die Lage nicht bessert“): 状況が改善（　）、再開は難しい。',
    explanationDe: '「〜ない限り」 setzt eine strikte negative Bedingung („solange nicht / es sei denn“).',
  },
  'uc-b21-u05-01': {
    promptDe: 'Formelle Einräumung („obwohl ich mich beworben habe …“): 応募はした（　）、結果にはあまり自信がない。',
    explanationDe: '「〜ものの」 räumt in formeller Sprache eine Tatsache ein, bevor eine gegensätzliche Wirklichkeit folgt.',
  },
  'uc-b21-u05-02': {
    promptDe: 'Eingeschränkte Einräumung („obwohl es Frühling geworden ist“): 春になった（　）、朝晩はまだ肌寒い。',
    explanationDe: '「〜とはいえ」 („obwohl man sagt, dass … / auch wenn“) relativiert eine Tatsachenaussage durch eine Einschränkung.',
  },
  'uc-b21-u06-01': {
    promptDe: 'Objektiver Grund für Benennung oder Urteil: 桜並木が美しい（　）、この通りは桜通りと呼ばれる。',
    explanationDe: '「〜ことから」 nennt den objektiven Anlass oder Beleg für eine Bezeichnung bzw. ein Urteil.',
  },
  'uc-b21-u06-02': {
    promptDe: 'Übermäßiges Gefühl mit unbeabsichtigter Folge: 緊張する（　）、原稿を読み飛ばしてしまった。',
    explanationDe: '「〜あまり」 bezeichnet ein Übermaß an Gefühl oder Zustand, das eine ungewollte Folge auslöst.',
  },
  'uc-b21-u07-01': {
    promptDe: 'Extremer Gegensatz („ganz im Gegenteil zum Ausruhen“): 休む（　）、休日も出勤が続いた。',
    explanationDe: '「〜どころか」 stellt eine Erwartung scharf einer genau entgegengesetzten Wirklichkeit gegenüber („geschweige denn / ganz im Gegenteil“).',
  },
  'uc-b21-u07-02': {
    promptDe: 'Erweiterter Geltungsbereich („nicht beschränkt auf Studierende“): 学生（　）、一般市民も参加できる。',
    explanationDe: '「〜に限らず」 erweitert den Geltungsbereich über die genannte Gruppe hinaus.',
  },
  'uc-b21-u08-01': {
    promptDe: 'Entgegen den Erwartungen: 当初の予想（　）、来場者は倍増した。',
    explanationDe: '「〜に反して」 bezeichnet ein Ergebnis, das einer Erwartung oder Absicht genau zuwiderläuft.',
  },
  'uc-b21-u08-02': {
    promptDe: 'Mühe, die sich gelohnt hat: 毎日練習した（　）、大会で入賞できた。',
    explanationDe: '「〜甲斐があって」 drückt aus, dass sich die Anstrengung ausgezahlt hat.',
  },
  'uc-b21-u09-01': {
    promptDe: 'Höfliche Unmöglichkeit einer Zusage: 申し訳ございませんが、そのご要望には応じ（　）。',
    explanationDe: 'Verbstamm + 「かねます」 lehnt aus Gründen der Zuständigkeit oder Richtlinien höflich ab.',
  },
  'uc-b21-u09-02': {
    promptDe: 'Abgemilderte Zurückhaltung beim Urteil: これだけの証拠では確実だ（　）。',
    explanationDe: '「〜とは言えない」 hält ein endgültiges Urteil vorsichtig zurück, ohne pauschal das Gegenteil zu behaupten.',
  },
  'uc-b21-u10-01': {
    promptDe: 'Allgemeine Lebenswahrheit: 年月が経つのは本当に早い（　）。',
    explanationDe: '「〜ものだ」 drückt allgemeine Wahrheiten oder tief empfundene Beobachtungen aus.',
  },
  'uc-b21-u10-02': {
    promptDe: 'Konkreter praktischer Ratschlag: 上達したいなら、毎日少しずつ続ける（　）。',
    explanationDe: 'Verb-Wörterbuchform + 「ことだ」 formuliert einen klaren, direkten Ratschlag.',
  },
  'uc-b21-u11-01': {
    promptDe: 'Attributive Form von において vor einem Nomen: 都市部（　）交通渋滞が深刻化している。',
    explanationDe: 'Vor einem Nomen wird 「〜において」 zur attributiven Form 「〜における」.',
  },
  'uc-b21-u11-02': {
    promptDe: 'Attributive Form bei einem Streitpunkt: 新条例（　）住民の意見が分かれている。',
    explanationDe: '「〜をめぐる」 modifiziert ein nachfolgendes Nomen („Meinungen rund um …“).',
  },
  'uc-b21-u12-01': {
    promptDe: 'Vorschlag auf vorherigen Befunden aufbauen: 前回の調査結果（　）、改善案を作成した。',
    explanationDe: '「〜を踏まえて」 stützt eine Maßnahme oder Argumentation auf vorangegangene Ergebnisse oder Voraussetzungen.',
  },
  'uc-b21-u12-02': {
    promptDe: 'Analytische Perspektive festlegen: 持続可能性の（　）見れば、長期投資が不可欠だ。',
    explanationDe: '「〜観点から」 benennt ausdrücklich den gewählten Bewertungs- oder Analysegesichtspunkt.',
  },

  // ==================== B2.2 Baseline (24) ====================
  'uc-b22-u01-01': {
    promptDe: 'Besonderes Respektsverb für 言う: 社長が先ほど（　）とおりです。',
    explanationDe: '「おっしゃる」 ist das spezielle Respektsverb (Sonkeigo) für 「言う」.',
  },
  'uc-b22-u01-02': {
    promptDe: 'Doppeltes Keigo bei 見る vermeiden: こちらの資料を（　）ください。',
    explanationDe: '「ご覧になる」 ist bereits ein Respektsverb; das zusätzliche 「られる」 ergibt fehlerhaftes Doppel-Keigo.',
  },
  'uc-b22-u02-01': {
    promptDe: 'Bescheidenheitsverb für einen Kundenbesuch: 明日、御社へ（　）。',
    explanationDe: '「伺う」 senkt bescheiden den eigenen Besuch bzw. die eigene Frage gegenüber dem Kunden ab.',
  },
  'uc-b22-u02-02': {
    promptDe: 'Höfliches Kenjōgo II bei der Selbstvorstellung: 営業部の林と（　）。',
    explanationDe: '「申します」 ist das höfliche Standard-Bescheidenheitsverb für die Angabe des eigenen Namens.',
  },
  'uc-b22-u03-01': {
    promptDe: 'Höfliche Bitte in einer Geschäfts-E-Mail: 見積書をご確認（　）。',
    explanationDe: '「ご〜いただけますでしょうか」 ist die Standardformel für sehr höfliche geschäftliche Bitten.',
  },
  'uc-b22-u03-02': {
    promptDe: 'Formelle Schlussformel für eine geschäftliche Bitte: ご検討（　）よろしくお願いいたします。',
    explanationDe: '「〜のほど」 mildert Bitten in der Geschäftskorrespondenz formell und verbindlich ab.',
  },
  'uc-b22-u04-01': {
    promptDe: 'Formelle Schriftsprachen-Kopula in Berichten: 本調査の目的は実態の把握（　）。',
    explanationDe: '「〜である」 ist die schriftsprachliche Standardkopula in Berichten und Sachtexten.',
  },
  'uc-b22-u04-02': {
    promptDe: 'Schriftsprachliche Teilsatzverknüpfung (Ren’yō-chūshihō): 資料を収集（　）、傾向を分析した。',
    explanationDe: 'Die ます-Stammform (「収集し、」) verknüpft Teilsätze in formeller Prosa prägnant ohne 「て」.',
  },
  'uc-b22-u05-01': {
    promptDe: 'Formelle Begriffsdefinition: 「循環型社会」（　）、資源を繰り返し活用する社会のことである。',
    explanationDe: '「XとはYのことである」 ist die kanonische Struktur für formelle Begriffsdefinitionen.',
  },
  'uc-b22-u05-02': {
    promptDe: 'Quantitative Entsprechung ausdrücken: この面積はサッカー場五面分（　）。',
    explanationDe: '「〜に相当する」 drückt Entsprechung in Größe, Umfang oder Rang aus.',
  },
  'uc-b22-u06-01': {
    promptDe: 'Empirische Grundlage anführen: 長期の観察データ（　）、モデルを構築した。',
    explanationDe: '「〜に基づいて」 verankert ein Modell, eine Regel oder Aussage in objektiven Daten oder Grundlagen.',
  },
  'uc-b22-u06-02': {
    promptDe: 'Flexibel an Kriterien anpassen: 学習者のレベル（　）教材を選ぶ。',
    explanationDe: '「〜に応じて」 drückt eine bedarfsgerechte Anpassung an unterschiedliche Kriterien aus.',
  },
  'uc-b22-u07-01': {
    promptDe: 'Offene Teilnahmeberechtigung („unabhängig vom Alter“): 年齢・性別（　）、どなたでも応募できます。',
    explanationDe: '「〜を問わず」 schließt Einschränkungen hinsichtlich der genannten Kategorien ausdrücklich aus.',
  },
  'uc-b22-u07-02': {
    promptDe: 'Unmittelbare Handlung nach Abschluss: 確認が終わり（　）、発送いたします。',
    explanationDe: 'Verbstamm + 「次第」 bedeutet formell „sobald V abgeschlossen ist“.',
  },
  'uc-b22-u08-01': {
    promptDe: 'Natürliche parallele Entwicklung: 高度が上がる（　）、空気は薄くなる。',
    explanationDe: '「〜につれて」 verbindet zwei gleichmäßig und natürlich miteinander einhergehende Veränderungen.',
  },
  'uc-b22-u08-02': {
    promptDe: 'Gleichzeitige Doppelwirkung: 業務を効率化すると（　）、ミスの防止にも役立つ。',
    explanationDe: '「〜とともに」 verknüpft zwei gleichzeitig eintretende Entwicklungen oder Vorteile.',
  },
  'uc-b22-u09-01': {
    promptDe: 'Umstrittene Streitfrage einführen: 新空港の建設（　）、議論が続いている。',
    explanationDe: '「〜をめぐって」 bezeichnet das Streitobjekt, um das gegensätzliche Positionen kreisen.',
  },
  'uc-b22-u09-02': {
    promptDe: 'Kehrseite sachlich gegenüberstellen: 利便性が高い（　）、管理負担が重い。',
    explanationDe: '「〜半面」 stellt einem Vorteil sachlich die dazugehörige Kehrseite gegenüber.',
  },
  'uc-b22-u10-01': {
    promptDe: 'Wichtigstes repräsentatives Beispiel anführen: 京都（　）、各地の古都を訪れた。',
    explanationDe: '「〜をはじめ」 nennt zunächst ein herausragendes Beispiel und öffnet dann auf weitere ähnliche Elemente.',
  },
  'uc-b22-u10-02': {
    promptDe: 'Prägnantes Kernfazit einleiten: （　）、今回の目的は利用者の利便性向上にある。',
    explanationDe: '「要するに」 („kurz gesagt / im Kern“) fasst eine längere Ausführung auf das Wesentliche zusammen.',
  },
  'uc-b22-u11-01': {
    promptDe: 'Formeller geschäftlicher Themenmarker: お問い合わせの件（　）、回答いたします。',
    explanationDe: '「〜につきまして」 ist das höfliche geschäftliche Gegenstück zu 「〜について」.',
  },
  'uc-b22-u11-02': {
    promptDe: 'Wendepunkt für eine organisatorische Neuerung: この度の移転（　）、業務体制を刷新した。',
    explanationDe: '「〜を機に」 markiert ein Ereignis als entscheidenden Anlass oder Wendepunkt für eine Veränderung.',
  },
  'uc-b22-u12-01': {
    promptDe: 'Nachdrückliche Feststellung („ist nichts anderes als“): この成果は全員の協力の賜物（　）。',
    explanationDe: '「〜にほかならない」 bekräftigt eine Wesensbestimmung mit Nachdruck („ist nichts anderes als“).',
  },
  'uc-b22-u12-02': {
    promptDe: 'Institutionelle Erwartung ausdrücken: 透明性の高い説明責任（　）。',
    explanationDe: '「〜が求められる」 drückt objektiv aus, was gesellschaftlich oder institutionell gefordert wird.',
  },

  // ==================== C1.1 Baseline (20) ====================
  'uc-c11-u01-01': {
    promptDe: 'Formelle Erweiterung („nicht nur A, sondern auch B“): 国内（　）、海外からも注目が集まった。',
    explanationDe: '「〜のみならず」 ist die schriftsprachliche Entsprechung zu „nicht nur A, sondern auch B“.',
  },
  'uc-c11-u01-02': {
    promptDe: 'Ausnahmslose Regel („ungeachtet des Grundes“): 理由の（　）、期限後の変更は認めない。',
    explanationDe: '「〜いかんによらず」 formuliert eine Regel, die unabhängig von den Umständen gilt.',
  },
  'uc-c11-u02-01': {
    promptDe: 'Vergebliche Hypothese („selbst wenn man es jetzt bereut“): 今さら後悔（　）、時間は戻らない。',
    explanationDe: '「〜たところで」 räumt eine Handlung hypothetisch ein, verneint jedoch ihren praktischen Nutzen.',
  },
  'uc-c11-u02-02': {
    promptDe: 'Gehobene Konzession („selbst ein Fachmann“): どれほど熟練した専門家（　）、誤算はある。',
    explanationDe: '「〜といえども」 („selbst wenn jemand … ist“) bildet eine gehobene schriftsprachliche Einräumung.',
  },
  'uc-c11-u03-01': {
    promptDe: 'Warnung vor schwerwiegenden Folgen: 一度でも信頼を裏切ろう（　）、回復は極めて困難だ。',
    explanationDe: 'Volitionalform + 「ものなら」 warnt vor ernsten Konsequenzen, sollte die Handlung tatsächlich eintreten.',
  },
  'uc-c11-u03-02': {
    promptDe: 'Unverzichtbare Grundlage („erst dank X möglich“): 地域住民の協力（　）成功である。',
    explanationDe: '「N1 + あっての + N2」 betont, dass N2 ohne das unverzichtbare Fundament N1 nicht denkbar wäre.',
  },
  'uc-c11-u04-01': {
    promptDe: 'Formeller Textverweis auf das Erstgenannte: Ａ案とＢ案を比較すると、（　）は迅速性に優れ、後者は安定性に勝る。',
    explanationDe: '「前者」 („Ersteres“) bildet in formellen Texten das Gegenstück zu 「後者」 („Letzteres“).',
  },
  'uc-c11-u04-02': {
    promptDe: 'Formeller Folgerungskonnektor: 一次資料が欠落している。（　）、断定は避けるべきだ。',
    explanationDe: '「それゆえ」 („daher / folglich“) leitet eine formelle logische Schlussfolgerung ein.',
  },
  'uc-c11-u05-01': {
    promptDe: 'Zurückhaltende Kritik an einer Tendenz: 彼は結論を急ぐ（　）。',
    explanationDe: '「〜きらいがある」 benennt taktvoll eine eher ungünstige Neigung oder Tendenz.',
  },
  'uc-c11-u05-02': {
    promptDe: 'Scharfe ethische Verurteilung: 専門職にある（　）不正行為だ。',
    explanationDe: '「〜まじき」 verurteilt ein Verhalten als völlig unvereinbar mit einer Rolle oder Berufsethik.',
  },
  'uc-c11-u06-01': {
    promptDe: 'Extremsten Fall hervorheben: 各地で暑さが厳しく、内陸部（　）四十度を超えた。',
    explanationDe: '「〜に至っては」 greift aus einer Reihe von Fällen den extremsten und auffälligsten heraus.',
  },
  'uc-c11-u06-02': {
    promptDe: 'Einzige unersetzliche Wahl: この難題を託せる人物は、彼女（　）。',
    explanationDe: '「〜をおいてほかにない」 betont, dass außer dieser Person oder Option kein Ersatz infrage kommt.',
  },
  'uc-c11-u07-01': {
    promptDe: 'Psychologische oder moralische Unmöglichkeit („kaum zu verzeihen“): あれほど悪質な隠蔽は、容易に許し（　）。',
    explanationDe: 'Verbstamm + 「がたい」 drückt tiefgreifende psychologische oder verstandesmäßige Schwierigkeit aus.',
  },
  'uc-c11-u07-02': {
    promptDe: 'Unausweichliche Wirkung („verfehlt seine Wirkung nicht“): その演奏は聴衆に深い感動を与え（　）。',
    explanationDe: 'ない-Stamm + 「ずにはおかない」 bezeichnet eine starke Wirkung, die bei anderen zwangsläufig ausgelöst wird.',
  },
  'uc-c11-u08-01': {
    promptDe: 'An einer rechtlichen oder formellen Norm prüfen: 現行の規定（　）審査した結果、適正と認めた。',
    explanationDe: '「〜に照らして」 bewertet einen Sachverhalt anhand einer Rechtsnorm oder eines verbindlichen Maßstabs.',
  },
  'uc-c11-u08-02': {
    promptDe: 'Formelle zeitliche Vorzeitigkeit: 会議の開会（　）、主催者から挨拶があった。',
    explanationDe: '「〜に先立ち」 kennzeichnet eine Handlung, die einem formellen Ereignis vorausgeht („vor Beginn von …“).',
  },
  'uc-c11-u09-01': {
    promptDe: 'Bildhafter erzählerischer Vergleich: 湖面が鏡である（　）静まり返っていた。',
    explanationDe: '「〜かのように」 erzeugt einen anschaulichen irrealen Vergleich („als ob …“).',
  },
  'uc-c11-u09-02': {
    promptDe: 'Eine Stimmung oder Jahreszeit annehmen („frühlingshaft werden“): 日差しがすっかり春（　）きた。',
    explanationDe: 'Nomen + 「めく」 (「春めく」) beschreibt, wie etwas unverkennbar den Charakter einer Jahreszeit oder Atmosphäre annimmt.',
  },
  'uc-c11-u10-01': {
    promptDe: 'Überzogene Behauptung relativieren („ist nichts weiter als“): その推論は限られた事例に基づく仮説（　）。',
    explanationDe: '「〜に過ぎない」 schränkt die Tragweite nüchtern ein („ist lediglich / nichts weiter als“).',
  },
  'uc-c11-u10-02': {
    promptDe: 'Vorsichtig abgesicherte Teilkonzession: 一部の指標だけを見れば改善（　）、結論は時期尚早だ。',
    explanationDe: '「〜とは言えなくもない」 räumt einen engen Teilaspekt äußerst vorsichtig ein, bevor ein Vorbehalt folgt.',
  },

  // ==================== C1.2 Baseline (20) ====================
  'uc-c12-u01-01': {
    promptDe: 'Wichtige Entscheidung auf Lehren oder Lage stützen: 過去の教訓（　）、防災計画を刷新した。',
    explanationDe: '「〜に鑑み（て）」 stützt formelle Beschlüsse auf gewichtige Erfahrungen, Vorfälle oder Rahmenbedingungen.',
  },
  'uc-c12-u01-02': {
    promptDe: 'Ausdrückliche logische Prämisse setzen: 高齢化が進むこと（　）、医療体制の再編は不可避だ。',
    explanationDe: '「〜を前提とすれば」 formuliert eine explizite logische Voraussetzung für die weitere Argumentation.',
  },
  'uc-c12-u02-01': {
    promptDe: 'Synergetisches Zusammenwirken zweier Faktoren: 立地と独自の企画が（　）、高い集客力を生んだ。',
    explanationDe: '「〜と相まって」 beschreibt das verstärkende Zusammenwirken zweier Faktoren.',
  },
  'uc-c12-u02-02': {
    promptDe: 'Zentrale Leitachse einer Strategie benennen: 地域住民との対話（　）、再生計画を進めた。',
    explanationDe: '「〜を軸に」 bezeichnet den tragenden Schwerpunkt, um den sich ein Konzept oder Vorgehen dreht.',
  },
  'uc-c12-u03-01': {
    promptDe: 'Abgewogene Würdigung (G389): 長年にわたり品質を守り抜いた姿勢は称賛（　）。',
    explanationDe: '「〜に値する」 (G389) bescheinigt einer Leistung, dass sie Lob oder Beachtung wirklich verdient.',
  },
  'uc-c12-u03-02': {
    promptDe: 'Unleugbaren Nachteil einräumen: 効果は大きいものの、初期費用の重さは（　）。',
    explanationDe: '「〜は否めない」 räumt in einer ausgewogenen Bewertung eine unleugbare Einschränkung ein.',
  },
  'uc-c12-u04-01': {
    promptDe: 'Wissenschaftliche Vorsicht („legt die Möglichkeit nahe“): 本実験の結果は新たな相関の可能性を（　）。',
    explanationDe: '「〜を示唆する」 ist das wissenschaftliche Standardverb für vorsichtige Schlussfolgerungen („deutet darauf hin / legt nahe“).',
  },
  'uc-c12-u04-02': {
    promptDe: 'Theoretische Anlehnung in einer Facharbeit: 本稿の分析は先行研究の枠組み（　）。',
    explanationDe: '「〜に依拠する」 gibt formell an, auf welchen theoretischen Rahmen oder welche Quelle sich eine Analyse stützt.',
  },
  'uc-c12-u05-01': {
    promptDe: 'Auftakt einer gesamten Reihe: 大阪公演（　）、全国ツアーが始まった。',
    explanationDe: '「〜を皮切りに」 markiert das Auftaktereignis, das eine ganze Serie weiterer Ereignisse auslöst.',
  },
  'uc-c12-u05-02': {
    promptDe: 'Erzwungene Kurskorrektur durch äußere Umstände: 部品不足により、設計変更（　）。',
    explanationDe: '「〜を余儀なくされる」 drückt aus, dass man durch äußeren Druck zu einer unausweichlichen Maßnahme gezwungen wird.',
  },
  'uc-c12-u06-01': {
    promptDe: 'Unverzichtbare Voraussetzung in einer Rede: 市民の信頼（　）、改革の成功はあり得ない。',
    explanationDe: '「〜なくして〜ない」 betont mit Nachdruck, dass Y ohne X unmöglich bestehen kann.',
  },
  'uc-c12-u06-02': {
    promptDe: 'Aufrichtiger, anhaltender Wunsch: 皆様のさらなるご発展を祈っ（　）。',
    explanationDe: '「〜てやまない」 bringt einen tiefen, fortwährenden Wunsch oder aufrichtige Bewunderung zum Ausdruck.',
  },
  'uc-c12-u07-01': {
    promptDe: 'Gehobener literarischer Vergleich (G405): 時は止まった（　）、森は静寂に包まれていた。',
    explanationDe: '「〜かのごとく」 (G405) ist das gehoben-literarische Gegenstück zu 「〜かのように」.',
  },
  'uc-c12-u07-02': {
    promptDe: 'Unausgesprochene Haltung („als wolle er sagen“): 彼は「もう十分だ」（　）席を立った。',
    explanationDe: '「〜と言わんばかりに」 schildert eine deutliche, unausgesprochene Botschaft in Mimik oder Verhalten.',
  },
  'uc-c12-u08-01': {
    promptDe: 'Umgangssprachliches 「ちょっと遅れそう」 für eine offizielle Bekanntmachung umformulieren: 進行に若干の遅延が（　）。',
    explanationDe: '「遅延が見込まれる」 trifft exakt das sachlich-institutionelle Register offizieller Mitteilungen.',
  },
  'uc-c12-u08-02': {
    promptDe: 'Bescheidene Absicherung beim Vorschlag an Vorgesetzte: 別の案も検討できるかと（　）。',
    explanationDe: '「〜かと存じます」 bettet einen Vorschlag gegenüber Höhergestellten bescheiden und respektvoll ein.',
  },
  'uc-c12-u09-01': {
    promptDe: 'Lange Besprechung klar bündeln: 二時間の議論（　）、安全対策の強化が最優先となった。',
    explanationDe: '「〜を要約すると」 leitet eine knappe Zusammenfassung einer längeren Diskussion ein.',
  },
  'uc-c12-u09-02': {
    promptDe: 'Kernabsicht einer Aussage wiedergeben: 先方の回答は、原則賛成だが条件を再調整したいという（　）。',
    explanationDe: '「〜という趣旨である」 vermittelt sachgetreu den wesentlichen Sinn und das Anliegen einer Mitteilung.',
  },
  'uc-c12-u10-01': {
    promptDe: 'Integrierte Diskurssteuerung (G418): 文脈に応じて視点・モダリティ・敬語を（　）して初めて自立的運用が可能になる。',
    explanationDe: 'G418 hebt das stimmige Zusammenführen (統合) von Perspektive, Modalität und Register hervor.',
  },
  'uc-c12-u10-02': {
    promptDe: 'Abschließende kritische Synthese: 未知の表現に出会っても、文脈の手掛かりと文法体系から自律的に意味を（　）できる。',
    explanationDe: 'Eigenständiges Erschließen von Bedeutung (推論) verbindet Kontextsignale systematisch mit grammatischem Wissen.',
  },

  // ==================== Bunshō 2.7 B2.1 (31) ====================
  'uc-b21-u01-03': {
    promptDe: 'Stellen Sie klar, dass Homeoffice nicht null persönliche Gespräche bedeutet: 「在宅勤務が増えたからといって、対面で話す機会が全くなくなった（　）。」',
    explanationDe: '「〜わけではない」 verneint eine überzogene Schlussfolgerung teilweise („es bedeutet nicht, dass …“).',
  },
  'uc-b21-u01-04': {
    promptDe: 'Welcher Satz verwendet korrekt 「〜わけではない」 (Teilverneinung) statt 「〜わけにはいかない」 (soziale Unmöglichkeit)?',
    explanationDe: '「嫌いなわけではない」 weist eine extreme Deutung zurück („nicht, dass ich Süßes nicht mag“); die anderen drei Sätze verlangen soziales Nicht-Können (「わけにはいかない」).',
  },
  'uc-b21-u02-03': {
    promptDe: 'Vervollständigen Sie: 「交換部品の製造が終了しているため、新型に買い替える（　）。」',
    explanationDe: '„Verb-Wörterbuchform + ほかない“ besagt, dass keine andere Wahl bleibt („es bleibt nichts anderes übrig, als …“).',
  },
  'uc-b21-u02-04': {
    promptDe: 'Vervollständigen Sie: 「予算が大幅に削減された以上、計画の規模を縮小（　）。」',
    explanationDe: '「縮小せざるを得ない」 drückt widerwillige, durch äußere Budgetgrenzen erzwungene Notwendigkeit aus.',
  },
  'uc-b21-u03-03': {
    promptDe: 'Vervollständigen Sie die formelle Untersuchungsfolgerung: 「現場に残された記録の整合性から見て、この仮説は事実に近い（　）。」',
    explanationDe: '「〜に相違ない」 ist die formelle schriftsprachliche Entsprechung zu 「〜に違いない」 („es besteht kein Zweifel, dass …“).',
  },
  'uc-b21-u03-04': {
    promptDe: 'Formulieren Sie eine formelle Warnung vor Küstenerosion: 「このまま護岸工事が遅れると、高潮で道路が冠水する（　）。」',
    explanationDe: '「〜おそれがある」 wird in Nachrichten und Berichten für unerwünschte Risiken verwendet („es besteht die Gefahr, dass …“).',
  },
  'uc-b21-u04-03': {
    promptDe: 'Stellen Sie eine hypothetische Annahme auf: 「仮にこの旧駅舎を保存する（　）、年間維持費は誰が負担するのか。」',
    explanationDe: '「〜としたら」 führt eine hypothetische Prämisse ein („angenommen, dass …“), um deren Folgen zu prüfen.',
  },
  'uc-b21-u04-04': {
    promptDe: 'Drücken Sie die einzige hinreichende Bedingung für Sternbeobachtung aus: 「今夜は雲（　）晴れれば、天の川がはっきり見えるだろう。」',
    explanationDe: '「XさえYば」 hebt die eine notwendige und zugleich hinreichende Bedingung hervor („wenn sich nur die Wolken verziehen …“).',
  },
  'uc-b21-u05-03': {
    promptDe: 'Vervollständigen Sie die schriftsprachliche Einräumung: 「小さな町工場であり（　）、精密部品の分野で世界的な信頼を得ている。」',
    explanationDe: '「〜ながら（も）」 verbindet sich mit Nomen, Adjektiven oder ます-Stämmen (auch 「でありながら」) im Sinne von „obwohl / trotz“.',
  },
  'uc-b21-u05-04': {
    promptDe: 'Vervollständigen Sie: 「新しい音声ガイドを導入した（　）、操作が複雑で利用者がまだ少ない。」',
    explanationDe: '「〜ものの」 erkennt eine abgeschlossene Tatsache formell an und schließt eine unerwartete Einschränkung an.',
  },
  'uc-b21-u06-03': {
    promptDe: 'Vervollständigen Sie die formelle Mitteilung über eine Begleitveränderung: 「新幹線の延伸（　）、駅前バスターミナルの配置が大幅に見直された。」',
    explanationDe: '「〜に伴い／に伴って」 verknüpft in formellen Texten eine größere Veränderung mit einer einhergehenden Folge oder Anpassung.',
  },
  'uc-b21-u06-04': {
    promptDe: 'Erklären Sie die Namensherkunft eines Gebirgspasses: 「山頂から七つの岬が見渡せる（　）、この峠は『七見峠』と呼ばれている。」',
    explanationDe: '「〜ことから」 benennt den beobachtbaren Sachverhalt, aus dem ein Name, ein Urteil oder eine Schlussfolgerung hervorgeht.',
  },
  'uc-b21-u06-05': {
    promptDe: 'Wählen Sie die attributive Form vor 「交通規制」: 「花火大会の開催（　）交通規制にご協力ください。」',
    explanationDe: 'Vor einer Nominalgruppe steht die attributive Form 「〜に伴う」 („Verkehrsbeschränkungen im Zusammenhang mit …“).',
  },
  'uc-b21-u07-03': {
    promptDe: 'Vervollständigen Sie: 「この保存食は常温で五年持つ（　）、味も家庭料理に劣らない。」',
    explanationDe: '「〜ばかりか」 bedeutet „nicht nur X, sondern darüber hinaus auch Y“ und steigert zu einem noch stärkeren Punkt.',
  },
  'uc-b21-u07-04': {
    promptDe: 'Vervollständigen Sie: 「この陶芸教室は地元の住民（　）、県外からの旅行客にも人気がある。」',
    explanationDe: '「Nomen + に限らず」 weitet den Geltungsbereich über eine erwartete Gruppe hinaus aus („nicht nur X, sondern auch Y“).',
  },
  'uc-b21-u07-05': {
    promptDe: 'Vervollständigen Sie die eskalierende Folge: 「強風で電車のダイヤが乱れた（　）、一部の幹線道路まで通行止めになった。」',
    explanationDe: '「〜ばかりか…まで」 fügt zu einem bereits zutreffenden ersten Sachverhalt eine noch gravierendere Folge hinzu (im Gegensatz zum umkehrenden 「どころか」).',
  },
  'uc-b21-u08-03': {
    promptDe: 'Vervollständigen Sie: 「十年前の統計（　）、現在の自転車通勤者の割合は二倍以上に増えている。」',
    explanationDe: '「〜に比べると／に比べて」 legt eine klare Vergleichsbasis für quantitative oder qualitative Gegenüberstellungen fest.',
  },
  'uc-b21-u08-04': {
    promptDe: 'Wählen Sie den passenden Ausdruck für den direkten Vergleich zweier Zeiträume: 「去年の冬（　）、今年の冬は降雪量が極めて少ない。」',
    explanationDe: 'Für den unmittelbaren Vergleich zweier konkret genannter Größen (letzter Winter vs. dieser Winter) wird 「〜に比べて」 verwendet.',
  },
  'uc-b21-u08-05': {
    promptDe: 'Vervollständigen Sie: 「事前の厳しい市場予測（　）、その地方発の小説は異例の売れ行きを記録した。」',
    explanationDe: '「〜に反して」 drückt ein Ergebnis aus, das einer Prognose, Erwartung oder Regel genau widerspricht.',
  },
  'uc-b21-u09-03': {
    promptDe: 'Wählen Sie die passendste abfedernde Einleitungsformel (クッション言葉), bevor Sie einen Kunden um ein weiteres Formular bitten: 「（　）、こちらの確認書にもご署名いただけますでしょうか。」',
    explanationDe: '「恐れ入りますが」 (oder 「お手数をおかけしますが」) mildert eine formelle Bitte ab, indem sie die Mühe des Gegenübers anerkennt.',
  },
  'uc-b21-u09-04': {
    promptDe: 'Teilen Sie höflich mit, dass Sie ohne Prüfung der Unterlagen nicht sofort entscheiden können: 「詳細な履歴を確認しない限り、今すぐには判断し（　）。」',
    explanationDe: '「Verb-ます-Stamm + かねる」 drückt höfliche Unmöglichkeit oder Ablehnung aus („es fällt uns schwer / wir können nicht …“); nicht zu verwechseln mit der Risikowarnung 「〜かねない」.',
  },
  'uc-b21-u09-05': {
    promptDe: 'Formulieren Sie eine vorsichtige Bewertung ohne schroffe Ablehnung: 「試作品の性能は向上したが、まだ実用段階に達した（　）。」',
    explanationDe: '「〜とは言えない」 hält eine uneingeschränkte Zustimmung sachlich zurück („man kann noch nicht sagen, dass …“).',
  },
  'uc-b21-u10-03': {
    promptDe: 'Welcher Abschlusssatz hält den formellen Berichts- und Sachtextstil (だ・である) von 「本調査では市内十二か所の緑地を対象とした。」 konsequent durch?',
    explanationDe: 'Formelle Berichte im だ・である-Stil verlangen durchgehend neutrale Aussageschlüsse ohne Mischung mit höflichem です・ます oder Umgangssprache.',
  },
  'uc-b21-u10-04': {
    promptDe: 'Formulieren Sie eine allgemeine Beobachtung über menschliche Erfahrung: 「どれほど経験豊かな職人でも、初心を忘れると失敗する（　）。」',
    explanationDe: '「einfache Verbform + ものだ」 drückt eine allgemeine Wahrheit oder natürliche Tendenz aus („so ist es nun einmal / es liegt in der Natur der Sache“).',
  },
  'uc-b21-u10-05': {
    promptDe: 'Geben Sie einen klaren Rat zum Erlernen eines Musikinstruments: 「安定した音色を身につけたければ、毎日短時間でも基礎練習を続ける（　）。」',
    explanationDe: '「Verb-Wörterbuch-/ない-Form + ことだ」 formuliert einen prägnanten praktischen Ratschlag („entscheidend ist, dass man …“).',
  },
  'uc-b21-u11-03': {
    promptDe: 'Vervollständigen Sie das formelle Nomen-Attribut: 「再生可能エネルギーの普及（　）白書が公開された。」',
    explanationDe: 'Unmittelbar vor einem Nomen muss 「〜に関して」 in der attributiven Form 「〜に関する」 (oder 「〜に関しての」) stehen.',
  },
  'uc-b21-u11-04': {
    promptDe: 'Vervollständigen Sie die akademische Nominalgruppe: 「高齢化社会（　）地域医療の役割が問い直されている。」',
    explanationDe: 'Wenn eine Nominalgruppe direkt näher bestimmt wird, steht 「〜における + Nomen」 („die Rolle der regionalen Medizin in einer alternden Gesellschaft“).',
  },
  'uc-b21-u11-05': {
    promptDe: 'Wählen Sie die korrekte Form vor einem Verbsatz: 「個人情報保護の運用基準（　）、来週あらためて説明する。」',
    explanationDe: 'Vor einem Verb oder Teilsatz (nicht vor einem Nomen) steht die adverbiale Form 「〜に関して」.',
  },
  'uc-b21-u12-03': {
    promptDe: 'Grenzen Sie eine Bewertung auf ein bestimmtes Kriterium ein: 「初期費用の負担を抑えられる（　）、共同購入案は魅力的だ。」',
    explanationDe: '「〜という点では」 hebt innerhalb einer strukturierten Argumentation einen konkreten Bewertungsaspekt hervor („in dem Punkt, dass …“).',
  },
  'uc-b21-u12-04': {
    promptDe: 'Vervollständigen Sie: 「前回の試行テストの結果（　）、案内表示の文字サイズを拡大した。」',
    explanationDe: '「〜を踏まえて」 bedeutet „unter Berücksichtigung von X / gestützt auf die Ergebnisse von X“.',
  },
  'uc-b21-u12-05': {
    promptDe: 'Richten Sie ein Argument an einem bestimmten Gesichtspunkt aus: 「長期的な防災の（　）、河川敷の遊水地整備が重視されている。」',
    explanationDe: '「〜の観点から」 ordnet eine politische oder sachliche Bewertung ausdrücklich einer Perspektive zu („unter dem Gesichtspunkt …“).',
  },

  // ==================== Bunshō 2.7 B2.2 (31) ====================
  'uc-b22-u01-03': {
    promptDe: 'Wählen Sie das passende besondere Respektsverb für die Worte eines Ehrengastes: 「先ほど来賓の教授が貴重なお言葉を（　）。」',
    explanationDe: '「おっしゃる」 ist das Respektsverb für „sagen“ (für die Handlung des Gastes); 「申す」 ist bescheiden und darf nicht für Höhergestellte verwendet werden.',
  },
  'uc-b22-u01-04': {
    promptDe: 'Verwenden Sie das Respektspassiv korrekt für die Abreise des Direktors: 「所長は夕方の便で福岡へ（　）そうです。」',
    explanationDe: '「発つ → 発たれる」 bildet das schlanke Respektspassiv ohne doppeltes Keigo.',
  },
  'uc-b22-u02-03': {
    promptDe: 'Kündigen Sie Ihren morgigen Besuch im Büro des Geschäftspartners bescheiden an: 「明日午後二時に貴社へ（　）存じます。」',
    explanationDe: '「伺う」 ist das Kenjōgo-I-Verb für den eigenen Besuch oder das Fragen bei einem respektierten Gegenüber.',
  },
  'uc-b22-u02-04': {
    promptDe: 'Bieten Sie einem Besucher höflich an, seinen Mantel entgegenzunehmen: 「よろしければ、コートをお預かり（　）。」',
    explanationDe: '「お＋ます-Stamm＋いたします／します」 senkt die eigene, für das Gegenüber ausgeführte Handlung höflich ab.',
  },
  'uc-b22-u03-03': {
    promptDe: 'Eröffnen Sie eine Informationsveranstaltung höflich: 「それでは定刻となりましたので、説明会を開始（　）。」',
    explanationDe: '「〜させていただきます」 stellt die eigene Handlung bescheiden so dar, als geschehe sie mit freundlicher Zustimmung der Zuhörerschaft.',
  },
  'uc-b22-u03-04': {
    promptDe: 'Bitten Sie in einer Geschäfts-E-Mail sehr höflich um korrigierte Daten: 「修正後の一覧表を金曜日の正午までにお送り（　）。」',
    explanationDe: '「お＋ます-Stamm＋いただけますでしょうか」 (bzw. 「〜ていただけますでしょうか」) ist die höfliche Standardbitte im Geschäftsverkehr.',
  },
  'uc-b22-u04-03': {
    promptDe: 'Vervollständigen Sie die offizielle Ankündigung: 「来月の国際シンポジウムは、市民ホール（　）開催される。」',
    explanationDe: '「〜において」 kennzeichnet in formellen Texten Ort, Zeitpunkt oder Bereich eines Ereignisses.',
  },
  'uc-b22-u04-04': {
    promptDe: 'Wählen Sie den Satz, in dem die schriftsprachliche Kopula 「〜である」 grammatisch korrekt verwendet wird:',
    explanationDe: '「Nomen + である」 ist die schriftsprachliche Standardkopula und wird niemals mit 「だ」 oder 「ます」 kombiniert.',
  },
  'uc-b22-u05-03': {
    promptDe: 'Formulieren Sie eine belegbare, sachliche Schlussfolgerung: 「この調査結果は、地域交通網の見直しが効果を発揮した証拠だ（　）。」',
    explanationDe: '「〜といえる」 drückt ein begründetes, sachliches Urteil aus („man kann sagen, dass …“).',
  },
  'uc-b22-u05-04': {
    promptDe: 'Vervollständigen Sie die formelle Begriffsdefinition: 「持続可能な観光（　）、地域の環境と暮らしを守りながら交流を育む取り組みである。」',
    explanationDe: '「XとはYである」 ist die akademische und schriftsprachliche Standardstruktur zur Definition eines Begriffs.',
  },
  'uc-b22-u06-03': {
    promptDe: 'Vervollständigen Sie: 「五年間にわたる地道な森林再生（　）、清流に希少な魚が戻ってきた。」',
    explanationDe: '「〜の結果として」 verbindet einen dokumentierten Prozess ausdrücklich mit dessen Ergebnis („als Ergebnis von …“).',
  },
  'uc-b22-u06-04': {
    promptDe: 'Vervollständigen Sie: 「昨年の利用者アンケート（　）、開館時間を一時間延長する方針が決まった。」',
    explanationDe: '「〜に基づいて」 zeigt an, dass eine Richtlinie oder Entscheidung unmittelbar auf genannten Daten oder Vorschriften beruht.',
  },
  'uc-b22-u06-05': {
    promptDe: 'Vervollständigen Sie: 「参加者の習熟度（　）、三つの演習グループに分かれて実施します。」',
    explanationDe: '「〜に応じて」 bezeichnet die gezielte Anpassung einer Maßnahme an unterschiedliche Bedingungen oder Niveaus („je nach / entsprechend“).',
  },
  'uc-b22-u07-03': {
    promptDe: 'Vervollständigen Sie die formelle Eröffnungsansprache: 「新拠点の開設（　）、関係各位のご支援に深く御礼申し上げます。」',
    explanationDe: '「〜に際して」 markiert feierlich einen wichtigen Anlass oder Meilenstein („anlässlich …“).',
  },
  'uc-b22-u07-04': {
    promptDe: 'Wählen Sie das korrekte Attribut vor 「注意事項」: 「施設利用（　）注意事項を事前にご確認ください。」',
    explanationDe: '「〜に際しての + Nomen」 verknüpft den formellen Anlassmarker sauber mit einer nachfolgenden Nominalgruppe.',
  },
  'uc-b22-u07-05': {
    promptDe: 'Vervollständigen Sie die Ausschreibung: 「今回の市民合唱団は、経験の有無（　）どなたでも応募できます。」',
    explanationDe: '「〜を問わず」 zeigt allgemeine Teilnahmefähigkeit ungeachtet des genannten Merkmals (Alter, Erfahrung usw.).',
  },
  'uc-b22-u08-03': {
    promptDe: 'Vervollständigen Sie: 「標高が上がる（　）、周囲の植生は針葉樹林へと変わっていく。」',
    explanationDe: '「〜にしたがって」 drückt eine schrittweise Veränderung aus, die parallel zu einer anderen fortschreitet.',
  },
  'uc-b22-u08-04': {
    promptDe: 'Vervollständigen Sie: 「電子決済が普及する（　）、現金のみ対応の店舗は減少しつつある。」',
    explanationDe: '「〜につれて」 verbindet zwei allmähliche, natürlich miteinander einhergehende Entwicklungen (ohne bewusste Aufforderung im Hauptsatz).',
  },
  'uc-b22-u08-05': {
    promptDe: 'Vervollständigen Sie die Anweisung zur Befolgung von Regeln: 「避難訓練では、誘導員の指示（　）落ち着いて行動してください。」',
    explanationDe: 'Anders als 「につれて」 bezeichnet 「Nomen + にしたがって」 auch das Befolgen einer Anweisung, Regel oder eines Plans („gemäß …“).',
  },
  'uc-b22-u09-03': {
    promptDe: 'Führen Sie sachlich eine gegensätzliche Analyseperspektive ein: 「規制強化を歓迎する声がある一方で、市場の活力を削ぐ（　）。」',
    explanationDe: '「〜という見方もある」 stellt in einer ausgewogenen Darstellung neutral eine abweichende Sichtweise vor.',
  },
  'uc-b22-u09-04': {
    promptDe: 'Vervollständigen Sie: 「旧港湾地区の再開発計画（　）、市議会で白熱した議論が続いている。」',
    explanationDe: '「〜をめぐって」 bezeichnet den zentralen Streitpunkt, um den Debatten oder gegensätzliche Interessen kreisen.',
  },
  'uc-b22-u09-05': {
    promptDe: 'Stellen Sie die Kehrseite derselben Maßnahme dar: 「夜間営業の拡大は利用者に便利な（　）、従業員の勤務負担が課題となる。」',
    explanationDe: '「〜半面」 stellt zwei gegensätzliche Eigenschaften desselben Sachverhalts gegenüber („einerseits …, andererseits …“).',
  },
  'uc-b22-u10-03': {
    promptDe: 'Vervollständigen Sie: 「今年の郷土史展は、明治期の鉄道写真（　）約百点の資料を紹介している。」',
    explanationDe: '「〜を中心に」 benennt den inhaltlichen Mittelpunkt, um den weitere Exponate oder Beteiligte gruppiert sind.',
  },
  'uc-b22-u10-04': {
    promptDe: 'Vervollständigen Sie: 「この国際映画祭には、欧州やアジア（　）三十か国から作品が応募された。」',
    explanationDe: '「〜をはじめ（として）」 nennt zunächst die wichtigsten Vertreter und weitet dann auf die gesamte Gruppe aus.',
  },
  'uc-b22-u10-05': {
    promptDe: 'Wählen Sie die korrekte attributive Form vor 「共同研究チーム」: 「気候モデル（　）共同研究チームが発足した。」',
    explanationDe: 'Vor einem Nomen wird 「〜を中心に」 zu 「〜を中心とした」 (oder 「〜を中心とする」).',
  },
  'uc-b22-u11-03': {
    promptDe: 'Lehnen Sie eine Erstattung außerhalb der Richtlinien in formellem Geschäftsjapanisch ab: 「開封後の返品につきましては、規定上お受け（　）。」',
    explanationDe: '「お受け致しかねます」 verbindet bescheidenes 「致す」 mit 「かねる」 zu einer höflichen, aber klaren geschäftlichen Absage.',
  },
  'uc-b22-u11-04': {
    promptDe: 'Eröffnen Sie eine formelle Antwort zu einer Terminänderung: 「ご照会いただきました納期変更（　）、現在調整を進めております。」',
    explanationDe: '「〜につきましては」 ist die höfliche Geschäftsvariante von 「〜については」 zur Einführung eines formellen Themas.',
  },
  'uc-b22-u11-05': {
    promptDe: 'Welcher Satz verwendet 「〜致しかねます」 korrekt als höfliche Ablehnung (ohne Verwechslung mit dem Risikohinweis 「〜かねない」)?',
    explanationDe: 'Ein sinojapanisches Verbalnomen (「対応」) + 「致しかねます」 bildet eine korrekte höfliche Ablehnung; 「応じ＋致す」 ist fehlerhaft, und für Gefahrenwarnungen steht 「かねない」.',
  },
  'uc-b22-u12-03': {
    promptDe: 'Vervollständigen Sie das Fazit eines Grundsatzaufsatzes: 「公共インフラの更新計画は、短期的な採算だけでなく将来世代の安全を基準に議論する（　）。」',
    explanationDe: '「〜べきである」 formuliert in Aufsätzen und Konzeptpapieren eine sachlich begründete Sollensforderung.',
  },
  'uc-b22-u12-04': {
    promptDe: 'Heben Sie den allein entscheidenden Faktor eines Teamerfolgs hervor: 「今回の成功は、現場の地道な検証を積み重ねた成果（　）。」',
    explanationDe: '「〜にほかならない」 betont nachdrücklich, dass X „nichts anderes als / genau“ die eigentliche Ursache ist.',
  },
  'uc-b22-u12-05': {
    promptDe: 'Vervollständigen Sie die formelle Empfehlung: 「急速な技術変化の時代には、一次情報を冷静に見極める力（　）。」',
    explanationDe: '「〜が求められる」 drückt in formeller Argumentation eine gesellschaftliche oder institutionelle Anforderung objektiv aus („ist gefragt / wird verlangt“).',
  },

  // ==================== Bunshō 2.7 C1.1 (25) ====================
  'uc-c11-u01-03': {
    promptDe: 'Vervollständigen Sie: 「この水利改革の影響は農業分野（　）、周辺都市の産業構造全体に及んだ。」',
    explanationDe: '「〜にとどまらず」 zeigt an, dass eine Wirkung nicht beim ersten Bereich haltmacht, sondern deutlich weiterreicht („nicht auf X beschränkt“).',
  },
  'uc-c11-u01-04': {
    promptDe: 'Vervollständigen Sie den akademischen Satz: 「その発掘資料は歴史学（　）、言語学の研究者からも高く注目されている。」',
    explanationDe: '「〜のみならず」 ist die gehobene schriftsprachliche Entsprechung zu 「〜だけでなく」 und verbindet sich natürlich mit 「も」 im zweiten Teil.',
  },
  'uc-c11-u02-03': {
    promptDe: 'Vervollständigen Sie: 「賛成意見（　）反対意見（　）、根拠を示した発言はすべて議事録に残す。」',
    explanationDe: '「AであれBであれ」 besagt formell, dass die Hauptaussage unabhängig davon gilt, ob A oder B zutrifft („ob A oder B“).',
  },
  'uc-c11-u02-04': {
    promptDe: 'Drücken Sie die Zwecklosigkeit einer Überarbeitung nach Fristablauf aus: 「今さら予算案を書き直し（　）、今期の議決には間に合わない。」',
    explanationDe: '「Verb-た-Form + ところで」 betont, dass selbst bei Ausführung der Handlung kein positives Ergebnis mehr erzielt wird.',
  },
  'uc-c11-u03-03': {
    promptDe: 'Vervollständigen Sie: 「恩師の記念講演（　）、どれほど多忙でも駆けつけるつもりだ。」',
    explanationDe: '「〜とあれば」 benennt einen besonderen, stark motivierenden Anlass („wenn es um X geht / angesichts eines solchen Anlasses …“).',
  },
  'uc-c11-u03-04': {
    promptDe: 'Drücken Sie die ernste Folge einer Beschädigung einer seltenen Handschrift aus: 「この古文書に少しでも水滴を落とそう（　）、修復は極めて困難になる。」',
    explanationDe: '「Volitionalform + ものなら」 warnt vor gravierenden Folgen, falls das genannte Ereignis tatsächlich eintreten sollte.',
  },
  'uc-c11-u04-03': {
    promptDe: 'Wählen Sie den Konnektor, der eine genaue Erläuterung bzw. Umformulierung einleitet: 「本協定は五年ごとの自動更新制を採用している。（　）、特段の申出がない限り効力は継続する。」',
    explanationDe: '「すなわち」 leitet eine direkte Entsprechung oder Präzisierung ein („das heißt / nämlich“), während 「それゆえ」 eine kausale Folgerung („daher“) markiert.',
  },
  'uc-c11-u04-04': {
    promptDe: 'Lesen Sie: 「部長は新人の案に目を通すと、すぐに修正点を書き出して渡してくれた。」 Wer ist der unausgesprochene Empfänger von 「渡してくれた」?',
    optionsDe: [
      '部長自身 (der Abteilungsleiter selbst)',
      '話し手側（新人である私／私たち）(die Sprecherseite / eigene Gruppe)',
      '外部の取引先 (ein externer Geschäftspartner)',
      '文脈からは全く特定できない (aus dem Kontext überhaupt nicht bestimmbar)',
    ],
    explanationDe: 'Das Hilfsverb 「〜てくれた」 verankert den unausgesprochenen Empfänger grammatisch beim Sprecher bzw. bei dessen eigener Gruppe (Uchi).',
  },
  'uc-c11-u05-03': {
    promptDe: 'Drücken Sie tiefen formellen Dank aus: 「長年にわたり郷土資料館を支えてくださった皆様のご尽力に、感謝（　）。」',
    explanationDe: '「感謝に堪えない／遺憾に堪えない」 drückt ein tiefes, kaum zu fassendes Gefühl in gehobener Form aus („zutiefst dankbar / überaus bedauerlich“).',
  },
  'uc-c11-u05-04': {
    promptDe: 'Weisen Sie behutsam auf eine leichte analytische Schieflage hin: 「この報告書は短期的な数値指標ばかりを重視する（　）。」',
    explanationDe: '「〜きらいがある」 kritisiert in formellen Kommentaren taktvoll eine eher ungünstige Tendenz oder Einseitigkeit.',
  },
  'uc-c11-u06-03': {
    promptDe: 'Vervollständigen Sie: 「その災害対策マニュアルは自治体職員（　）、地域の自主防災組織でも活用されている。」',
    explanationDe: '「〜はもとより」 setzt den ersten Bereich als selbstverständlich voraus und erweitert auf einen weiteren, breiteren Kreis („ganz selbstverständlich X, und auch Y“).',
  },
  'uc-c11-u06-04': {
    promptDe: 'Heben Sie den extremsten Fall einer Problemreihe hervor: 「設備の老朽化が各所で進んでおり、旧別館（　）屋根の一部が崩落しかけている。」',
    explanationDe: '「〜に至っては」 stellt den drastischsten oder alarmierendsten Einzelfall heraus („was vollends X betrifft …“).',
  },
  'uc-c11-u06-05': {
    promptDe: 'Welcher Satz verwendet 「〜はもとより」 korrekt so, dass SOWOHL das erste ALS AUCH das zweite Element zutreffen?',
    explanationDe: '「〜はもとより」 bejaht den ersten Punkt als gegebene Tatsache und fügt einen zweiten hinzu; bei verneinten Fehlschlägen wie in B–D steht stattdessen 「どころか」.',
  },
  'uc-c11-u07-03': {
    promptDe: 'Bestimmen Sie das schriftsprachliche Verbot für „Das geschützte Feuchtgebiet darf nicht betreten werden“: 「保護湿地内に立ち入る（　）。」',
    explanationDe: '「Verb-Wörterbuchform + べからず」 ist ein klassisch-formelles Verbot auf Hinweistafeln und in Grundsätzen („darf nicht …“).',
  },
  'uc-c11-u07-04': {
    promptDe: 'Drücken Sie aus, dass eine Entscheidung innerlich kaum zu akzeptieren ist: 「当事者への聴取を欠いた今回の決定は、到底納得し（　）。」',
    explanationDe: '「Verb-ます-Stamm + がたい」 verbindet sich mit geistig-psychischen Verben (理解・納得・想像・許す) und bezeichnet tiefe innere Unmöglichkeit.',
  },
  'uc-c11-u07-05': {
    promptDe: 'Drücken Sie die unausweichliche Wirkung eines Dokumentarfilms auf das Publikum aus: 「戦後の庶民の暮らしを描いたその記録映画は、観る者の胸を打た（　）。」',
    explanationDe: '「〜ずにはおかない」 beschreibt einen äußeren Anlass, der bei anderen unausweichlich eine Reaktion hervorruft (während 「〜ずにはいられない」 den eigenen unbezwingbaren Impuls bezeichnet).',
  },
  'uc-c11-u08-03': {
    promptDe: 'Vervollständigen Sie die offizielle Schlussbekanntmachung: 「旧システムによる受付は、今月末日（　）終了いたします。」',
    explanationDe: '「Zeitpunkt + をもって」 markiert in offiziellen Mitteilungen den genauen End- oder Stichtag („mit Ablauf von …“).',
  },
  'uc-c11-u08-04': {
    promptDe: 'Vervollständigen Sie die rechtliche Prüfaussage: 「現行の個人情報保護条例（　）、申請内容の妥当性を審査する。」',
    explanationDe: '「〜に照らして」 bedeutet „im Lichte von / gemessen an“ einem Gesetz, Grundsatz oder Präzedenzfall.',
  },
  'uc-c11-u08-05': {
    promptDe: 'Vervollständigen Sie die formelle Zusicherung: 「関係機関の連携を密にし、誠意（　）再発防止に取り組む所存である。」',
    explanationDe: 'In Wendungen wie 「誠意をもって／書面をもって」 bezeichnet 「をもって」 das formelle Mittel oder die Haltung („mit Aufrichtigkeit / schriftlich“).',
  },
  'uc-c11-u09-03': {
    promptDe: 'Welche Erzähltechnik zeigt sich im mittleren Satz der Passage 「健は古い駅舎の時計を見上げた。もう最終列車は出てしまったのだろうか。待合室には誰もいなかった。」?',
    explanationDe: 'Durch den Wegfall von Anführungszeichen und 「と思った」 bei Beibehaltung von 「〜のだろうか」 verschmilzt der innere Gedanke der Figur als erlebte Rede (自由間接話法) direkt mit dem Erzählertext.',
  },
  'uc-c11-u09-04': {
    promptDe: 'Vervollständigen Sie die literarische Beschreibung: 「夜明け前の古い港町は、時間が止まった（　）静まり返っていた。」',
    explanationDe: '「〜かのように」 vermittelt einen anschaulichen bildhaften Eindruck („als wäre die Zeit selbst stehen geblieben“).',
  },
  'uc-c11-u09-05': {
    promptDe: 'Vervollständigen Sie den jahreszeitlichen literarischen Satz: 「梅のつぼみがふくらみ、谷あいの風もようやく（　）きた。」',
    explanationDe: '「Nomen + めく」 (「春めく・謎めく・皮肉めく」) drückt aus, dass etwas spürbar den Hauch einer Jahreszeit oder Stimmung annimmt.',
  },
  'uc-c11-u10-03': {
    promptDe: 'Welcher Satz prüft eine Prämisse kritisch, statt sie ungeprüft zu übernehmen?',
    explanationDe: 'Kritische Argumentationsanalyse legt verdeckte Voraussetzungen (「〜という前提に依存しており」) offen und überprüft deren Deckung mit der Realität.',
  },
  'uc-c11-u10-04': {
    promptDe: 'Formulieren Sie eine sehr enge, zurückhaltende Einräumung: 「費用対効果の面だけを切り取れば、一定の成果があった（　）が、長期的課題は残る。」',
    explanationDe: '「〜とは言えなくもない」 nutzt doppelte Verneinung für eine äußerst behutsame Teilkonzession („man kann nicht gänzlich bestreiten, dass …“).',
  },
  'uc-c11-u10-05': {
    promptDe: 'Relativieren Sie eine überzogene Deutung sachlich: 「現段階で公表された数値は速報値（　）、確定評価にはさらなる検証が要る。」',
    explanationDe: '「〜に過ぎない／に過ぎず」 begrenzt die Aussagekraft nüchtern („ist lediglich ein vorläufiger Wert“).',
  },

  // ==================== Bunshō 2.7 C1.2 (20) ====================
  'uc-c12-u01-03': {
    promptDe: 'Vervollständigen Sie die Kernthese eines Leitartikels: 「制度疲労が放置されてきた背景にあるのは、現場の声を吸い上げる仕組みの欠如（　）。」',
    explanationDe: '「〜にほかならない」 spitzt die These präzise auf die eigentliche Grundursache zu („ist nichts anderes als …“).',
  },
  'uc-c12-u01-04': {
    promptDe: 'Vervollständigen Sie die formelle politische Präambel: 「近年相次ぐ豪雨災害の甚大な被害（　）、流域治水計画を全面的に改定した。」',
    explanationDe: '「〜に鑑み（て）」 steht in offiziellen Erklärungen für eine gründliche Abwägung schwerwiegender Ereignisse oder Erfahrungen („angesichts …“).',
  },
  'uc-c12-u02-03': {
    promptDe: 'Welcher Satz führt wirtschaftliche und ökologische Gesichtspunkte differenziert zusammen, statt eine einseitige Parole zu formulieren?',
    explanationDe: 'Echte multiperspektivische Synthese wägt unterschiedliche Prioritäten ab (「〜を重視しつつも」) und schlägt einen praktikablen Ausgleich vor.',
  },
  'uc-c12-u02-04': {
    promptDe: 'Vervollständigen Sie: 「職人技による繊細な木組みが、自然光を採り入れる設計（　）、独特の安らぎを生んでいる。」',
    explanationDe: '「AがBと相まって」 beschreibt zwei Faktoren, die harmonisch oder kumulativ zusammenwirken und eine gesteigerte Wirkung erzeugen.',
  },
  'uc-c12-u03-03': {
    promptDe: 'Formulieren Sie eine sachlich-abgewogene Kritik: 「手順書は改訂されたものの、緊急時の判断基準としてはなお十分（　）。」',
    explanationDe: '「〜とは言い難い」 drückt eine beherrschte, formelle Kritik aus („lässt sich kaum als ausreichend bezeichnen“).',
  },
  'uc-c12-u03-04': {
    promptDe: 'Vervollständigen Sie die formelle Würdigung: 「十年にわたり地域の古文書を無償で目録化し続けた功績は、特筆（　）。」',
    explanationDe: '「Nomen/Verb + に値する」 bescheinigt formell, dass eine Leistung besondere Erwähnung, Lob oder Vertrauen verdient.',
  },
  'uc-c12-u04-03': {
    promptDe: 'Vervollständigen Sie die wissenschaftliche Einordnung: 「本研究において、方言の語末表現は単なる装飾ではなく、対人距離を調整する中核装置（　）。」',
    explanationDe: '「〜と位置づけられる」 ordnet ein Phänomen systematisch innerhalb eines wissenschaftlichen oder politischen Bezugsrahmens ein („wird verortet als …“).',
  },
  'uc-c12-u04-04': {
    promptDe: 'Berichten Sie über einen empirischen Zusammenhang, ohne ihn überzubewerten: 「出土した土器の分布変化は、当時すでに広域交易網が形成されていた可能性（　）。」',
    explanationDe: '「〜を示唆する」 ist der wissenschaftliche Standardausdruck dafür, worauf empirische Befunde hindeuten, ohne einen endgültigen Beweis zu behaupten.',
  },
  'uc-c12-u05-03': {
    promptDe: 'Geben Sie eine umsichtige fachliche Risikoempfehlung: 「システム移行当日の不測の事態に備え、事前バックアップは二重に取ってある（　）。」',
    explanationDe: '「〜に越したことはない」 empfiehlt eine vernünftige Vorsichtsmaßnahme („nichts ist besser, als … zu haben“).',
  },
  'uc-c12-u05-04': {
    promptDe: 'Vervollständigen Sie den Expansionsbericht: 「金沢での旗艦店開業（　）、北陸各地で伝統工芸の体験拠点が相次いで設けられた。」',
    explanationDe: '「〜を皮切りに（して）」 bezeichnet ein Auftaktereignis, dem eine rasche Folge ähnlicher Entwicklungen nachzieht.',
  },
  'uc-c12-u06-03': {
    promptDe: 'Betonen Sie, dass gerade die überwundene Schwierigkeit den Wert hervorbringt: 「幾度もの試行錯誤を重ねた（　）、揺るぎない技術が培われたのである。」',
    explanationDe: '「〜からこそ」 hebt genau den ausschlaggebenden Grund für ein bemerkenswertes Ergebnis hervor („gerade weil …“).',
  },
  'uc-c12-u06-04': {
    promptDe: 'Benennen Sie eine unverzichtbare Grundbedingung in überzeugender Prosa: 「地域住民との継続的な対話（　）、真のまちづくりは実現し得ない。」',
    explanationDe: '「XなくしてYない」 betont formell, dass Y ohne das unverzichtbare Fundament X nicht verwirklicht werden kann.',
  },
  'uc-c12-u07-03': {
    promptDe: 'Welche Wirkung erzielt der Verzicht auf eine ausdrückliche kausale Erklärung in 「軒先の風鈴が一度だけ鳴った。返事は、まだ来ない。それでよかったのかもしれない。」?',
    explanationDe: 'Bewusste Auslassung und vorsichtiges Abwägen (「かもしれない」) erzeugen einen offenen emotionalen Nachklang (余韻), den die Leserschaft selbst erschließt.',
  },
  'uc-c12-u07-04': {
    promptDe: 'Vervollständigen Sie die gehobene literarische Beschreibung: 「霧の彼方に浮かぶ五重塔は、古の絵巻から抜け出した（　）佇んでいた。」',
    explanationDe: '「〜かのごとく」 ist die gehobene schriftsprachliche Entsprechung zu 「〜かのように」 („als sei sie einer alten Bildrolle entstiegen“).',
  },
  'uc-c12-u08-03': {
    promptDe: 'Welcher Übergang wechselt bei einer formellen Präsentation sauber vom sachlichen Folienfazit (常体) zur höflichen mündlichen Anrede an externe Gäste (敬語)?',
    explanationDe: 'Die klare Trennung zwischen sachlichem Ergebnissatz und höflicher Einladung an externe Gäste (「ご高覧いただければ幸いです」) wahrt professionelle Registerpräzision.',
  },
  'uc-c12-u08-04': {
    promptDe: 'Sie müssen auf eine Rechenunstimmigkeit im Entwurf eines Partnerunternehmens hinweisen, ohne das Gegenüber bloßzustellen. Welche Formulierung passt am besten?',
    explanationDe: 'Wendungen wie 「大変恐縮ですが」 und 「念のため再度ご確認いただけますでしょうか」 wahren das Gesicht des Gegenübers und stellen zugleich sachliche Genauigkeit sicher.',
  },
  'uc-c12-u09-03': {
    promptDe: 'Wenn Sie eine Fachprognose für Bürgerinnen und Bürger ohne Fachhintergrund vermitteln, welche Formulierung ordnet die Quelle neutral zu, ohne eigene Gewissheit zu behaupten?',
    explanationDe: 'Die Verbindung von 「〜によれば」 und 「見込みだという」 vermittelt Fachprognosen sachgetreu und macht Quelle wie Einschätzungscharakter transparent.',
  },
  'uc-c12-u09-04': {
    promptDe: 'Leiten Sie eine knappe Synthese dreier Vorschläge ein: 「三つの提言の共通点（　）、人材育成と現場裁量の拡大の二点に集約される。」',
    explanationDe: '「〜を要約すると」 signalisiert ausdrücklich eine analytische Bündelung komplexer Beiträge auf zentrale Kernpunkte.',
  },
  'uc-c12-u10-03': {
    promptDe: 'Wählen Sie die kohäsive Fortsetzung für 「伝統工芸の担い手不足は深刻化の一途をたどっている。（　）、若手職人が海外市場へ直接発信する新たな動きも芽生えつつある。」:',
    explanationDe: '「一方で」 („demgegenüber / zugleich“) schlägt in formellen Texten elegant den Bogen von einem ernsten Problem hin zu einer neuen Gegenbewegung.',
  },
  'uc-c12-u10-04': {
    promptDe: 'Nach Prüfung eines knappen Zeitplans antwortet eine japanische Projektleitung: 「ご提案の趣旨はよく分かりました。ただ、来週中の実装となると少し検討が必要かもしれませんね。」 Welche pragmatische Deutung trifft am genauesten zu?',
    explanationDe: 'In der japanischen Geschäftspragmatik dient 「趣旨は分かりました。ただ…検討が必要かもしれません」 als höfliches, gesichtswahrendes Signal, dass der vorgeschlagene Termin praktisch nicht haltbar ist.',
  },
};
