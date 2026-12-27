import React,{useEffect,useRef,useState} from "react";
import type {UiLanguage} from "./t/src/convergence/sharedContract";
type Preview=Awaited<ReturnType<NonNullable<Window["japaneseHost"]>["inspectTransfer"]>>;
const names={t:"Kana|가나|Kana",k:"Vocabulary & kanji|어휘와 한자|Wortschatz & Kanji",b:"Grammar & sentences|문법과 문장|Grammatik & Sätze"};
const download=(text:string,file:string)=>{
 const url=URL.createObjectURL(new Blob([text],{type:"application/json"})),a=document.createElement("a");
 a.href=url;a.download=file;a.click();setTimeout(()=>URL.revokeObjectURL(url),10000);
};
const fileDate=()=>new Date().toISOString().slice(0,10);
export function ProgressPortability({lang}:{lang:UiLanguage}){
 const l=(s:string)=>s.split("|")[lang==="ko"?1:lang==="de"?2:0]??s.split("|")[0],host=window.japaneseHost!;
 const [busy,setBusy]=useState(false),[message,setMessage]=useState(""),[previous,setPrevious]=useState<string>();
 const [preview,setPreview]=useState<{name:string;text:string;data:Preview}>();
 const input=useRef<HTMLInputElement>(null);
 useEffect(()=>{let active=true;host.previousTransferInfo().then(date=>{if(active)setPrevious(date)}).catch(()=>{});return()=>{active=false}},[host]);
 async function exportFile(full:boolean){
  if(busy)return;setBusy(true);setMessage("");
  try{
   const data=await host.backup(full);
   download(JSON.stringify(data),"THIEPN-"+(full?"Backup":"Progress")+"-"+fileDate()+".json");
   setMessage(l("File prepared for download.|다운로드 파일 준비 완료.|Datei zum Download bereit."));
  }catch(e){setMessage(String(e))}finally{setBusy(false)}
 }
 async function choose(file:File){
  setBusy(true);setPreview(undefined);setMessage("");
  try{
   if(file.size>256*1024*1024)throw Error(l("File exceeds 256 MiB.|파일 크기가 256 MiB를 초과합니다.|Datei über 256 MiB."));
   const text=await file.text(),data=await host.inspectTransfer(text);
   setPreview({name:file.name,text,data});
  }catch(e){setMessage(String(e))}finally{setBusy(false)}
 }
 async function restore(replace:boolean){
  if(busy||!preview)return;
  if(replace&&!window.confirm(l("Replace all three academies on this device? Your current progress will be saved as a recoverable file. The two histories will not be merged. Close other Japanese app tabs before continuing.|이 기기의 세 학습 영역을 모두 교체할까요? 현재 진도는 복구할 수 있는 파일로 저장됩니다. 두 기록은 합쳐지지 않습니다. 다른 일본어 앱 탭을 닫고 계속하세요.|Alle drei Akademien auf diesem Gerät ersetzen? Dein aktueller Fortschritt wird als Wiederherstellungsdatei gespeichert. Die Verläufe werden nicht zusammengeführt. Schließe vor dem Fortfahren andere Japanisch-App-Tabs.")))return;
  setBusy(true);setMessage("");
  try{
   if(replace){await host.replaceFromTransfer(preview.text);location.reload();return}
   const result=await host.ingest(preview.text);
   if(result!=="Already imported"&&preview.data.modules.some(m=>!m.existing)){location.reload();return}
   setMessage(result==="Import complete"?l("Import complete. Reload to use the restored progress.|가져오기 완료. 복원한 진도를 사용하려면 새로고침하세요.|Import abgeschlossen. Lade neu, um den wiederhergestellten Fortschritt zu nutzen."):result);
   setPreview(undefined);
  }catch(e){setMessage(String(e))}finally{setBusy(false)}
 }
 async function downloadPrevious(){
  if(busy)return;setBusy(true);setMessage("");
  try{const prior=await host.previousTransfer();if(!prior)throw Error(l("No previous transfer snapshot found.|이전 학습 파일이 없습니다.|Keine vorherige Transferdatei gefunden."));download(prior.text,"THIEPN-Before-transfer-"+prior.date.slice(0,10)+".json");}
  catch(e){setMessage(String(e))}finally{setBusy(false)}
 }
 return <section className="r120-portability" aria-label={l("Progress transfer|진도 이전|Fortschritt übertragen")}>
  <h2>{l("Progress transfer|진도 이전|Fortschritt übertragen")}</h2>
  <p>{l("Move progress using a local file. No account, server or automatic merging is required.|로컬 파일로 진도를 옮기세요. 계정, 서버 또는 자동 병합이 필요하지 않습니다.|Übertrage Fortschritt per lokaler Datei. Kein Konto, Server oder automatisches Zusammenführen erforderlich.")}</p>
  <div className="r120-portability-actions">
   <button type="button" disabled={busy} onClick={()=>void exportFile(false)}>{l("Export progress file|진도 파일 내보내기|Fortschrittsdatei exportieren")}</button>
   <button type="button" disabled={busy} onClick={()=>input.current?.click()}>{l("Choose progress or backup file|진도 또는 백업 파일 선택|Fortschritts- oder Sicherungsdatei wählen")}</button>
   <input ref={input} type="file" accept="application/json,.json" hidden onChange={e=>{const file=e.currentTarget.files?.[0];e.currentTarget.value="";if(file)void choose(file)}}/>
  </div>
  <p>{l("Includes learning records, review schedules, saved items, settings and recordings. Excludes archived import files from older devices.|학습 기록, 복습 일정, 저장 항목, 설정 및 녹음을 포함합니다. 이전 기기에서 가져온 보관 파일은 제외합니다.|Enthält Lernverlauf, Wiederholungstermine, gespeicherte Inhalte, Einstellungen und Aufnahmen. Frühere Importarchive sind ausgeschlossen.")}</p>
  {preview&&<div className="r120-transfer-preview">
   <h3>{l("Import preview|가져오기 미리보기|Importvorschau")}</h3><p className="r120-filename">{preview.name}{preview.data.createdAt&&Number.isFinite(Date.parse(preview.data.createdAt))?" · "+new Date(preview.data.createdAt).toLocaleDateString(lang):""}</p>
   {preview.data.modules.map(m=><div className="r120-transfer-row" key={m.key}><strong>{l(names[m.key])}</strong><div><span>{l("Current device|현재 기기|Dieses Gerät")}</span><b>{m.current.targets}</b> {l("review records|복습 기록|Wiederholungseinträge")} · {m.current.activity} {l("activity records|활동 기록|Aktivitäten")}{m.current.recordings>0&&" · "+m.current.recordings+" "+l("recordings|녹음|Aufnahmen")}</div><div><span>{l("Incoming file|가져올 파일|Importdatei")}</span><b>{m.incoming.targets}</b> {l("review records|복습 기록|Wiederholungseinträge")} · {m.incoming.activity} {l("activity records|활동 기록|Aktivitäten")}{m.incoming.recordings>0&&" · "+m.incoming.recordings+" "+l("recordings|녹음|Aufnahmen")}</div></div>)}
   {preview.data.alreadyImported&&<p>{l("This file was previously imported or archived.|이 파일은 이전에 가져왔거나 보관했습니다.|Diese Datei wurde bereits importiert oder archiviert.")}</p>}
   <div className="r120-portability-actions"><button type="button" disabled={busy||preview.data.alreadyImported} onClick={()=>void restore(false)}>{l("Import without replacing|교체 없이 가져오기|Ohne Ersetzen importieren")}</button>{preview.data.canReplace&&<button type="button" className="r120-replace" disabled={busy} onClick={()=>void restore(true)}>{l("Replace device progress|이 기기 진도 교체|Fortschritt auf diesem Gerät ersetzen")}</button>}<button type="button" disabled={busy} onClick={()=>setPreview(undefined)}>{l("Cancel|취소|Abbrechen")}</button></div>
   <p>{l("Import without replacing fills only missing academies and archives the incoming file. Replace uses the incoming history instead and retains a recoverable copy of this device. Only complete integrity-checked files can replace progress.|교체 없이 가져오면 없는 영역만 채우고 파일을 보관합니다. 교체하면 가져온 기록으로 바꾸고 이 기기의 복구용 파일을 남깁니다. 무결성을 확인한 전체 파일만 교체할 수 있습니다.|Ohne Ersetzen werden nur fehlende Akademien übernommen und die Datei archiviert. Ersetzen nutzt den importierten Verlauf und behält eine wiederherstellbare Kopie dieses Geräts. Nur vollständige, integritätsgeprüfte Dateien können den Fortschritt ersetzen.")}</p>
  </div>}
  <details><summary>{l("Complete backup & recovery|전체 백업 및 복구|Vollständige Sicherung & Wiederherstellung")}</summary><div className="r120-portability-actions">
   <button type="button" disabled={busy} onClick={()=>void exportFile(true)}>{l("Export complete backup|전체 백업 내보내기|Vollständige Sicherung exportieren")}</button>
   {previous&&<button type="button" disabled={busy} onClick={()=>void downloadPrevious()}>{l("Download progress before last replacement|마지막 교체 전 진도 다운로드|Fortschritt vor letztem Ersetzen herunterladen")} · {new Date(previous).toLocaleDateString(lang)}</button>}
  </div></details>
  <p role="status">{busy?l("Working… Do not close this page.|처리 중… 페이지를 닫지 마세요.|Wird verarbeitet… Seite nicht schließen."):message}</p>
 </section>;
}
