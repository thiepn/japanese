import React,{useState} from 'react';
import {ArrowRight,Clock3,RotateCw} from 'lucide-react';
import type {MemoryTarget,TargetAbility,StudySessionCheckpoint} from '../types/learner';
import type {AdaptiveDailyPlan} from '../engine/planner';
import type {UILanguage} from '../types/content';
import {abilityLabel,reviewAbilityLabels} from '../engine/reviewExercises';
import {isTargetOverdue} from '../engine/fsrsEngine';
import './reviewStudio.css';

type Props={plan:AdaptiveDailyPlan;lang:UILanguage;initialKind:string|null;interrupted:StudySessionCheckpoint|null;busy:boolean;notice:string;onStart:(targets:MemoryTarget[])=>void;onResume:()=>void;audioAvailable:boolean};
export function ReviewStudio({plan,lang,initialKind,interrupted,busy,notice,onStart,onResume,audioAvailable}:Props){
 const l=(en:string,ko:string,de:string)=>lang==='ko'?ko:lang==='de'?de:en;
 const [kind,setKind]=useState<'all'|'lexeme'|'kanji'>(()=>initialKind==='kanji'?'kanji':initialKind==='lexeme'?'lexeme':'all');
 const [ability,setAbility]=useState<TargetAbility|'all'>('all'),[limit,setLimit]=useState(20);
 const due=plan.unifiedDueTargets;
 const eligible=due.filter(t=>kind==='all'||t.entityType===kind);
 const selected=eligible.filter(t=>ability==='all'||t.ability===ability);
 // A sibling that sees the answer to the same entity would be supporting
 // practice in the native evidence policy. Defer it to a subsequent round.
 const seen=new Set<string>();
 const spaced=selected.filter(t=>{if(seen.has(t.entityId))return false;seen.add(t.entityId);return true;});
 const batch=spaced.slice(0,limit===0?spaced.length:limit);
 const availableAbilities=(Object.keys(reviewAbilityLabels) as TargetAbility[]).filter(a=>eligible.some(t=>t.ability===a));
 const vocab=due.filter(t=>t.entityType==='lexeme').length,kanji=due.length-vocab;
 return <div className="jp-page r84-review-studio">
  <header className="r84-review-heading"><h1>{l('Word & kanji reviews','어휘·한자 복습','Wortschatz- & Kanji-Wiederholung')}</h1><button type="button" className="r74-return" onClick={()=>window.japaneseNavigate('/?view=review')}>{l('All reviews','전체 복습','Alle Wiederholungen')}</button></header>
  <div className="r84-review-metrics"><div><strong>{vocab}</strong><span>{l('Words in plan','계획 어휘','Wortschatzziele im Plan')}</span></div><div><strong>{kanji}</strong><span>{l('Kanji in plan','계획 한자','Kanji-Ziele im Plan')}</span></div><div><strong>{plan.totalDueBeforeCap}</strong><span>{l('Eligible due targets','복습 대상 항목','Fällige verfügbare Lernziele')}</span></div><div><strong>{plan.overdueCount}</strong><span>{l('Overdue','기한 초과','Überfällig')}</span></div></div>
  {interrupted&&<section className="r84-review-card"><h2>{l('Unfinished session','중단된 학습','Offene Sitzung')}</h2><p>{interrupted.title||l('Saved session','저장된 세션','Gespeicherte Sitzung')} · {interrupted.currentIndex}/{interrupted.queue.length}</p><progress max={Math.max(1,interrupted.queue.length)} value={interrupted.currentIndex}/><div className="r84-review-actions"><button type="button" className="journey-main-action" disabled={busy} onClick={onResume}>{l('Resume saved session','저장된 학습 이어가기','Gespeicherte Sitzung fortsetzen')}<ArrowRight size={16}/></button></div></section>}
  <section className="r84-review-card"><h2>{l('Choose your review batch','복습 세션 선택','Wiederholungsrunde auswählen')}</h2>
   <div className="r84-review-segments">{(['all','lexeme','kanji'] as const).map(k=><button key={k} type="button" aria-pressed={kind===k} disabled={busy} onClick={()=>{setKind(k);setAbility('all')}}>{k==='all'?l('Mixed','혼합','Gemischt'):k==='lexeme'?l('Vocabulary','어휘','Wortschatz'):l('Kanji','한자','Kanji')} <b>{k==='all'?due.length:k==='lexeme'?vocab:kanji}</b></button>)}</div>
   <div className="r84-review-filters"><label>{l('Tested skill','평가 기능','Geprüfte Fähigkeit')}<select value={ability} disabled={busy} onChange={e=>setAbility(e.target.value as TargetAbility|'all')}><option value="all">{l('All due skills','전체 복습 기능','Alle fälligen Fähigkeiten')}</option>{availableAbilities.map(a=><option key={a} value={a}>{abilityLabel(a,lang)} · {eligible.filter(t=>t.ability===a).length}</option>)}</select></label><label>{l('Batch size','세션 크기','Rundengröße')}<select value={limit} disabled={busy} onChange={e=>setLimit(Number(e.target.value))}>{[10,20,40,0].map(n=><option key={n} value={n}>{n||l('All distinct items','선택 전체','Ganze Auswahl')}</option>)}</select></label></div>
   <div className="r84-review-selection"><span><strong>{batch.length}</strong> {l('targets in batch','세션 내 항목','Lernziele in Runde')}</span><span><Clock3 size={15}/>{batch.filter(t=>isTargetOverdue(t)).length} {l('overdue','기한 초과','überfällig')}</span></div>
   {availableAbilities.length>0&&<div className="r84-ability-list">{availableAbilities.map(a=><button type="button" key={a} disabled={busy} aria-pressed={ability===a} onClick={()=>setAbility(v=>v===a?'all':a)}><span>{abilityLabel(a,lang)}</span><b>{eligible.filter(t=>t.ability===a).length}</b></button>)}</div>}
   {selected.length>spaced.length&&<p className="r84-note">{selected.length-spaced.length} {l("other skills for the same items remain due for later batches.","같은 항목의 다른 기능은 다음 세션에 남겨 둡니다.","weitere Fähigkeiten derselben Einträge bleiben für spätere Runden fällig.")}</p>}
   {plan.totalDueBeforeCap>due.length&&<p className="r84-note">{l('The current plan limits this queue. Additional due targets remain scheduled.','현재 계획의 복습 제한을 적용했습니다. 나머지 복습 항목은 일정에 남아 있습니다.','Der aktuelle Plan begrenzt diese Warteschlange. Weitere fällige Ziele bleiben im Plan.')}</p>}
   {!audioAvailable&&<p className="r84-note">{l('Japanese voice unavailable. Listening targets are not offered.','일본어 음성 없음. 듣기 항목은 제외됩니다.','Japanische Stimme fehlt. Hörziele werden nicht angeboten.')}</p>}
   {!batch.length&&<p role="status" className="r84-note">{l('No due targets match this selection.','선택에 맞는 복습 항목이 없습니다.','Keine fälligen Ziele für diese Auswahl.')}</p>}
   {notice&&<p role="status" className="r84-note">{notice}</p>}
   {interrupted&&<p className="r84-note">{l('Resume the unfinished session first; a new batch will not replace it.','중단된 세션을 먼저 이어가세요. 새 세션으로 대체하지 않습니다.','Setze zuerst die offene Sitzung fort; eine neue Runde ersetzt sie nicht.')}</p>}
   <div className="r84-review-actions"><button type="button" className="journey-main-action" disabled={busy||!batch.length||Boolean(interrupted)} onClick={()=>onStart(batch)}>{busy?l('Loading material…','자료 불러오는 중…','Material wird geladen…'):l('Start review batch','복습 시작','Runde starten')}<ArrowRight size={16}/></button><button type="button" className="r74-return" onClick={()=>window.japaneseNavigate('/?module=kotoba&section=practice&tab=sprint&source=recovery')}><RotateCw size={16}/>{l('Targeted mistake practice','오답 집중 연습','Gezieltes Fehlertraining')}</button></div>
  </section>
 </div>;
}
