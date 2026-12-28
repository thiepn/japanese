// Online navigation always gets the current deployment's HTML, never a stale
// entry bundle whose lazy imports have since disappeared. Offline navigation
// uses the verified shell associated with the installed worker.
export async function onlineDocument(request:Request,timeoutMs=3500):Promise<Response|undefined>{
 const controller=new AbortController();
 const timer=setTimeout(()=>controller.abort(),timeoutMs);
 try{
  const response=await fetch(request,{cache:'no-store',signal:controller.signal});
  if(response.ok&&response.headers.get('content-type')?.includes('text/html'))return response;
 }catch{}finally{clearTimeout(timer)}
 return undefined;
}
