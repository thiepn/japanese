// A user-requested update may activate only if no other app window is open.
// Other tabs can be studying on the old worker and must not be interrupted.
export function mayActivateWaitingWorker(requester:string|undefined,clients:readonly {id:string}[]){
 return !!requester&&clients.length===1&&clients[0].id===requester;
}
export type ActivationContext={pageReleaseId:string;protectedShellHashes:string[]};
export function requestWaitingActivation(worker:{postMessage(message:unknown,transfer:Transferable[]):void},timeoutMs=5000,context?:ActivationContext):Promise<"activating"|"other-tabs"|"unsupported">{
 return new Promise(resolve=>{
  const channel=new MessageChannel();
  let done=false;
  const finish=(outcome:"activating"|"other-tabs"|"unsupported")=>{
   if(done)return;done=true;clearTimeout(timer);channel.port1.close();resolve(outcome);
  };
  const timer=setTimeout(()=>finish("unsupported"),timeoutMs);
  channel.port1.onmessage=e=>finish(e.data==="activating"||e.data==="other-tabs"?e.data:"unsupported");
  try{worker.postMessage({type:"THIEPN_ACTIVATE_WHEN_ALONE",...context},[channel.port2]);}catch{finish("unsupported")}
 });
}
