import {isModuleLoadError,recoverCurrentApp} from './releaseRecovery';
import React,{useEffect,useState} from "react";
import type {UiLanguage} from "./t/src/convergence/sharedContract";
import "./error-notice.css";
let latest="";
export function reportStudyError(error:unknown){
 const message=String(error??"Unknown error");
 latest=message;window.dispatchEvent(new CustomEvent("study-error-notice",{detail:message}));
}
export function ErrorNotice({lang}:{lang:UiLanguage}){
 const [message,setMessage]=useState(latest);
 useEffect(()=>{
  const update=(event:Event)=>setMessage(String((event as CustomEvent).detail));
  window.addEventListener("study-error-notice",update);
  return()=>window.removeEventListener("study-error-notice",update);
 },[]);
 if(!message)return null;
 const l=(en:string,ko:string,de:string)=>lang==="ko"?ko:lang==="de"?de:en;
 const moduleError=isModuleLoadError(message);
 const conflict=/another tab|storage conflict|last saved revision|reload required|progress was not saved/i.test(message);
 const quota=/quotaexceeded|quota|disk full/i.test(message);
 const title=moduleError?l("App update required","앱 업데이트 필요","App-Update erforderlich"):conflict?l("Progress could not be saved","진도를 저장하지 못했습니다","Fortschritt konnte nicht gespeichert werden"):quota?l("Browser storage is full","브라우저 저장 공간이 부족합니다","Browserspeicher ist voll"):l("Something could not be loaded or saved","불러오기 또는 저장에 실패했습니다","Laden oder Speichern fehlgeschlagen");
 const detail=moduleError?l("Open the latest version online. Your saved progress is kept.","온라인에서 최신 버전을 여세요. 저장된 진도는 유지됩니다.","Öffne die neueste Version online. Dein gespeicherter Fortschritt bleibt erhalten."):conflict?l("Another window may have changed the saved data. Reload to use the last saved progress. Unsaved answers in this window may be lost.","다른 창에서 저장된 데이터가 바뀌었을 수 있습니다. 마지막으로 저장된 진도를 불러오려면 새로고침하세요. 이 창에서 저장되지 않은 답안은 사라질 수 있습니다.","Ein anderes Fenster hat möglicherweise die gespeicherten Daten geändert. Lade den letzten gespeicherten Stand neu. Ungespeicherte Antworten in diesem Fenster können verloren gehen."):quota?l("Free device space without clearing this app’s site data.","이 앱의 사이트 데이터를 삭제하지 말고 기기 저장 공간을 확보하세요.","Gib Gerätespeicher frei, ohne die Website-Daten dieser App zu löschen."):l("Check your connection and retry. Your existing saved data has not been reset.","연결을 확인하고 다시 시도하세요. 기존 저장 데이터는 초기화되지 않았습니다.","Prüfe deine Verbindung und versuche es erneut. Gespeicherte Daten wurden nicht zurückgesetzt.");
 return <aside className="study-error-notice" role="alert" data-testid="study-error-notice">
  <strong>{title}</strong><p>{detail}</p>
  <details><summary>{l("Technical details","오류 세부 정보","Technische Details")}</summary><p>{message}</p></details>
  <div><button type="button" onClick={()=>moduleError?void recoverCurrentApp().catch(reportStudyError):location.reload()}>{moduleError?l("Open latest version","최신 버전 열기","Neueste Version öffnen"):conflict?l("Reload saved progress","저장된 진도 다시 불러오기","Gespeicherten Stand laden"):l("Reload app","앱 새로고침","App neu laden")}</button>
  <button type="button" onClick={()=>{latest="";setMessage("")}}>{l("Dismiss","닫기","Schließen")}</button></div>
 </aside>;
}
