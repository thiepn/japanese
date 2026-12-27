import React,{useMemo,useState} from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { useKotoba } from '../context/KotobaContext';
import { contentService } from '../services/contentLoader';
import {contextReviewWords,kanjiSpecialReview} from '../engine/reviewExercises';
import { generateVocabExercise,generateKanjiExercise } from '../engine/exerciseGenerator';
import { recoveryFamilyNames } from '../engine/recoveryFamilyNames';
import { recoverySignals, type RecoveryArea } from '../engine/recoverySignals';
import type { ExerciseItem } from '../types/study';
import type { CEFRLevel } from '../types/content';

export function RecoverySprint(){
 const {attempts,reviewEvents,memoryTargets,preferences,audioAvailable,ensureLevelLoaded,launchStudy,activeStudy,sessions}=useKotoba();
 const lang=preferences.uiLanguage,l=(en:string,ko:string,de:string)=>lang==='ko'?ko:lang==='de'?de:en;
 const [area,setArea]=useState<RecoveryArea|'all'>(()=>{const a=new URLSearchParams(location.search).get('area');return a==='kanji'||a==='listening'||a==='vocabulary'?a:'all';});
 const [family,setFamily]=useState(()=>{const f=new URLSearchParams(location.search).get('family');return f&&Object.hasOwn(recoveryFamilyNames,f)?f:'all'});
 const [count,setCount]=useState(8),[busy,setBusy]=useState(false),[notice,setNotice]=useState('');
 const risks=useMemo(()=>recoverySignals(attempts,memoryTargets,audioAvailable,preferences.hanjaBridgeEnabled,new Date(),reviewEvents),[attempts,reviewEvents,memoryTargets,audioAvailable,preferences.hanjaBridgeEnabled]);
 const areaRisks=risks.filter(x=>area==='all'||x.area===area);
 const families=[...new Set(areaRisks.map(x=>x.family))];
 const candidates=areaRisks.filter(x=>family==='all'||x.family===family).sort((a,b)=>Number(b.ready)-Number(a.ready)||Number(!!a.lastRecovery&&new Date(a.lastRecovery).toDateString()===new Date().toDateString())-Number(!!b.lastRecovery&&new Date(b.lastRecovery).toDateString()===new Date().toDateString()));
 const interrupted=Boolean(activeStudy||sessions.some(x=>!x.completedAt&&x.currentIndex<x.queue.length));
 const local=(s:string)=>s.split('|')[lang==='ko'?1:lang==='de'?2:0]||s.split('|')[0];

 const name=(a:RecoveryArea|'all')=>a==='all'?l('All skills','전체 영역','Alle Fähigkeiten'):a==='vocabulary'?l('Vocabulary','어휘','Wortschatz'):a==='kanji'?l('Kanji','한자','Kanji'):l('Listening','듣기','Hören');
 async function launch(){
  if(busy||!candidates.length||interrupted)return;setBusy(true);setNotice('');
  const origin=location.href;
  try{
   const ready=candidates.filter(r=>r.ready);
   const selected=(ready.length?ready:candidates).slice(0,count*3);
   const wordIds=new Set(selected.filter(x=>x.attempt.entityType==='lexeme').map(x=>x.attempt.entityId));
   // Search the real cached course packs; level is not inferred from past attempts.
   if(wordIds.size){for(const level of [...new Set<CEFRLevel>([preferences.selectedLevel,'A1','A2','B1','B2','C1'])]){
    if([...wordIds].every(id=>contentService.vocabById.has(id)))break;
    try{await ensureLevelLoaded(level);}catch{/* continue with available packs */}
    if(location.href!==origin)return;
   }}
   const queue:ExerciseItem[]=[], usedEntities=new Set<string>();
   for(const risk of selected){
    if(queue.length>=count)break;
    const a=risk.attempt;
    // Distinct entities per round avoid immediate exposure falsely clearing another skill.
    if(usedEntities.has(a.entityId))continue;
    try{
     let item:ExerciseItem|undefined;
     if(a.entityType==='lexeme'){
      const entry=contentService.vocabById.get(a.entityId);
      if(!entry||entry.isReferencePromoted||entry.frequencyTier==='reference')continue;
      const senseIndex=a.senseIndex??entry.instructionSense??0;
      const sense=entry.senses[senseIndex];
      if(!sense||sense.senseKind==='reference-aggregate')continue;
      item=generateVocabExercise({entry,pool:contentService.getAllLoadedVocab(),family:risk.family,langMode:preferences.learningLanguage,uiLang:lang,hanjaEnabled:preferences.hanjaBridgeEnabled,senseIndex,seed:Date.now()+queue.length*17});
     }else{
      const kanji=contentService.kanjiById.get(a.entityId)||contentService.kanjiByLiteral.get(a.entityId);
      if(!kanji)continue;
      if(risk.family==='kanji-context-reading'){
        const expected=a.expectedAnswer;
        if(!expected)continue;
        if(!contextReviewWords(kanji,contentService.getAllLoadedVocab()).some(w=>w.reading===expected)){
          for(const id of kanji.exampleVocabIds){
            try{if(!contentService.vocabById.has(id))await window.japaneseLookup(id);}catch{}
            if(location.href!==origin)return;
            if(contextReviewWords(kanji,contentService.getAllLoadedVocab()).some(w=>w.reading===expected))break;
          }
        }
        item=kanjiSpecialReview({ability:a.testedAbility,senseIndex:a.senseIndex},kanji,contentService.getAllLoadedVocab(),lang,Date.now()+queue.length*19,expected);
      }else item=generateKanjiExercise({kanji,pool:[...contentService.kanjiById.values()],family:risk.family as Parameters<typeof generateKanjiExercise>[0]['family'],uiLang:lang,seed:Date.now()+queue.length*19});
     }
     if(!item||item.family!==risk.family||item.testedAbility!==a.testedAbility||!item.expectedAnswers.length)continue;
     queue.push({...item,scheduledEligible:false,targetId:undefined,recoveryPractice:true});
     usedEntities.add(a.entityId);
    }catch{/* malformed or no longer accessible item is not silently substituted */}
   }
   if(location.href!==origin)return;
   if(!queue.length){setNotice(l('No matching exercise could be loaded. Existing mistakes remain recorded.','일치하는 연습을 불러올 수 없습니다. 오답 기록은 유지됩니다.','Keine passende Übung konnte geladen werden. Fehler bleiben erfasst.'));return;}
   launchStudy({mode:'practice-no-schedule',practiceOnly:true,entityType:'mixed',practiceItems:queue,titleEn:'Mistake Recovery · '+queue.length,titleKo:'오답 회복 · '+queue.length});
  }catch{setNotice(l('Recovery could not be loaded. Please retry.','오답 복구를 불러오지 못했습니다. 다시 시도하세요.','Fehlertraining konnte nicht geladen werden. Erneut versuchen.'));}
  finally{setBusy(false);}
 }
 if(!risks.length&&new URLSearchParams(location.search).get('source')!=='recovery')return null;
 const normal={background:'var(--paper)',borderColor:'var(--stroke)',color:'var(--ink)'};
 return <section className="rounded-2xl border p-4 sm:p-6 space-y-4" style={{background:'var(--card)',borderColor:'var(--stroke)',color:'var(--ink)'}}>
  <h2 className="flex items-center gap-2 text-xl font-bold"><RotateCcw size={20}/>{l('Mistake Recovery','오답 회복','Fehler gezielt üben')}</h2>
  <p className="text-sm">{l('Retry the same exercise type and skill from recent errors across your studied levels, instead of random words. An assisted answer or a success in a different skill does not clear a mistake.','최근 30일의 오답을 실제로 틀린 유형과 기능으로 다시 연습하세요. 다른 기능의 정답이나 보조 답변으로 오답이 해제되지 않습니다.','Übe gezielt die Übungsart und Fähigkeit deiner Fehler der letzten 30 Tage. Unterstützte Antworten oder Erfolge in anderen Fähigkeiten lösen den Fehler nicht.')}</p>
  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">{(['all','vocabulary','kanji','listening'] as const).map(a=><button type="button" key={a} aria-pressed={area===a} onClick={()=>{setArea(a);setFamily('all')}} className="rounded-xl border p-3 text-left" style={area===a?{background:'var(--ink)',color:'var(--paper)',borderColor:'var(--ink)'}:normal}><strong className="block text-lg">{risks.filter(r=>a==='all'||r.area===a).length}</strong><span className="text-xs">{name(a)}</span></button>)}</div>
  <label className="flex flex-wrap gap-2 items-center text-sm">{l('Exercise type','연습 유형','Aufgabentyp')}<select className="min-h-11 rounded-lg border p-2 max-w-full" style={normal} value={family} onChange={e=>setFamily(e.target.value)}><option value="all">{l('All exercise types','모든 유형','Alle Aufgabentypen')}</option>{[...new Set([...families,...(family!=='all'?[family]:[])])].map(f=><option key={f} value={f}>{local(recoveryFamilyNames[f]||f)}</option>)}</select></label>
  {!!candidates.filter(r=>r.confirmationDue).length&&<p className="text-sm">{candidates.filter(r=>r.confirmationDue).length} {l('await delayed recall confirmation; later-day independent practice clears them.','다른 학습일에 독립적으로 회상해야 해결되는 항목입니다.','warten auf eine selbstständige Wiederholung an einem späteren Lerntag.')}</p>}
  {interrupted&&<button type="button" className="r74-return" onClick={()=>window.japaneseNavigate('/?view=today&unfinished=1')}>{l('Resume the unfinished session first','먼저 중단된 학습 이어가기','Zuerst offene Sitzung fortsetzen')}</button>}
  <label className="flex gap-2 items-center text-sm">{l('Round size','연습 문항 수','Rundengröße')}<select className="rounded-lg border p-2" style={normal} value={count} onChange={e=>setCount(Number(e.target.value))}>{[4,8,12].map(n=><option key={n}>{n}</option>)}</select></label>
  <p className="text-xs" style={{color:'var(--muted)'}}>{l('Counts are retrievable exercise types, not mastery. Historical entries without sense IDs use course readings/meanings when available; recovery requires matching evidence. No review schedules are changed.','개수는 재연습 가능한 유형이며 숙달도는 아닙니다. 의미 ID가 없는 과거 기록은 과정 어휘를 사용하며 일치하는 증거가 필요합니다. 복습 일정은 변경하지 않습니다.','Die Zahlen bezeichnen erneut übbare Aufgabentypen, keine Beherrschung. Alte Einträge ohne Bedeutungs-ID nutzen verfügbare Kursbedeutungen; passende Evidenz ist nötig. Wiederholungspläne bleiben unverändert.')}</p>
  <button type="button" disabled={busy||!candidates.length||interrupted} onClick={()=>void launch()} className="journey-main-action">{busy?l('Preparing targeted exercises…','맞춤 연습 준비 중…','Gezielte Übungen werden vorbereitet…'):l('Start targeted recovery','맞춤 오답 회복 시작','Gezieltes Fehlertraining starten')}<ArrowRight size={16}/></button>
  {notice||!candidates.length?<p role="status" className="text-xs">{notice||l('No matching recent mistakes. Try another practice area.','최근 해당 오답이 없습니다. 다른 연습을 선택하세요.','Keine passenden aktuellen Fehler. Wähle einen anderen Bereich.')}</p>:null}
 </section>;
}
