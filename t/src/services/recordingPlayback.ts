// Preserve verified bytes and pitch-preserving HTML media playback. Prepare
// the same media element during the tap, before cache/network/crypto awaits.
// If a browser still refuses source switching, a fresh tap plays the already
// verified blob synchronously instead of repeating the asynchronous load.
const silence = 'data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQIAAAAAAA==';
export function primeRecordingElement(): HTMLAudioElement {
  const element = new Audio(silence);
  element.preload = 'auto';
  try { void element.play().catch(()=>{}); } catch {}
  return element;
}
export function playVerifiedBlob(element: HTMLAudioElement, blob: Blob, rate: number, volume: number,
  onStart:()=>void,onEnd:()=>void,onError:(error:unknown)=>void):()=>void {
  const url=URL.createObjectURL(blob);
  let closed=false;
  let timer:ReturnType<typeof setTimeout>|undefined;
  const cleanup=()=>{
    if(closed)return;closed=true;clearTimeout(timer);
    element.onplaying=element.onended=element.onerror=null;
    element.pause();element.removeAttribute('src');element.load();
    URL.revokeObjectURL(url);
  };
  const fail=(error:unknown)=>{if(!closed){cleanup();onError(error);}};
  try {
    element.pause();
    element.src=url;
    element.playbackRate=rate; element.volume=volume;
    let started=false;
    element.onplaying=()=>{if(!closed&&!started){started=true;clearTimeout(timer);timer=setTimeout(()=>fail(new Error('Recording did not finish')),Number.isFinite(element.duration)?Math.max(15000,element.duration/rate*1000+10000):120000);onStart();}};
    element.onended=()=>{if(!closed){cleanup();onEnd();}};
    element.onerror=()=>fail(new Error('Recording media error'));
    timer=setTimeout(()=>fail(new Error('Recording did not start')),10000);
    void element.play().catch(fail);
  } catch(error){fail(error);}
  return cleanup;
}
