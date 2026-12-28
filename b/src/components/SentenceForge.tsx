import {SessionAnchor} from '../../../Learning';
import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, Lightbulb, RotateCcw, Volume2 } from 'lucide-react';
import rawData from '../data/forgeR77.json';
import {writingBank as writingData} from '../data/writingBank';
import { GRAMMAR_TARGETS_BY_ID } from '../data/grammarTargetMap';
import { ALL_LEVELS, type LevelId, type PersistedAppState, type PracticeActivityRecord, type UiLanguage } from '../types/curriculum';
import type { ResumableSessionCheckpoint } from '../utils/navigation';
import { createAttemptSeed, getOptionPermutation } from '../utils/optionPermutation';
import { t3 } from '../utils/i18n';
import { speakJapaneseSentence } from '../utils/audio';
import { JapaneseTextarea } from './JapaneseInput';
import {writingAlternatives} from '../data/productionR125';
import {comparisonParts,matchesProduction} from '../utils/productiveFeedback';

type Mode = 'build' | 'rewrite' | 'respond' | 'write';
type Result = 'correct' | 'unrecognized' | 'self_assessed' | 'skipped';
type Item = {
  id: string; targetId: string; mode: Mode; prompt: Record<UiLanguage, string>;
  model: string; tip: Record<UiLanguage,string>; title?: Record<UiLanguage,string>; extended?:boolean; criteria?:Record<UiLanguage,string>[]; tiles?: string[]; source?: string; alternatives?: string[];
};
type ForgeSession = {
  id: string; ids: string[]; index: number; draft: string; selected: number[];
  hint: boolean; revealed: boolean; results: Result[]; originalDraft?: string; plan?:string; reviewChecks?:number[]; saveReflection?:boolean;
};
const ITEMS = ([...rawData,...writingData] as Item[]).filter(i => GRAMMAR_TARGETS_BY_ID[i.targetId]);
const BY_ID = new Map(ITEMS.map(i => [i.id, i]));
const allowedResults: Result[] = ['correct','unrecognized','self_assessed','skipped'];
const checkpointId = 'active-forge';

function restore(value: unknown): ForgeSession | null {
  if (!value || typeof value !== 'object') return null;
  const s = value as ForgeSession;
  if (typeof s.id !== 'string' || !Array.isArray(s.ids) || !s.ids.length || s.ids.length > 60 || new Set(s.ids).size !== s.ids.length || s.ids.some(i => !BY_ID.has(i)) ||
    !Number.isInteger(s.index) || s.index < 0 || s.index >= s.ids.length || !Array.isArray(s.results) || ![s.index, s.index+1].includes(s.results.length) || s.results.some(r => !allowedResults.includes(r))) return null;
  const item = BY_ID.get(s.ids[s.index])!;
  const selected = Array.isArray(s.selected) ? [...new Set(s.selected.filter(n => Number.isInteger(n) && n >= 0 && n < (item.tiles?.length ?? 0)))] : [];
  return { ...s, draft: typeof s.draft === 'string' ? s.draft.slice(0,1500) : '', selected, originalDraft: typeof s.originalDraft === 'string' ? s.originalDraft.slice(0,1500) : undefined, plan:typeof s.plan==='string'?s.plan.slice(0,600):'',reviewChecks:Array.isArray(s.reviewChecks)?[...new Set(s.reviewChecks.filter(n=>Number.isInteger(n)&&n>=0&&n<(item.criteria?.length??(item.mode==='write'?3:0))))]:[],saveReflection:s.saveReflection===true,hint: !!s.hint, revealed: !!s.revealed && s.results.length === s.index };
}

