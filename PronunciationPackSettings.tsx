import React,{useEffect,useRef,useState} from 'react';
import {downloadPronunciationPack,pronunciationManifest,pronunciationProgress,removePronunciationPack,type PronunciationManifest} from './t/src/services/pronunciationPack';
import type {UiLanguage} from './t/src/convergence/sharedContract';
export function PronunciationPackSettings({lang}:{lang:UiLanguage}){
 const l=(en:string,ko:string,de:string)=>lang==='ko'?ko:lang==='de'?de:en;
 const [manifest,setManifest]=useState<PronunciationManifest>(),[bytes,setBytes]=useState(0),[busy,setBusy]=useState(false),[notice,setNotice]=useState('');
 const controller=useRef<AbortController|null>(null);
 const refresh=async()=>{try{const m=await pronunciationManifest();setManifest(m);setBytes(await pronunciationProgress(m))}catch{setNotice(l('Connect to download the pronunciation pack.','인터넷에 연결해 발음 팩을 다운로드하세요.','Zum Download des Aussprachepakets verbinden.'))}};
 useEffect(()=>{void refresh();return()=>controller.current?.abort()},[]);
 async function download(){
  if(!manifest||controller.current)return;const abort=new AbortController();controller.current=abort;setBusy(true);setNotice('');
  try{await downloadPronunciationPack(manifest,abort.signal,setBytes);setNotice(l('Pronunciation pack verified and saved.','발음 팩 저장 및 검증 완료.','Aussprachepaket geprüft und gespeichert.'))}
  catch{setNotice(abort.signal.aborted?l('Download paused. Resume anytime.','다운로드가 일시 정지되었습니다.','Download pausiert. Jederzeit fortsetzen.'):l('Download failed. Check connection or storage and resume.','다운로드 실패. 연결 및 저장 공간을 확인하세요.','Download fehlgeschlagen. Verbindung oder Speicher prüfen.'))}
  finally{controller.current=null;setBusy(false);setBytes(await pronunciationProgress(manifest))}
 }
 const complete=!!manifest&&bytes===manifest.bytes;
 return <section className="space-y-3" data-testid="pronunciation-pack">
  <h2>{l('Offline Japanese pronunciation','오프라인 일본어 발음','Japanische Offline-Aussprache')}</h2>
  <p>{l('Generated Japanese audio works without installed device voices. Download once for offline words, sentences, and exercises. Native recordings remain available separately.','기기 음성 없이 일본어 발음을 생성합니다. 오프라인 단어, 문장, 연습을 위해 다운로드하세요. 원어민 녹음은 별도로 이용할 수 있습니다.','Generierte japanische Aussprache benötigt keine installierte Gerätestimme. Ein Download für Wörter, Sätze und Übungen. Originalaufnahmen sind separat verfügbar.')}</p>
  {manifest&&<><progress value={bytes} max={manifest.bytes}/><p>{(bytes/1048576).toFixed(1)} / {(manifest.bytes/1048576).toFixed(1)} MiB</p></>}
  {!complete&&<button disabled={busy} onClick={()=>manifest?void download():void refresh()}>{l('Download / resume pronunciation pack','발음 팩 다운로드 / 계속','Aussprachepaket herunterladen / fortsetzen')}</button>}
  {busy&&<button onClick={()=>controller.current?.abort()}>{l('Pause','일시 정지','Pausieren')}</button>}
  {complete&&<button disabled={busy} onClick={()=>void download()}>{l('Verify pronunciation pack','발음 팩 검증','Aussprachepaket prüfen')}</button>}
  {complete&&<button disabled={busy} onClick={()=>void removePronunciationPack().then(()=>setBytes(0)).catch(()=>setNotice(l('Could not remove pack.','팩을 삭제할 수 없습니다.','Paket konnte nicht entfernt werden.')))}>{l('Remove pronunciation download','발음 다운로드 삭제','Aussprache-Download entfernen')}</button>}
  {notice&&<p role="status">{notice}</p>}
  <p>Open JTalk / HTS · <a href="/pronunciation-v2/ENGINE-LICENSE.txt">BSD / MIT</a> · <a href="/pronunciation-v2/DICTIONARY-LICENSE.txt">NAIST-JDIC</a> · Mei (MMDAgent Project Team, Nagoya Institute of Technology, 2009–2013) · <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a> · <a href="/pronunciation-v2/VOICE-LICENSE.txt">{l('Voice license','음성 라이선스','Stimmlizenz')}</a></p>
 </section>
}
