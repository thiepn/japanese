import type {LevelId,PracticeActivityRecord} from '../types/curriculum';
export const checkpointSkills=['grammar','vocabulary','kanji','reading','listening'] as const;
export type CheckpointSkill=typeof checkpointSkills[number];
type Row=[CheckpointSkill,string,string,string,[string,string,string]];
// Each row contains skill, tested operation, stimulus, question, and options (canonical answer first).
const rows:Record<LevelId,Row[]>={
 'A1.1':[
 ['grammar','particle','机の 上［　］本が あります。','',['に','を','で']],
 ['grammar','conjugation','朝は テレビを 見ますが、夜は テレビを［　］。','',['見ません','見ます','見ませんか']],
 ['vocabulary','word-choice','雨です。［　］を さして いきます。','',['かさ','いす','くつした']],
 ['kanji','reading','山','読み方は？',['やま','かわ','そら']],
 ['reading','detail','パンや：月曜日は おやすみです。火曜日から 日曜日まで、九時から 五時までです。','月曜日に パンを かえますか。',['いいえ','はい、九時から','はい、五時から']],
 ['listening','detail','あしたは がっこうへ いきません。うちで べんきょうします。','あした どこで べんきょうしますか。',['うち','がっこう','えき']]],
 'A1.2':[
 ['grammar','conjugation','ここで しゃしんを［　］ください。','',['とって','とった','とる']],
 ['grammar','particle','ともだち［　］いっしょに えいがを 見ました。','',['と','を','へ']],
 ['vocabulary','word-choice','この みせは あさ 八時に［　］。よる 八時に しまります。','',['あきます','かえります','おわります']],
 ['kanji','reading','入口','読み方は？',['いりぐち','でぐち','きっぷ']],
 ['reading','detail','図書館の本は二週間かりられます。でも、ざっしは図書館の中で読んでください。','ざっしはどうしますか。',['図書館で読む','二週間かりる','家で読む']],
 ['listening','detail','すみません、バスは今日は来ません。駅までは歩いて十五分です。','駅まで歩くと何分ですか。',['十五分','五十分','五分']]],
 'A2.1':[
 ['grammar','conjugation','ここで 写真を［　］も いいですか。','',['撮って','撮る','撮った']],
 ['grammar','pattern','来月、日本へ旅行する［　］です。','',['つもり','途中に','ままに']],
 ['vocabulary','word-choice','電車に財布を忘れたので、駅員に［　］ました。','',['相談し','出発し','招待し']],
 ['kanji','form','予定を へんこう する。','「へんこう」の漢字は？',['変更','返校','変行']],
 ['reading','detail','明日の集まりは公園の予定でしたが、雨の予報なので市民会館に変更します。時間は午後二時のままです。','何が変わりましたか。',['場所','時間','日にち']],
 ['listening','action','ご注文の品は明日届く予定でしたが、金曜日になります。受け取りが難しければ、電話で時間を変更してください。','金曜日に受け取れない場合は？',['電話で時間を変更する','明日店に行く','新しく注文する']]],
 'A2.2':[
 ['grammar','pattern','今から明日の旅行に備えて、地図を保存して［　］。','',['おきます','ありました','きました']],
 ['grammar','conjugation','この箱は重すぎて、一人では［　］。','',['運べません','運びましょう','運ばせます']],
 ['vocabulary','word-choice','新しい靴は大きすぎたので、小さいサイズに［　］してもらいました。','',['交換','案内','出席']],
 ['kanji','reading','受付','読み方は？',['うけつけ','うけとり','うけもち']],
 ['reading','detail','参加費は当日現金でお支払いください。申し込み後に参加できなくなった方は、前日までにメールでお知らせください。','キャンセルしたい人は？',['前日までにメールする','当日に現金を送る','申し込み直す']],
 ['listening','intent','この窓側の席、使っていますか。窓のそばに座りたいんですが。','話し手は何をしたいですか。',['その席に座りたい','窓を開けたい','席を予約したい']]],
 'B1.1':[
 ['grammar','pattern','忘れない［　］、先生の説明をノートに書いておこう。','',['うちに','たびに','ついでに']],
 ['grammar','particle','この制度は学生だけでなく、社会人［　］も利用されています。','',['に','を','へ']],
 ['vocabulary','word-choice','予定が重なったため、会議の日程を［　］した。','',['調整','消費','観察']],
 ['kanji','form','必要書類を ていしゅつ する。','「ていしゅつ」の漢字は？',['提出','定出','提失']],
 ['reading','main','この店では売れ残ったパンを閉店前に値下げする。廃棄を減らしながら、客にも買いやすい価格で提供するためだ。','値下げの目的は？',['廃棄を減らし、買いやすくする','朝の来店を増やす','新商品を作る']],
 ['listening','action','研修の資料はメールで送りました。印刷する必要はありませんが、当日は端末を持参してください。','当日必要なものは？',['資料を見られる端末','印刷した資料','メールの返信']]],
 'B1.2':[
 ['grammar','pattern','十分に準備した［　］、発表中に機器が故障してしまった。','',['にもかかわらず','おかげで','とともに']],
 ['grammar','conjugation','担当者に確認して［　］、返事をします。','',['もらってから','もらうほど','もらうにつれて']],
 ['vocabulary','word-choice','利用者の意見を［　］に、サービスを改善した。','',['もと','外','横']],
 ['kanji','reading','延期','読み方は？',['えんき','えんぎ','えんご']],
 ['reading','inference','申し込みが定員を超えた場合は抽選となる。落選者には次回の募集を優先的に案内するが、参加を保証するものではない。','落選者について正しいのは？',['次回の募集を優先的に案内されるが、参加は未確定','次回は必ず参加できる','申し込みはできなくなる']],
 ['listening','intent','今月の予算はもうほとんど残っていないんです。急ぎでなければ、その購入は来月に回せないでしょうか。','話し手の希望は？',['急がない購入を来月にする','今月中に購入する','予算をすべて使う']]],
 'B2.1':[
 ['grammar','pattern','新しい計画には利点がある［　］、費用の見通しがまだ立っていない。','',['ものの','ところで','に限らず']],
 ['grammar','pattern','専門家である［　］、すべての問題に答えられるとは限らない。','',['からといって','に従って','に先立って']],
 ['vocabulary','word-choice','交渉が難航したため、双方が［　］して合意に至った。','',['譲歩','廃棄','掌握']],
 ['kanji','form','問題点を しせき する。','「しせき」の漢字は？',['指摘','始席','私責']],
 ['reading','inference','短期的には利用者数が増加したが、継続率は低いままだ。広告だけでなく、利用開始後の支援を改善する必要がある。','筆者が優先すべきだと考えることは？',['利用開始後の支援改善','広告費だけの増額','利用者数の調査中止']],
 ['listening','detail','提出期限は変わりません。ただし、外部データの取得が間に合わない場合は、暫定値であることを明記すれば提出可能です。','外部データが遅れた場合は？',['暫定値と明記して提出する','期限を自動的に延ばす','何も提出しない']]],
 'B2.2':[
 ['grammar','pattern','安全性の確認が済まない［　］、公開には踏み切れない。','',['限り','とたん','あげく']],
 ['grammar','pattern','オンライン講義は移動時間を省ける［　］、その場で質問しにくい。','',['半面','に応じて','のみならず']],
 ['vocabulary','word-choice','複数の資料の記述が互いに矛盾しないか、情報の［　］を確かめた。','',['整合性','親近感','即時性']],
 ['kanji','reading','是正','読み方は？',['ぜせい','せいせい','ぜいせい']],
 ['reading','inference','現行の補助制度は申請者の年齢を基準としている。しかし年齢と経済的困難は必ずしも一致しないため、所得を考慮した基準への変更が提案された。','変更案の理由は？',['年齢だけでは経済的困難を判断できない','所得の調査が不要になる','年齢と所得が常に一致する']],
 ['listening','intent','新しい規約に反対というわけではありません。ただ、現場に説明する時間が必要ですから、施行日だけは再検討していただきたいのです。','話し手が求めているのは？',['施行日の再検討','規約全体の撤回','説明の省略']]],
 'C1.1':[
 ['grammar','pattern','今から急いだ［　］、すでに締め切りを過ぎているので間に合わない。','',['ところで','ばかりに','あげく']],
 ['grammar','pattern','申請内容を公表済みの基準に［　］、適格性を判断する。','',['照らして','かけて','つれて']],
 ['vocabulary','word-choice','短期の成果を重視するあまり、制度の持続可能性が［　］にされた。','',['ないがしろ','つつがなく','おもむろ']],
 ['kanji','form','不足している機能を ほかん する。','「ほかん」の漢字は？',['補完','保管','補間']],
 ['reading','inference','情報公開には透明性を高める効果がある。一方、文脈を欠いた断片的な公開は誤解を誘発しうる。公開範囲だけでなく、説明責任のあり方も議論すべきだ。','筆者の主張は？',['公開と説明責任をあわせて検討する','情報公開を全面的にやめる','公開の量だけを評価する']],
 ['listening','inference','この研究は因果関係を直接示すものではありません。相関が再現されたという点は重要ですが、介入の根拠にするには追加の検証が必要でしょう。','話し手の評価は？',['相関の再現は有意義だが因果の検証は別途必要','因果関係はすでに確定している','再現結果に価値はない']]],
 'C1.2':[
 ['grammar','pattern','当事者の合意なくして、この改革の実現は［　］。','',['あり得ない','ありふれている','あり余る']],
 ['grammar','pattern','制度を導入しただけでは、目的を達成した［　］。','',['とは言い難い','に値する','に越したことはない']],
 ['vocabulary','word-choice','複雑な利害が絡む課題に対し、画一的な対応では［　］が生じるおそれがある。','',['弊害','快諾','安堵']],
 ['kanji','reading','恣意的','読み方は？',['しいてき','しいでき','じいてき']],
 ['reading','inference','規制緩和の効果を測る際、参入企業数だけを指標とすると、事業の継続性や利用者への影響を捉え損ねる。評価には複数の指標を組み合わせる必要がある。','筆者が指摘する問題は？',['単一指標では効果を十分に捉えられない','参入企業数は必ず減る','複数の指標は比較できない']],
 ['listening','inference','異論を排除すれば意思決定は速まるかもしれません。しかし、反証の機会が失われることで、結果的に修正の余地が狭まるという側面も見過ごせません。','話し手が警戒しているのは？',['異論の排除で誤りを修正しにくくなること','意思決定が常に遅くなること','反証によって異論が消えること']]]
};
export type CheckpointItem={id:string;level:LevelId;skill:CheckpointSkill;operation:string;text:string;question:string;options:readonly string[]};
export const checkpointBank:CheckpointItem[]=Object.entries(rows).flatMap(([level,items])=>items.map(([skill,operation,text,question,options],i)=>({id:'checkpoint-r110-'+level.replace('.','')+'-'+(i+1),level:level as LevelId,skill,operation,text,question,options})));
export const checkpointById=new Map(checkpointBank.map(i=>[i.id,i]));
export const checkpointFormat=(skill:CheckpointSkill)=>('checkpoint_'+skill) as PracticeActivityRecord['format'];
export type CheckpointAnswer={id:string;selected:number;assisted:boolean};
export function checkpointRecords(items:CheckpointItem[],answers:CheckpointAnswer[],seed:string,stamp:string):PracticeActivityRecord[]{
 if(items.length!==answers.length||!items.every((x,i)=>x.id===answers[i].id&&Number.isInteger(answers[i].selected)&&answers[i].selected>=0&&answers[i].selected<x.options.length))return [];
 return items.map((x,i)=>({id:seed+':'+x.id,itemId:x.id,format:checkpointFormat(x.skill),level:x.level,completedAt:stamp,totalItems:1,outcomes:{[answers[i].selected===0?'correct':'incorrect']:1},assistedCount:Number(answers[i].assisted)}));
}
export function latestCheckpoint(history:PracticeActivityRecord[],level:LevelId){
 const items=checkpointBank.filter(x=>x.level===level),runs=new Map<string,Map<string,PracticeActivityRecord>>();
 for(const r of history){const item=checkpointById.get(r.itemId??'');if(!item||item.level!==level||r.format!==checkpointFormat(item.skill)||r.totalItems!==1||!r.id.endsWith(':'+item.id)||!r.id.startsWith('checkpoint-full-')||!Number.isFinite(Date.parse(r.completedAt))||((r.outcomes.correct??0)+(r.outcomes.incorrect??0)!==1))continue;const seed=r.id.slice(0,-item.id.length-1),run=runs.get(seed)??new Map();run.set(item.id,r);runs.set(seed,run);}
 return [...runs.values()].filter(r=>items.every(i=>r.has(i.id))).sort((a,b)=>[...b.values()][0].completedAt.localeCompare([...a.values()][0].completedAt))[0];
}

// Each checkpoint grammar operation links to an already taught course target.
const checkpointTargetRows:Record<LevelId,[string,string]>={
 'A1.1':['G014','G015'],'A1.2':['G035','G020'],'A2.1':['G063','G078'],'A2.2':['G119','G075'],
 'B1.1':['G130','G138'],'B1.2':['G197','G152'],'B2.1':['G242','G227'],'B2.2':['G240','G317'],
 'C1.1':['G340','G366'],'C1.2':['G401','G391']
};
export const checkpointGrammarTarget:Record<string,string>=Object.fromEntries(Object.entries(checkpointTargetRows).flatMap(([level,targets])=>targets.map((id,i)=>['checkpoint-r110-'+level.replace('.','')+'-'+(i+1),id])));
