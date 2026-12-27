// Per-tab transient checkpoint, separate from learner history. Never stores audio.
export function readListeningDraft<T>(key:string):T|undefined{
 try{const value=JSON.parse(sessionStorage.getItem('thiepn-listening-r124:'+key)??'null');return value?.version===1?value.state as T:undefined;}catch{return undefined;}
}
export function saveListeningDraft<T>(key:string,state:T){
 try{sessionStorage.setItem('thiepn-listening-r124:'+key,JSON.stringify({version:1,state}));}catch{/* Existing learner progress remains independent of this optional checkpoint. */}
}