interface Props {
  appState: PersistedAppState; lang: UiLanguage; level: LevelId;
  onRecord?: (record: PracticeActivityRecord) => void;
  onSave?: (cp: ResumableSessionCheckpoint) => void;
  onClear?: (id: string) => void;
}
export function SentenceForge({ appState, lang, level, onRecord, onSave, onClear }: Props) {
  const l = (en: string, ko: string, de: string) => t3(lang,en,ko,de);
  const [session, setSession] = useState<ForgeSession | null>(() => restore((appState.sessionCheckpoints?.[checkpointId] as ResumableSessionCheckpoint | undefined)?.forgeState));
  const [filter, setFilter] = useState<'mixed'|Mode>(() => new URLSearchParams(window.location.search).get('writing')==='1'?'write':'mixed');
  const [extendedOnly,setExtendedOnly]=useState(()=>new URLSearchParams(location.search).get('extended')==='1');
  const [summary, setSummary] = useState<ForgeSession | null>(null);
  const submitted = useRef('');
  const item = session ? BY_ID.get(session.ids[session.index])! : null;
  const currentResult = session?.results[session.index];
  const reviewCriteria=item?.criteria??(item?.mode==='write'?[{en:'All requested facts and actions are included.',ko:'요청된 정보와 행동을 모두 포함했는지 확인합니다.',de:'Alle geforderten Informationen und Handlungen sind enthalten.'},item.tip,{en:'The tone suits the recipient and remains consistent.',ko:'상대에 맞는 말투를 일관되게 사용했는지 확인합니다.',de:'Das Register passt zum Adressaten und bleibt einheitlich.'}]:[]);
  const target = item ? GRAMMAR_TARGETS_BY_ID[item.targetId] : null;
  const scoped = ITEMS.filter(i => GRAMMAR_TARGETS_BY_ID[i.targetId].level === level);
  const candidates = filter==='mixed' ? [0,1].flatMap(n=>(['build','rewrite','respond'] as const).flatMap(m=>scoped.filter(i=>i.mode===m).slice(n,n+1))) : scoped.filter(i=>i.mode===filter);
  const history = appState.practiceHistory ?? [];
  const recordedIds = new Set(history.filter(h => h.itemId && BY_ID.has(h.itemId) && !h.outcomes?.skipped).map(h=>h.itemId));
  const studied = scoped.filter(i=>recordedIds.has(i.id)).length;
  const requested=writingData.find(i=>i.id===new URLSearchParams(location.search).get('forgeItem'));
  const lastReviewed = (id:string) => history.filter(h=>h.itemId===id && !h.outcomes?.skipped).map(h=>h.completedAt).sort().at(-1) ?? '';
  const writing = scoped.filter(i=>i.mode==='write'&&(!extendedOnly||i.extended)).sort((a,b)=>Number(b.id===requested?.id)-Number(a.id===requested?.id)||Number(recordedIds.has(a.id))-Number(recordedIds.has(b.id))||lastReviewed(a.id).localeCompare(lastReviewed(b.id))||a.id.localeCompare(b.id));
  const writingRound = writing.slice(0,3);
  const modeName = (mode: Mode) => mode === 'build' ? l('Build a sentence','문장 조립','Satzbau') : mode === 'rewrite' ? l('Change the form','문장 변환','Umformen') : mode==='write' ? l('Real-world writing','실전 작문','Alltagsschreiben') : l('Respond yourself','직접 답하기','Selbst antworten');

  useEffect(() => {
    if (!session || !item || !target) return;
    onSave?.({id:checkpointId, kind:'grammar_practice', updatedAt:new Date().toISOString(),
      titleEn:item.extended?'Extended writing':item.mode==='write'?'Real-world writing':'Sentence Forge',titleKo:item.extended?'심화 작문':item.mode==='write'?'실전 작문':'문장 제작소',titleDe:item.extended?'Vertieftes Schreiben':item.mode==='write'?'Alltagsschreiben':'Satzwerkstatt',
      level:target.level,currentIndex:session.index,completedCount:session.results.length,forgeState:session});
  }, [session,onSave]);

  const start = (ids: string[]) => {
    if (!ids.length) return;
    setSummary(null); submitted.current='';
    setSession({id:createAttemptSeed('forge'),ids,index:0,draft:'',selected:[],hint:false,revealed:false,results:[]});
  };
  const update = (partial: Partial<ForgeSession>) => setSession(s => s ? {...s,...partial} : s);
  const answer = item?.mode === 'build' ? session?.selected.map(n=>item.tiles![n]).join('') ?? '' : session?.draft ?? '';
  const record = (result: Result, assisted: boolean) => {
    if (!item || !target || !session || currentResult) return;
    const id = session.id + ':' + item.id;
    if (submitted.current === id) return;
    submitted.current=id;
    onRecord?.({id,format:item.extended?'extended_writing':item.mode==='build'?'sentence_scramble':item.mode==='rewrite'?'sentence_transformation':'sentence_variation',
      completedAt:new Date().toISOString(),level:target.level,unitId:target.unitId,itemId:item.id,targetIds:[target.id],
      outcomes:{[result]:1},assistedCount:assisted?1:0,totalItems:1,...(item.mode==='write'&&result==='self_assessed'&&session.saveReflection&&session.originalDraft?{writingReflection:{original:session.originalDraft,revision:session.draft,checked:session.reviewChecks??[]}}:{})});
    update({results:[...session.results,result],revealed:false});
  };
  const check = () => {
    if (!item || !session || currentResult || !answer.trim()) return;
    if (item.mode === 'build' && session.selected.length !== item.tiles!.length) return;
    if (item.mode === 'respond' || item.mode === 'write') { update({revealed:true,originalDraft:item.mode==='write'?answer:undefined}); return; }
    const matched=matchesProduction(item.id,answer,item.model,item.alternatives);
    record(matched?'correct':'unrecognized',session.hint);
  };
  const next = () => {
    if (!session || !currentResult) return;
    if (session.index+1 >= session.ids.length) {
      setSummary(session); setSession(null); onClear?.(checkpointId);
    } else {
      submitted.current='';
      update({index:session.index+1,draft:'',selected:[],hint:false,revealed:false,originalDraft:undefined,plan:'',reviewChecks:[],saveReflection:false});
    }
  };
  const abandon = () => {setSession(null);setSummary(null);onClear?.(checkpointId);};
  const card = 'rounded-2xl border p-4 sm:p-6 space-y-4';
  const cardStyle = {background:'var(--card)',borderColor:'var(--stroke)',color:'var(--ink)'};
  const button = 'inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold disabled:opacity-40';
  const neutral = {color:'var(--ink)',borderColor:'var(--stroke)',background:'var(--paper)'};
  const strong = {color:'var(--paper)',borderColor:'var(--ink)',background:'var(--ink)'};
  if (summary && !session) {
    const matches=summary.results.filter(r=>r==='correct').length;
    const reviewed=summary.results.filter(r=>r==='self_assessed').length;
    const retry=summary.ids.filter((_,i)=>['unrecognized','skipped'].includes(summary.results[i]));
    return <section className={card} style={cardStyle}>
      <h2 className="text-xl font-bold">{l('Challenge complete','도전 완료','Training abgeschlossen')}</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {[[matches,l('Model matches','모범 답안 일치','Modelltreffer')],[reviewed,l('Self-reviewed','자기 검토','Selbst geprüft')],[summary.results.filter(r=>r==='unrecognized').length,l('Different answer','다른 답안','Andere Antwort')],[summary.results.filter(r=>r==='skipped').length,l('Skipped','건너뜀','Übersprungen')]].map(([n,name])=><div key={String(name)} className="rounded-xl border p-3" style={neutral}><div className="text-2xl font-bold">{n}</div><div className="text-xs">{name}</div></div>)}
      </div>
      <p className="text-sm" style={{color:'var(--muted)'}}>{l('These are practice results, not a fluency score. Different answers may also be valid.','연습 결과이며 유창성 점수가 아닙니다. 다른 답안도 맞을 수 있습니다.','Dies sind Übungsergebnisse, kein Sprachkompetenzwert. Andere Antworten können ebenfalls richtig sein.')}</p>
      <div className="flex flex-wrap gap-2">
        {retry.length>0 && <button className={button} style={strong} onClick={()=>start(retry)}><RotateCcw size={16}/>{l('Try again','다시 도전','Erneut versuchen')} ({retry.length})</button>}
        <button className={button} style={neutral} onClick={()=>setSummary(null)}>{l('Choose another challenge','다른 연습 선택','Neue Übung wählen')}</button>
      </div>
    </section>;
  }
  if (!session || !item || !target) {
    return <section className={card} style={cardStyle}>
      <div><p className="text-xs uppercase tracking-wider font-bold" style={{color:'var(--muted)'}}>文法 · {level}</p><h2 className="text-2xl font-bold">{l('Sentence Forge','문장 제작소','Satzwerkstatt')}</h2></div>
      <p className="text-sm">{l('Build and transform sentences, or write real-world messages.','문장을 조립·변환하거나 실제 상황에서 메시지를 써 보세요.','Bilde und verändere Sätze oder verfasse alltagsnahe Texte.')}</p>
      <p className="text-xs" style={{color:'var(--muted)'}}>{studied}/{scoped.length} {l('seen in recent practice','최근 연습에서 시도함','in letzter Zeit bearbeitet')}</p>
      <div className="grid sm:grid-cols-2 gap-2">
        {(['mixed','build','rewrite','respond','write'] as const).map(m=><button key={m} type="button" aria-pressed={filter===m} onClick={()=>setFilter(m)} className={button+' justify-between'} style={filter===m?strong:neutral}>{m==='mixed'?l('Mixed challenge','혼합 도전','Gemischtes Training'):modeName(m)}<span>{scoped.filter(i=>m==='mixed'?i.mode!=='write':i.mode===m).length}</span></button>)}
      </div>
      {filter==='write'&&<div className="flex flex-wrap gap-2"><button className={button} style={!extendedOnly?strong:neutral} aria-pressed={!extendedOnly} onClick={()=>setExtendedOnly(false)}>{l('All writing','전체 작문','Alle Schreibaufgaben')} · {scoped.filter(i=>i.mode==='write').length}</button><button className={button} style={extendedOnly?strong:neutral} aria-pressed={extendedOnly} onClick={()=>setExtendedOnly(true)}>{l('Extended writing','심화 작문','Vertieftes Schreiben')} · {scoped.filter(i=>i.extended).length}</button></div>}
      {filter==='write' && <div className="grid gap-2" data-testid="writing-r91-catalog">{writing.map(i=><button key={i.id} type="button" onClick={()=>start([i.id])} className="rounded-xl border p-3 text-left flex items-center justify-between gap-3" style={neutral}><span><span className="block text-base font-semibold">{i.title?.[lang]}{i.extended?' · '+l('Extended','심화','Vertieft'):''}{i.id===requested?.id?' · '+l('Recommended','추천','Empfohlen'):''}</span><span className="block text-sm mt-1" style={{color:'var(--muted)'}}>{recordedIds.has(i.id)?l('Practiced recently','최근 연습함','Kürzlich geübt'):l('Not practiced recently','최근 연습 기록 없음','Nicht kürzlich geübt')}</span></span><ArrowRight size={18}/></button>)}</div>}
      <button type="button" onClick={()=>start((filter==='write'?writingRound:candidates).map(i=>i.id))} disabled={!candidates.length} className={button} style={strong}>{filter==='write'?l('Practice next '+writingRound.length,'다음 '+writingRound.length+'문항 연습','Nächste '+writingRound.length+' üben'):l('Start challenge','도전 시작','Training starten')} <ArrowRight size={16}/></button>
      <p className="text-xs" style={{color:'var(--muted)'}}>{l('Practice is saved separately from spaced repetition and assessments.','복습 일정이나 평가와 별도로 연습이 저장됩니다.','Übungen werden getrennt von Wiederholungsplänen und Prüfungen gespeichert.')}</p>
    </section>;
  }
  let order = item.tiles ? getOptionPermutation(session.id,item.id,item.tiles.length) : [];
  if (order.length>1 && order.every((v,i)=>v===i)) order=[...order.slice(1),order[0]];
  const locked=!!currentResult || session.revealed;
  return <section className={card} style={cardStyle} aria-label={l('Sentence Forge','문장 제작소','Satzwerkstatt')}>
    <div className="flex justify-between gap-3 items-center text-xs" style={{color:'var(--muted)'}}><span>{target.level} · {item.extended?l('Extended writing','심화 작문','Vertieftes Schreiben'):modeName(item.mode)}</span><span>{session.index+1} / {session.ids.length}</span></div>
    <div className="h-2 rounded-full overflow-hidden" style={{background:'var(--stroke)'}}><div className="h-full rounded-full" style={{background:'var(--ink)',width:(100*session.results.length/session.ids.length)+'%'}}/></div>
    {item.title && <h2 className="text-xl font-bold">{item.title[lang]}</h2>}
    <div className={item.title?'text-base':'text-lg sm:text-xl font-bold'}>{item.prompt[lang]}</div>
    {item.mode==='build' && <p className="text-xs" style={{color:'var(--muted)'}}>{l('Tap every tile to arrange the sentence. Tap a placed tile to remove it.','모든 조각을 눌러 문장을 만드세요. 먼저 놓은 조각을 누르면 제거됩니다.','Tippe alle Bausteine in der richtigen Reihenfolge an; tippe einen platzierten Baustein an, um ihn zu entfernen.')}</p>}
    {item.extended&&<div className="rounded-xl border p-3 space-y-3" style={neutral}><h3 className="font-semibold">{l('Task requirements','과제 요구 사항','Aufgabenanforderungen')}</h3><ul className="list-disc pl-5 space-y-1">{item.criteria?.map((c,i)=><li key={i}>{c[lang]}</li>)}</ul>{!locked&&<details><summary className="font-semibold cursor-pointer">{l('Plan your response (optional)','답안 계획 (선택)','Antwort planen (optional)')}</summary><JapaneseTextarea value={session.plan??''} onValueChange={plan=>update({plan})} maxLength={600} rows={3} className="w-full rounded-xl border p-3 mt-2" style={cardStyle} placeholder={l('Outline key points before drafting…','초안 전 핵심 내용 정리…','Stichpunkte vor dem Entwurf…')}/></details>}</div>}
    {item.source && <p lang="ja" className="font-jp text-xl rounded-xl border p-4" style={neutral}>{item.source}</p>}
    {item.mode==='build' ? <>
      <div className="min-h-16 flex flex-wrap items-start gap-2 rounded-xl border p-3" style={neutral}>
        {session.selected.map((n,i)=><button key={n} type="button" lang="ja" disabled={locked} className={button+' font-jp'} style={cardStyle} onClick={()=>update({selected:session.selected.filter((_,j)=>j!==i)})}>{item.tiles![n]}</button>)}
        {!session.selected.length&&<span className="text-sm" style={{color:'var(--muted)'}}>{l('Your sentence goes here','여기에 문장을 만드세요','Hier entsteht dein Satz')}</span>}
      </div>
      <div className="flex flex-wrap gap-2">
        {order.map(n=><button type="button" key={n} lang="ja" disabled={locked||session.selected.includes(n)} onClick={()=>update({selected:[...session.selected,n]})} className={button+' font-jp'} style={neutral}>{item.tiles![n]}</button>)}
      </div>
    </> : <JapaneseTextarea value={session.draft} onValueChange={draft=>update({draft})} disabled={locked && !(item.mode==='write' && session.revealed && !currentResult)} rows={item.extended?10:item.mode==='write'?6:3} maxLength={1500} lang="ja" aria-label={l('Your Japanese response','일본어 답안','Deine japanische Antwort')} className="w-full rounded-xl border px-3 py-3 text-base font-jp" style={neutral} placeholder={l('Write in Japanese…','일본어로 입력하세요…','Schreibe auf Japanisch…')}/>}
    {item.extended&&<p className="text-sm" style={{color:'var(--muted)'}}>{[...session.draft.replace(/\s/g,'')].length} {l('characters excluding spaces · draft and revision retained while this round is open','공백 제외 글자 수 · 연습 진행 중 초안과 수정본 유지','Zeichen ohne Leerzeichen · Entwurf und Überarbeitung bleiben während der Runde erhalten')}</p>}
    {!locked && <div className="flex flex-wrap gap-2">
      <button type="button" className={button} style={strong} disabled={!answer.trim()||(item.mode==='build'&&session.selected.length!==item.tiles!.length)} onClick={check}>{(item.mode==='respond'||item.mode==='write')?l('Compare with model','예시 답안과 비교','Mit Modell vergleichen'):l('Check answer','답안 확인','Antwort prüfen')}</button>
      <button type="button" className={button} style={neutral} onClick={()=>update({hint:true})}><Lightbulb size={16}/>{l('Grammar hint','문법 힌트','Grammatikhinweis')}</button>
      <button type="button" className={button} style={neutral} onClick={()=>record('skipped',true)}>{l('Skip and reveal','건너뛰고 확인','Überspringen und zeigen')}</button>
    </div>}
    {session.hint && !locked && <div className="rounded-xl border p-3" style={neutral}><p className="text-xs">{l('Target pattern','목표 문형','Zielstruktur')}</p><p lang="ja" className="font-jp font-semibold">{target.canonicalForm}</p><p className="text-sm mt-1">{item.tip[lang]}</p></div>}
    {locked && <div className="rounded-xl border p-4 space-y-3" style={neutral} aria-live="polite"><SessionAnchor stageKey={item.id}/>
      <p className="font-semibold flex items-center gap-2">{currentResult==='correct'?<><CheckCircle2 size={18}/>{l('Matches an accepted model','등록된 예시 답안과 일치합니다','Entspricht einem akzeptierten Modell')}</>:currentResult==='unrecognized'?l('Different from the stored model. Compare before deciding; your answer may still be valid.','등록된 예시와 다릅니다. 비교해 보세요. 다른 답도 맞을 수 있습니다.','Weicht vom hinterlegten Modell ab. Vergleiche die Antwort; sie kann dennoch richtig sein.'):currentResult==='skipped'?l('Skipped · model revealed','건너뜀 · 예시 공개','Übersprungen · Modell aufgedeckt'):l('Compare your meaning, grammar pattern and register. Open production is self-reviewed.','의미, 문형, 높임말을 비교해 스스로 검토하세요.','Vergleiche Bedeutung, Grammatik und Register. Freie Antworten werden selbst überprüft.')}</p>
      <p className="text-xs" style={{color:'var(--muted)'}}>{l('Model answer','예시 답안','Modellantwort')}</p><p lang="ja" className="font-jp text-xl font-semibold whitespace-pre-wrap">{item.model}</p>
      {item.mode!=='build'&&answer.trim()&&currentResult!=='skipped'&&<div className="rounded-xl border p-3 space-y-2" style={cardStyle} data-testid="production-comparison"><h3 className="font-semibold">{l('Compare wording','표현 비교','Wortlaut vergleichen')}</h3><p className="text-sm">{l('Highlighted text differs from the model; differences are not necessarily mistakes.','강조된 부분은 예시와 다르지만 반드시 오류인 것은 아닙니다.','Markierter Text weicht vom Modell ab; Abweichungen sind nicht automatisch Fehler.')}</p>{Object.entries(comparisonParts(answer,item.model)).map(([key,parts])=><div key={key}><p className="text-sm">{key==='answer'?l('Your response','내 답안','Deine Antwort'):l('Model','예시','Modell')}</p><p lang="ja" className="font-jp whitespace-pre-wrap break-words">{parts[0]}<mark style={{background:'var(--appearance-accent)',color:'var(--appearance-button-ink)',borderRadius:3}}>{parts[1]}</mark>{parts[2]}</p></div>)}</div>}
      {writingAlternatives[item.id]&&<details className="rounded-xl border p-3 space-y-2" style={cardStyle}><summary className="font-semibold cursor-pointer">{l('Another natural response','또 다른 자연스러운 답안','Weitere natürliche Antwort')}</summary><p lang="ja" className="font-jp text-lg">{writingAlternatives[item.id]}</p><p className="text-sm">{l('An alternative may convey the meaning with a different grammar pattern. Check the task’s required form separately.','다른 문형으로 같은 의미를 표현할 수 있습니다. 과제의 지정 문형은 별도로 확인하세요.','Eine Alternative kann denselben Inhalt mit einer anderen Struktur ausdrücken. Prüfe die geforderte Form gesondert.')}</p><button className={button} style={neutral} onClick={()=>speakJapaneseSentence(writingAlternatives[item.id])}><Volume2 size={16}/>{l('Listen','듣기','Anhören')}</button></details>}
      <p className="text-xs">{l('Target pattern','목표 문형','Zielstruktur')} · <span lang="ja">{target.canonicalForm}</span></p>{item.mode==='write' && <p className="text-sm font-semibold">{l('Review criteria','검토 기준','Prüfkriterien')}</p>}<p className="text-sm">{item.tip[lang]}</p>
      <button type="button" className={button} style={cardStyle} onClick={()=>speakJapaneseSentence(item.model)}><Volume2 size={16}/>{l('Listen to model (device voice)','예시 듣기 (기기 음성)','Modell hören (Gerätestimme)')}</button>
      {item.mode==='write' && session.revealed && !currentResult && <div className="space-y-2"><p className="text-sm">{l('Review the criteria above. You can revise your response in the writing field before finishing; this is a self-review, not automatic grading.','위 기준을 확인하세요. 완료 전에 위 입력란에서 답안을 수정할 수 있습니다. 자동 채점이 아닌 자기 검토입니다.','Prüfe die Kriterien oben. Du kannst deine Antwort im Schreibfeld überarbeiten; dies ist eine Selbstprüfung, keine automatische Bewertung.')}</p>{session.originalDraft!==undefined && session.originalDraft!==session.draft && <details className="text-sm"><summary className="cursor-pointer font-semibold">{l('Original draft','수정 전 답안','Ursprünglicher Entwurf')}</summary><p lang="ja" className="font-jp whitespace-pre-wrap break-words mt-2">{session.originalDraft}</p></details>}</div>}
      {item.mode==='write'&&session.revealed&&!currentResult&&<div className="rounded-xl border p-3 space-y-3" style={cardStyle}><h3 className="font-semibold">{l('Review and revise','검토 및 수정','Prüfen und überarbeiten')}</h3>{reviewCriteria.map((c,i)=><label key={i} className="flex items-start gap-2 text-sm"><input type="checkbox" checked={session.reviewChecks?.includes(i)??false} onChange={e=>update({reviewChecks:e.target.checked?[...new Set([...(session.reviewChecks??[]),i])]:session.reviewChecks?.filter(n=>n!==i)??[]})}/>{c[lang]}</label>)}<p className="text-sm">{session.reviewChecks?.length??0}/{reviewCriteria.length} {l('self-checked criteria (not a score)','자기 검토 기준 (점수 아님)','selbst geprüfte Kriterien (keine Note)')} · {session.originalDraft!==session.draft?l('Draft revised','초안 수정됨','Entwurf überarbeitet'):l('Original draft unchanged','초안 변경 없음','Entwurf unverändert')}</p><p className="text-sm">{l('Revise your answer above if needed.','필요하면 위 답안을 수정하세요.','Überarbeite bei Bedarf die Antwort oben.')}</p><label className="flex items-start gap-2 text-sm"><input type="checkbox" checked={session.saveReflection??false} onChange={e=>update({saveReflection:e.target.checked})}/>{l('Keep original and revised text in practice history (included in progress exports).','초안과 수정본을 연습 기록에 보관 (진도 내보내기에 포함).','Entwurf und Überarbeitung im Übungsverlauf behalten (in Fortschrittsexporten enthalten).')}</label></div>}
      {item.mode==='write'&&history.some(h=>h.itemId===item.id&&h.writingReflection)&&<details className="rounded-xl border p-3 space-y-3" style={cardStyle}><summary className="font-semibold cursor-pointer">{l('Previous saved revisions','이전에 저장한 수정본','Frühere gespeicherte Überarbeitungen')}</summary>{history.filter(h=>h.itemId===item.id&&h.writingReflection).slice(0,5).map(h=><article key={h.id} className="border-b py-2 space-y-1" style={{borderColor:'var(--stroke)'}}><p className="text-sm">{new Date(h.completedAt).toLocaleDateString(lang)}</p><p className="text-sm">{l('Original draft','초안','Entwurf')}</p><p lang="ja" className="font-jp whitespace-pre-wrap">{h.writingReflection!.original}</p><p className="text-sm">{l('Revised draft','수정본','Überarbeitung')}</p><p lang="ja" className="font-jp whitespace-pre-wrap">{h.writingReflection!.revision}</p></article>)}</details>}
      {session.revealed && !currentResult && <button type="button" className={button} style={strong} disabled={!answer.trim()} onClick={()=>record('self_assessed',true)}>{item.mode==='write'?l('Finish self-review','자기 검토 완료','Selbstprüfung abschließen'):l('I compared my response','답안을 비교했습니다','Ich habe meine Antwort verglichen')}</button>}
      {currentResult && <button type="button" className={button} style={strong} onClick={next}>{session.index+1===session.ids.length?l('See results','결과 보기','Ergebnisse ansehen'):l('Next challenge','다음 도전','Nächste Aufgabe')}<ArrowRight size={16}/></button>}
    </div>}
    <details className="text-xs" style={{color:'var(--muted)'}}><summary className="cursor-pointer">{l('End this round','이번 연습 종료','Runde beenden')}</summary><p className="my-2">{l('Completed attempts remain recorded; the current round will be cleared.','완료한 기록은 유지되며 현재 연습만 삭제됩니다.','Abgeschlossene Versuche bleiben erhalten; die aktuelle Runde wird verworfen.')}</p><button type="button" className={button} style={neutral} onClick={abandon}>{l('End round','연습 종료','Runde beenden')}</button></details>
  </section>;
}
