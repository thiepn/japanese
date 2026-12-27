import React,{useEffect,useRef,useState} from 'react';
import {listeningPacks,packInstalled,downloadListeningPack,removeListeningPack,packBytes,type ListeningPack} from './b/src/utils/nativeListening';
import type {UiLanguage} from './t/src/convergence/sharedContract';
export function AudioPackSettings({lang}:{lang:UiLanguage}){
 const l=(en:string,ko:string,de:string)=>lang==='ko'?ko:lang==='de'?de:en;
 const [installed,setInstalled]=useState<string[]>([]),[active,setActive]=useState(''),[progress,setProgress]=useState(0),[status,setStatus]=useState('');
 const abort=useRef<AbortController|null>(null);
 const refresh=async()=>setInstalled((await Promise.all(listeningPacks.map(async p=>await packInstalled(p)?p.id:null))).filter((x):x is string=>x!==null));
 useEffect(()=>{void refresh();return()=>abort.current?.abort()},[]);
 async function download(p:ListeningPack){
  if(abort.current)return;const controller=new AbortController();abort.current=controller;setActive(p.id);setProgress(0);setStatus('');
  try{await downloadListeningPack(p,controller.signal,(done,total)=>setProgress(done/total));setStatus(l('Recording saved offline.','녹음 오프라인 저장 완료.','Aufnahme offline gespeichert.'));}
  catch{setStatus(controller.signal.aborted?l('Download cancelled.','다운로드 취소됨.','Download abgebrochen.'):l('Download failed. Check storage or connectivity.','다운로드 실패. 저장 공간 또는 연결을 확인하세요.','Download fehlgeschlagen. Speicher oder Verbindung prüfen.'));}
  finally{abort.current=null;setActive('');void refresh();}
 }
 return <section className="space-y-3" data-testid="native-audio-packs">
  <h2>{l('Listening downloads','듣기 다운로드','Hör-Downloads')}</h2>
  {!listeningPacks.length?<p>{l('No licensed native recordings are available yet. Listening uses Japanese device speech; offline playback requires an installed offline voice.','아직 이용 가능한 허가된 원어민 녹음이 없습니다. 기기 일본어 음성을 사용하며 오프라인 재생에는 오프라인 음성 설치가 필요합니다.','Noch keine lizenzierten Muttersprachleraufnahmen verfügbar. Das Hörtraining nutzt die japanische Gerätestimme; offline ist eine installierte Offline-Stimme erforderlich.')}</p>:listeningPacks.map(p=><article key={p.id} className="border rounded-xl p-3 space-y-2" style={{borderColor:'var(--stroke)'}}>
   <strong>{p.title[lang]}</strong><p>{Math.ceil(packBytes(p)/1048576*10)/10} MiB · {p.attribution} · {p.license}</p>
   {installed.includes(p.id)?<button disabled={!!active} onClick={()=>void removeListeningPack(p).then(refresh).catch(()=>setStatus(l('Could not remove recording.','녹음을 삭제할 수 없습니다.','Aufnahme konnte nicht entfernt werden.')))}>{l('Remove download','다운로드 삭제','Download entfernen')}</button>:<button disabled={!!active} onClick={()=>void download(p)}>{l('Download recordings','녹음 다운로드','Aufnahmen herunterladen')}</button>}
   {active===p.id&&<><progress max={1} value={progress}/><button onClick={()=>abort.current?.abort()}>{l('Cancel download','다운로드 취소','Download abbrechen')}</button></>}
  </article>)}
  {status&&<p role="status">{status}</p>}
 </section>
}
