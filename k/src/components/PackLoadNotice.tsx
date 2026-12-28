import React,{useEffect,useState} from 'react';
type PackStatus={state:'ready'|'loading'|'unavailable';retry:()=>void};
export function useRetryablePack(enabled:boolean,ready:boolean,load:()=>Promise<unknown>):PackStatus{
 const [attempt,setAttempt]=useState(0),[failed,setFailed]=useState(false);
 useEffect(()=>{
  if(!enabled||ready)return;
  let active=true;
  setFailed(false);
  Promise.resolve().then(load).catch(()=>{if(active)setFailed(true)});
  return()=>{active=false};
 },[enabled,ready,load,attempt]);
 return {state:ready?'ready':failed?'unavailable':'loading',retry:()=>{setFailed(false);setAttempt(n=>n+1)}};
}
export function PackLoadNotice({status,lang,label}:{status:PackStatus;lang:string;label:string}){
 if(status.state==='ready')return null;
 const local=(s:string)=>s.split('|')[lang==='ko'?1:lang==='de'?2:0]||s.split('|')[0];
 return <div className="rounded-xl border p-4 my-3" style={{background:'var(--card)',color:'var(--ink)',borderColor:'var(--stroke)'}} data-testid="pack-load-notice">
  <p role={status.state==='unavailable'?'alert':'status'} className="text-sm font-medium">{local(label)} · {local(status.state==='unavailable'?'Unavailable. Reconnect or download offline content.|불러올 수 없습니다. 연결을 확인하거나 오프라인 콘텐츠를 다운로드하세요.|Nicht verfügbar. Verbindung prüfen oder Offline-Inhalte herunterladen.':'Loading…|불러오는 중…|Wird geladen…')}</p>
  {status.state==='unavailable'&&<button type="button" className="r74-return mt-2" onClick={status.retry}>{local('Retry|다시 시도|Erneut versuchen')}</button>}
 </div>
}
