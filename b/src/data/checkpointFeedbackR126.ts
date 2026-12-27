import type {LevelId,UiLanguage} from '../types/curriculum';
type Feedback=[string,string,string];
const explanations:Record<LevelId,Feedback[]>={
 'A1.1':[
 ["に marks the location where something exists: 机の上に本があります.", "に는 물건이 존재하는 장소를 표시합니다: 机の上に本があります.", "に bezeichnet den Ort, an dem etwas existiert: 机の上に本があります."],
 ["The contrast 朝は…が、夜は… calls for 見ません, the polite negative. 見ませんか is an invitation.", "아침에는 보지만 밤에는 보지 않는 대조입니다. 見ません은 정중한 부정이고 見ませんか는 권유입니다.", "Der Gegensatz morgens–abends verlangt 見ません, die höfliche Verneinung. 見ませんか ist eine Einladung."],
 ['傘をさす means to open/hold up an umbrella. The rain and the verb さす are the clues.','傘をさす는 우산을 쓰다입니다. 비와 동사 さす가 단서입니다.','傘をさす bedeutet einen Schirm aufzuspannen. Regen und das Verb さす sind die Hinweise.'],
 ['山 alone here is やま (mountain). 川 is かわ and 空 is そら.','여기서 山 단독은 やま(산)입니다. 川는 かわ, 空는 そら입니다.','山 allein lautet hier やま (Berg). 川 ist かわ, 空 ist そら.'],
 ['月曜日はおやすみです: Monday is closed. The opening hours apply Tuesday through Sunday.','月曜日はおやすみです: 월요일은 휴무입니다. 영업시간은 화요일부터 일요일까지입니다.','月曜日はおやすみです: montags geschlossen. Die Öffnungszeiten gelten Dienstag bis Sonntag.'],
 ['うちでべんきょうします states studying at home; がっこうへいきません excludes school.','うちでべんきょうします는 집에서 공부한다는 뜻입니다. 학교에는 가지 않습니다.','うちでべんきょうします heißt zu Hause lernen; がっこうへいきません schließt die Schule aus.']
 ],
 'A1.2':[
 ["A request uses て-form + ください: 撮る becomes 撮って, including small っ.", "요청은 て형+ください입니다. 撮る는 촉음이 있는 撮って가 됩니다.", "Eine Bitte nutzt て-Form + ください: 撮る wird zu 撮って mit kleinem っ."],
 ['と with 一緒に identifies your companion. を would mark an object; へ a direction.','一緒に와 함께 쓰는 と는 함께하는 사람을 나타냅니다. を는 목적어, へ는 방향입니다.','と mit 一緒に bezeichnet die Begleitperson. を wäre Objekt, へ Richtung.'],
 ['開きます means opens, the opposite of 閉まります. The morning/evening contrast supplies the clue.','開きます는 문을 열다(영업 시작)로 閉まります의 반대입니다. 아침과 저녁의 대조가 단서입니다.','開きます heißt öffnet, Gegenteil von 閉まります. Morgens und abends bilden den Kontrast.'],
 ['入口 is いりぐち, an entrance. 出口 is でぐち; きっぷ means ticket.','入口는 いりぐち(입구), 出口는 でぐち(출구), きっぷ는 표입니다.','入口 heißt いりぐち (Eingang), 出口 でぐち (Ausgang), きっぷ Fahrkarte.'],
 ['でも introduces an exception: magazines must be read inside the library, even though books can be borrowed.','でも가 예외를 도입합니다. 책은 빌릴 수 있지만 잡지는 도서관 안에서 읽어야 합니다.','でも leitet eine Ausnahme ein: Zeitschriften dort lesen, obwohl Bücher ausleihbar sind.'],
 ['歩いて十五分 gives walking time, fifteen minutes, not 五十分 (fifty) or 五分 (five).','歩いて十五分은 걸어서 15분입니다. 五十分은 50분, 五分은 5분입니다.','歩いて十五分 bedeutet 15 Minuten zu Fuß, nicht 50 (五十分) oder 5 (五分).']
 ],
 'A2.1':[
 ["Permission uses て-form + もいいですか: 撮る becomes 撮って.", "허락은 て형+もいいですか입니다. 撮る는 撮って가 됩니다.", "Erlaubnis nutzt て-Form + もいいですか: 撮る wird zu 撮って."],
 ["Dictionary form + つもりです states an intention or plan to travel.", "사전형+つもりです는 여행할 의도나 계획을 나타냅니다.", "Grundform + つもりです drückt die Absicht aus, zu verreisen."],
 ['相談する means consult someone about a problem; forgetting a wallet motivates asking station staff for help.','相談する는 문제에 대해 상담하다입니다. 지갑을 두고 온 상황에서 역 직원과 상의합니다.','相談する heißt jemanden wegen eines Problems um Rat fragen; die vergessene Geldbörse ist der Anlass.'],
 ['予定を変更する means change a plan. 変更 combines change (変) and alteration (更).','予定を変更する는 일정을 변경하다입니다. 変更이 올바른 표기입니다.','予定を変更する heißt einen Plan ändern. 変更 ist die korrekte Schreibung.'],
 ['公園から市民会館に変更: the venue changes. 午後二時のまま means the time stays the same.','공원에서 시민회관으로 장소가 변경됩니다. 午後二時のまま는 시간이 그대로라는 뜻입니다.','Vom Park ins Bürgerzentrum: Der Ort ändert sich. 午後二時のまま heißt die Uhrzeit bleibt.'],
 ['受け取りが難しければ signals a condition; the requested action is 電話で時間を変更してください.','受け取りが難しければ는 조건이며, 전화로 시간을 변경하라는 안내입니다.','受け取りが難しければ ist die Bedingung; die gewünschte Handlung ist, telefonisch die Zeit zu ändern.']
 ],
 'A2.2':[
 ["ておく means doing something in advance: save the map to prepare for tomorrow’s trip.", "ておく는 미리 해 두다입니다. 내일 여행에 대비해 지도를 저장합니다.", "ておく heißt etwas im Voraus tun: die Karte für morgen speichern."],
 ['重すぎて gives the reason; 運べません is the negative potential of 運ぶ, cannot carry.','重すぎて가 이유이고 運べません은 運ぶ의 가능형 부정입니다.','重すぎて nennt den Grund; 運べません ist der negative Potentialis von 運ぶ.'],
 ['サイズを交換する means exchange for another size. 案内 is guidance; 出席 is attendance.','サイズを交換する는 다른 크기로 교환하다입니다. 案内는 안내, 出席은 출석입니다.','サイズを交換する heißt gegen eine andere Größe tauschen. 案内 ist Führung, 出席 Anwesenheit.'],
 ['受付 is read うけつけ, reception/registration desk.','受付는 うけつけ로 읽으며 접수(처)를 뜻합니다.','受付 liest sich うけつけ: Empfang oder Anmeldung.'],
 ['参加できなくなった方 identifies people who cancel; 前日までにメールでお知らせください gives the deadline and method.','参加できなくなった方는 취소할 사람, 前日までにメール는 전날까지 이메일로 알리라는 뜻입니다.','参加できなくなった方 meint Absagende; 前日までにメール nennt Frist und Mitteilungsweg.'],
 ['The speaker asks whether the window seat is occupied, then explicitly says 窓のそばに座りたい.','창가 자리를 쓰는지 묻고 窓のそばに座りたい라고 명확히 말합니다.','Die Person fragt, ob der Fensterplatz belegt ist, und sagt ausdrücklich, dort sitzen zu wollen.']
 ],
 'B1.1':[
 ["Negative form + うちに means while the situation still holds: write it before forgetting.", "부정형+うちに는 상황이 계속되는 동안입니다. 잊기 전에 기록해 둡니다.", "Negative Form + うちに heißt solange der Zustand andauert: vor dem Vergessen notieren."],
 ['利用されています is passive; 社会人にも marks another group of users after 学生だけでなく.','利用されています는 수동형이며 社会人にも는 학생 외에 이용하는 사람을 표시합니다.','利用されています ist passiv; 社会人にも nennt neben Studierenden eine weitere Nutzergruppe.'],
 ['日程を調整する means coordinate/reschedule dates. The overlapping plans motivate adjustment.','日程を調整する는 일정을 조정하다입니다. 일정이 겹쳤다는 것이 단서입니다.','日程を調整する heißt Termine abstimmen; die Überschneidung ist der Anlass.'],
 ['提出する means submit documents. 提出 is the conventional written form.','提出する는 서류를 제출하다이며 정확한 한자는 提出입니다.','提出する heißt Unterlagen einreichen. 提出 ist die korrekte Schreibung.'],
 ['廃棄を減らしながら、客にも買いやすい価格 explicitly gives both reducing waste and affordability.','廃棄を減らしながら、客にも買いやすい価格는 폐기 감소와 구매 편의를 모두 말합니다.','廃棄を減らしながら、客にも買いやすい価格 nennt weniger Abfall und erschwingliche Preise.'],
 ['印刷する必要はありません rules out paper; 端末を持参してください requires a device.','印刷할 필요는 없고 端末を持参してください는 단말기를 가져오라는 뜻입니다.','印刷する必要はありません schließt den Ausdruck aus; 端末を持参してください verlangt ein Gerät.']
 ],
 'B1.2':[
 ["にもかかわらず contrasts adequate preparation with an unexpected equipment failure.", "にもかかわらず는 충분히 준비했는데도 기기가 고장난 예상 밖 결과를 나타냅니다.", "にもかかわらず kontrastiert gute Vorbereitung mit einem unerwarteten Geräteausfall."],
 ['確認してもらってから sets the order: have someone confirm, then reply.','確認してもらってから는 상대에게 확인받은 다음 답한다는 순서입니다.','確認してもらってから nennt die Reihenfolge: bestätigen lassen, dann antworten.'],
 ['意見をもとに means based on opinions; 外 and 横 do not express the basis of a decision.','意見をもとに는 의견을 바탕으로입니다. 外와 横은 근거를 나타내지 않습니다.','意見をもとに heißt auf Grundlage von Meinungen; 外 und 横 drücken diese Grundlage nicht aus.'],
 ['延期 is えんき, postponement. 演技 (acting) is えんぎ.','延期는 えんき(연기)입니다. 演技(연기하다)는 えんぎ입니다.','延期 lautet えんき (Verschiebung); 演技 (Schauspiel) lautet えんぎ.'],
 ['優先的に案内 means priority notification; 保証するものではない explicitly denies guaranteed participation.','優先的に案内는 우선 안내이며 保証するものではない는 참가 보장이 아님을 명시합니다.','優先的に案内 heißt bevorzugte Benachrichtigung; 保証するものではない verneint eine Teilnahmegarantie.'],
 ['急ぎでなければ and 来月に回せないでしょうか make a conditional request to postpone non-urgent purchases.','急ぎでなければ(급하지 않다면)와 来月に回せないでしょうか는 급하지 않은 구매를 다음 달로 미루자는 요청입니다.','急ぎでなければ und 来月に回せないでしょうか sind eine bedingte Bitte, nicht dringende Käufe zu verschieben.']
 ],
 'B2.1':[
 ["ものの acknowledges the advantages but contrasts them with uncertainty about cost.", "ものの는 장점을 인정하면서 비용 전망이 불확실하다는 점을 대조합니다.", "ものの erkennt die Vorteile an, kontrastiert sie aber mit ungewissen Kosten."],
 ['〜からといって …とは限らない rejects a generalization from someone’s expertise.','〜からといって…とは限らない는 전문가라는 이유만으로 일반화할 수 없음을 나타냅니다.','〜からといって …とは限らない weist eine Verallgemeinerung aufgrund von Expertise zurück.'],
 ['双方が譲歩する means both sides make concessions; 合意に至った gives the result.','双方が譲歩する는 양측이 양보하다입니다. 合意に至った는 합의에 이르렀음을 말합니다.','双方が譲歩する heißt beide Seiten machen Zugeständnisse; 合意に至った nennt das Ergebnis.'],
 ['問題点を指摘する means point out problems; 指摘 is the standard spelling.','問題点を指摘する는 문제점을 지적하다입니다.','問題点を指摘する heißt auf Probleme hinweisen; 指摘 ist die Standardschreibung.'],
 ['継続率は低いまま and 利用開始後の支援を改善する必要 state the continuing problem and recommended priority.','継続率は低いまま와 利用開始後の支援を改善する必要가 문제와 우선 과제를 명시합니다.','継続率は低いまま und 利用開始後の支援を改善する必要 benennen das Problem und die Priorität.'],
 ['期限は変わりません; the exception permits submission if the preliminary number is explicitly labeled 暫定値.','기한은 그대로이며 暫定値라고 명시하면 제출할 수 있다는 예외입니다.','期限は変わりません; die Ausnahme erlaubt Abgabe, wenn die Zahl als 暫定値 gekennzeichnet wird.']
 ],
 'B2.2':[
 ['Negative + 限り means as long as the condition remains unmet. Publication depends on a completed safety check.','부정형+限り는 조건이 충족되지 않는 한이라는 뜻입니다. 안전 확인 전에는 공개할 수 없습니다.','Negative Form + 限り heißt solange die Bedingung nicht erfüllt ist. Veröffentlichung erst nach Sicherheitsprüfung.'],
 ["半面 contrasts two sides of online lectures: saving travel time versus difficulty asking spontaneous questions.", "半面은 온라인 강의의 양면성을 나타냅니다. 이동 시간 절약과 즉석 질문의 어려움입니다.", "半面 stellt zwei Seiten des Onlineunterrichts gegenüber: weniger Anfahrt, schwierigeres spontanes Fragen."],
 ['整合性 means consistency between sources; 矛盾しないか is the clue.','整合性은 자료 간 일관성입니다. 矛盾しないか가 단서입니다.','整合性 bedeutet Widerspruchsfreiheit zwischen Quellen; 矛盾しないか ist der Hinweis.'],
 ['是正 is ぜせい (correction of an improper situation).','是正는 ぜせい(잘못을 시정함)입니다.','是正 liest sich ぜせい (Korrektur eines Missstands).'],
 ['年齢と経済的困難は必ずしも一致しない explains why age alone is an inadequate criterion.','年齢と経済的困難は必ずしも一致しない는 연령만으로 곤란을 판단할 수 없는 이유입니다.','年齢と経済的困難は必ずしも一致しない erklärt, warum Alter allein kein ausreichendes Kriterium ist.'],
 ['反対というわけではありません rejects an outright opposition reading; 施行日だけは再検討 specifies the requested change.','전면 반대가 아님을 말하고 施行日だけは再検討로 시행일 재검토만 요청합니다.','反対というわけではありません verneint grundsätzlichen Widerstand; 施行日だけは再検討 präzisiert den Wunsch.']
 ],
 'C1.1':[
 ["たところで presents an action that would not change the result: hurrying cannot undo a missed deadline.", "たところで는 행동해도 결과가 바뀌지 않음을 나타냅니다. 이미 기한이 지나 서둘러도 소용없습니다.", "たところで nennt eine Handlung, die nichts mehr ändert: Eile macht die verstrichene Frist nicht rückgängig."],
 ["基準に照らして means judging against a published standard rather than a personal impression.", "基準に照らして는 개인적 인상이 아닌 공개된 기준에 비추어 판단한다는 뜻입니다.", "基準に照らして heißt anhand eines veröffentlichten Maßstabs beurteilen."],
 ['ないがしろにする means neglect or disregard something; prioritizing short-term outcomes supplies the contrast.','ないがしろにする는 소홀히 여기다입니다. 단기 성과 중시와 대조됩니다.','ないがしろにする heißt etwas vernachlässigen; der Vorrang kurzfristiger Erfolge bildet den Kontrast.'],
 ['補完 means complement or make up for missing functions. 保管 means store and 補間 means interpolate.','補完은 부족한 것을 보완하다, 保管은 보관, 補間은 보간입니다.','補完 heißt Fehlendes ergänzen, 保管 aufbewahren, 補間 interpolieren.'],
 ['公開範囲だけでなく、説明責任のあり方も calls for both transparency and accountability, not merely more disclosure.','公開範囲だけでなく、説明責任のあり方も는 공개 범위와 설명 책임을 함께 논의하라는 뜻입니다.','公開範囲だけでなく、説明責任のあり方も fordert die Prüfung von Offenlegung und Rechenschaft zugleich.'],
 ['The speaker distinguishes replicated correlation from evidence of causality; additional verification is required before intervention.','상관관계 재현과 인과관계 증거를 구분합니다. 개입을 위해 추가 검증이 필요합니다.','Die Person unterscheidet replizierte Korrelation von Kausalbelegen; vor einer Intervention ist weitere Prüfung nötig.']
 ],
 'C1.2':[
 ['なくして expresses a necessary condition; 実現はあり得ない means realization is impossible without agreement.','なくして는 필수 조건이며 実現はあり得ない는 합의 없이는 실현 불가능하다는 뜻입니다.','なくして bezeichnet eine notwendige Bedingung; 実現はあり得ない heißt Verwirklichung ohne Einigung ist unmöglich.'],
 ["とは言い難い is a cautious judgment: merely introducing a system hardly establishes that its goal was achieved.", "とは言い難い는 신중한 판단입니다. 제도 도입만으로 목적 달성을 인정하기 어렵습니다.", "とは言い難い ist ein vorsichtiges Urteil: Die bloße Einführung belegt die Zielerreichung kaum."],
 ['弊害 means harmful side effects; 画一的な対応 and おそれがある indicate the risk.','弊害는 폐해를 뜻합니다. 획일적 대응과 おそれがある가 위험을 나타냅니다.','弊害 bedeutet schädliche Nebenwirkungen; 画一的な対応 und おそれがある markieren das Risiko.'],
 ['恣意的 is しいてき, arbitrary or based on subjective discretion.','恣意的은 しいてき(자의적)입니다.','恣意的 liest sich しいてき (willkürlich).'],
 ['参入企業数だけ and 捉え損ねる identify the problem: one metric misses important effects; multiple indicators are needed.','参入企業数だけ와 捉え損ねる가 단일 지표의 한계를 나타내며 복수 지표가 필요합니다.','参入企業数だけ und 捉え損ねる benennen das Problem: eine Kennzahl verfehlt wichtige Wirkungen.'],
 ['The concession acknowledges possible speed, but losing opportunities for counterevidence narrows room for correction.','속도가 빨라질 수 있음을 인정하지만 반증 기회를 잃으면 수정 가능성이 좁아진다는 점을 경계합니다.','Das Zugeständnis erkennt mögliche Beschleunigung an; fehlende Gegenbelege schränken Korrekturmöglichkeiten ein.']
 ]
};
export const checkpointFeedback:Record<string,Record<UiLanguage,string>>=Object.fromEntries(Object.entries(explanations).flatMap(([level,items])=>items.map(([en,ko,de],i)=>['checkpoint-r110-'+level.replace('.','')+'-'+(i+1),{en,ko,de}])));
