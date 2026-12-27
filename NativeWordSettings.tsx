import React,{useEffect,useRef,useState} from 'react';
import {levels,wordPack,packProgress,downloadWordPack,removeWordPack,type WordLevel} from './k/src/services/nativeWordAudio';
import type {UiLanguage} from './t/src/convergence/sharedContract';
export function NativeWordSettings({lang}:{lang:UiLanguage}){
 const l=(en:string,ko:string,de:string)=>lang==='ko'?ko:lang==='de'?de:en;
 const [counts,setCounts]=useState<Partial<Record<WordLevel,number>>>({}),[active,setActive]=useState<WordLevel|null>(null),[status,setStatus]=useState('');
 const [verified,setVerified]=useState(0);
 const running=useRef<AbortController|null>(null);
 const refresh=async()=>{try{setCounts(Object.fromEntries(await Promise.all(levels.map(async level=>[level,await packProgress(level)]))))}catch{setStatus(l('Offline recording storage unavailable.','오프라인 녹음 저장소를 사용할 수 없습니다.','Offline-Speicher für Aufnahmen nicht verfügbar.'))}};
 useEffect(()=>{void refresh();return()=>running.current?.abort()},[]);
 async function download(level:WordLevel){
  if(running.current)return;const controller=new AbortController();running.current=controller;setActive(level);setVerified(0);setStatus('');
  try{await downloadWordPack(level,controller.signal,(n)=>setVerified(n));setStatus(l('All recordings in this pack verified and saved.','이 팩의 모든 녹음을 검증하고 저장했습니다.','Alle Aufnahmen dieses Pakets geprüft und gespeichert.'))}
  catch{setStatus(controller.signal.aborted?l('Cancelled. Saved recordings are kept.','취소했습니다. 저장된 녹음은 유지됩니다.','Abgebrochen. Gespeicherte Aufnahmen bleiben erhalten.'):l('Some recordings could not be saved. Retry to resume.','일부 녹음을 저장하지 못했습니다. 다시 시도하세요.','Einige Aufnahmen konnten nicht gespeichert werden. Erneut versuchen.'))}
  finally{running.current=null;setActive(null);void refresh()}
 }
 return <section className="space-y-3" data-testid="native-word-packs">
 <h2>{l('Native vocabulary recordings','원어민 단어 녹음','Muttersprachliche Wortaufnahmen')}</h2>
 <p>{l('Recorded words play online when available; download a level for offline playback. Device speech remains available separately.','녹음이 있는 단어는 온라인에서 재생할 수 있습니다. 오프라인 재생은 레벨별로 다운로드하세요. 기기 음성은 별도로 사용할 수 있습니다.','Aufgenommene Wörter sind online abspielbar. Lade eine Stufe für Offline-Wiedergabe herunter. Die Gerätestimme bleibt separat verfügbar.')}</p>
 {levels.map(level=>{const words=wordPack(level),count=counts[level]??0,complete=count===words.length;return <article className="border rounded-xl p-3 space-y-2" style={{borderColor:'var(--stroke)'}} key={level}>
 <strong>{level} · {words.length} {l('recordings','개 녹음','Aufnahmen')} · {(words.reduce((a,w)=>a+w.bytes,0)/1048576).toFixed(1)} MiB</strong>
 <p>{l('Saved','저장됨','Gespeichert')}: {count}/{words.length}</p>
 <div className="flex flex-wrap gap-2">
 <button disabled={!!active} onClick={()=>void download(level)}>{complete?l('Verify / repair','검증 / 복구','Prüfen / reparieren'):count?l('Resume download','다운로드 계속','Download fortsetzen'):l('Download','다운로드','Herunterladen')}</button>
 {!!count&&<button disabled={!!active} onClick={()=>void removeWordPack(level).then(refresh).catch(()=>setStatus(l('Removal failed.','삭제 실패.','Entfernen fehlgeschlagen.')))}>{l('Remove','삭제','Entfernen')}</button>}
 {active===level&&<button onClick={()=>running.current?.abort()}>{l('Cancel','취소','Abbrechen')}</button>}
 </div>
 {active===level&&<><progress max={words.length} value={verified} aria-label={l('Verified recordings','검증된 녹음','Geprüfte Aufnahmen')}/><p>{verified}/{words.length}</p></>}
 </article>})}
 {status&&<p role="status">{status}</p>}
 <p><a href="https://kanjialive.com/credits/" target="_blank" rel="noreferrer">Kanji alive (Harumi Hibino Lory &amp; Arno Bosse)</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a> · {l('Unmodified word audio; selected and matched by written form and reading. Pitch accents are not independently certified.','원본 음원 그대로 표기와 독음이 일치하는 단어를 선별했습니다. 악센트는 별도로 검증하지 않았습니다.','Unveränderte Wortaufnahmen; nach Schreibweise und Lesung ausgewählt. Tonakzente sind nicht unabhängig geprüft.')}</p>
 </section>
}
