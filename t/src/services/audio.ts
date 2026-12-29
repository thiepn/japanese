import { independentSupported, startIndependent } from './independentAudio';
export interface AudioCapabilities {
  supported: boolean;
  hasJapaneseVoice: boolean;
  japaneseVoices: { voiceURI: string; name: string; lang: string; localService: boolean }[];
  sourceLabel: 'independent_audio' | 'device_tts' | 'unavailable';
}

function synth(): SpeechSynthesis | undefined {
  return typeof window === 'undefined' ? undefined : window.speechSynthesis;
}
export function japaneseVoices(): SpeechSynthesisVoice[] {
  try { return (synth()?.getVoices() ?? []).filter(v => /^ja(?:[-_]|$)/i.test(v.lang)); }
  catch { return []; }
}
export function inspectAudioCapabilities(): AudioCapabilities {
  const voices = japaneseVoices();
  const independent=independentSupported();
  return { supported: independent || !!synth(), hasJapaneseVoice: independent || voices.length > 0,
    japaneseVoices: voices.map(({voiceURI,name,lang,localService})=>({voiceURI,name,lang,localService})),
    sourceLabel: independent ? 'independent_audio' : voices.length ? 'device_tts' : 'unavailable' };
}

// Some Android/PWA engines never fire voiceschanged, including after returning
// from device settings. Poll only while subscribed; read fresh on every tap.
export function subscribeJapaneseVoices(listener: () => void): () => void {
  const speech = synth();
  if (!speech) return () => {};
  let previous = JSON.stringify(inspectAudioCapabilities());
  const refresh = () => {
    const current = JSON.stringify(inspectAudioCapabilities());
    if (current !== previous) { previous = current; listener(); }
  };
  speech.addEventListener?.('voiceschanged', refresh);
  window.addEventListener?.('focus', refresh);
  window.addEventListener?.('pageshow', refresh);
  if (typeof document !== 'undefined') document.addEventListener('visibilitychange', refresh);
  const timer = setInterval(() => {
    if (typeof document === 'undefined' || !document.hidden) refresh();
  }, 750);
  return () => {
    clearInterval(timer);
    speech.removeEventListener?.('voiceschanged', refresh);
    window.removeEventListener?.('focus', refresh);
    window.removeEventListener?.('pageshow', refresh);
    if (typeof document !== 'undefined') document.removeEventListener('visibilitychange', refresh);
  };
}

let active: { cancel: () => void } | undefined;
export function stopJapaneseAudio(): void {
  const hadActive = !!active;
  active?.cancel();
  try { const speech = synth(); if (hadActive || speech?.speaking || speech?.pending) speech?.cancel(); } catch { /* unavailable engine */ }
}

export interface SpeakOptions {
  rate?: number;
  volume?: number;
  preferredVoiceUri?: string;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (reason: string) => void;
  onCancel?: () => void;
  rateBounds?: readonly [number,number];
}

// Always invoke speak synchronously from the interaction, never wait for
// asynchronous voice enumeration (which can discard mobile user activation).
// Explicit Japanese voices only: no misleading English pronunciation.
function speakDeviceJapanese(text: string, opts: SpeakOptions = {}): boolean {
  const speech = synth();
  if (!speech || typeof SpeechSynthesisUtterance === 'undefined') {
    opts.onError?.('Speech synthesis is unavailable in this browser.'); return false;
  }
  if (!text.trim()) { opts.onError?.('No Japanese text to play.'); return false; }
  stopJapaneseAudio();
  const voices = japaneseVoices();
  const chosen = voices.find(v=>v.voiceURI===opts.preferredVoiceUri) ??
    voices.find(v=>v.localService) ?? voices[0];
  if (!chosen) {
    opts.onError?.('No Japanese voice detected. Install Japanese device speech, refresh voices, and tap again.');
    return false;
  }
  // Hold a strong reference to the current utterance, and settle all terminal
  // states including native engines that never dispatch start/end.
  let utter: SpeechSynthesisUtterance;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let finished = false, started=false;
  const finish = (kind: 'end'|'error'|'cancel', reason = '') => {
    if (finished) return;
    finished = true; clearTimeout(timer);
    if (active === owner) active = undefined;
    if (utter) utter.onstart = utter.onend = utter.onerror = null;
    if (kind === 'end') opts.onEnd?.();
    else if (kind === 'cancel') opts.onCancel?.();
    else opts.onError?.(reason);
  };
  const owner = { cancel: () => finish('cancel') };
  const timeout = (reason: string) => {
    // Clear the owner before cancel: synchronous interrupted events are stale.
    finish('error', reason);
    if (!active) try { speech.cancel(); } catch {}
  };
  try {
    utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'ja-JP'; utter.voice = chosen;
    const [minRate,maxRate]=opts.rateBounds??[0.65,1.2];
    utter.rate = Math.min(maxRate, Math.max(minRate, opts.rate ?? 0.9));
    utter.volume = Math.min(1, Math.max(0, opts.volume ?? 0.9));
    utter.pitch = 1;
    active = owner;
    utter.onstart = () => {
      if (finished||started) return;
      started=true;clearTimeout(timer);
      timer = setTimeout(()=>timeout('Japanese speech did not finish. Tap to retry.'), Math.max(30000, text.length * 650 / utter.rate));
      opts.onStart?.();
    };
    utter.onend = () => started ? finish('end') : finish('error','Japanese speech ended without a playback-start event. Tap to retry.');
    utter.onerror = ev => finish('error', 'Japanese speech failed (' + (ev.error || 'unknown') + '). Tap to retry or check device speech settings.');
    timer = setTimeout(()=>timeout('Japanese speech did not start. Tap to retry or check device speech settings.'), 6000);
    if (speech.paused) speech.resume();
    speech.speak(utter);
    return !finished;
  } catch {
    finish('error','Audio playback failed in this browser.'); return false;
  }
}

// Generated reference speech first; the device voice is only a fallback.
export function speakJapanese(text:string,opts:SpeakOptions={}):boolean {
  if(!independentSupported())return speakDeviceJapanese(text,opts);
  if(!text.trim()){opts.onError?.('No Japanese text to play.');return false}
  stopJapaneseAudio();
  let cancel:()=>void=()=>{};
  const owner={cancel:()=>cancel()};
  active=owner;
  try {
    cancel=startIndependent(text,opts,(kind,reason)=>{
      if(active!==owner)return;
      active=undefined;
      if(kind==='end')opts.onEnd?.();
      else if(kind==='cancel')opts.onCancel?.();
      else if(japaneseVoices().length&&!reason?.includes('Playback blocked'))speakDeviceJapanese(text,opts);
      else opts.onError?.(reason||'Independent Japanese audio unavailable.');
    });
    return true;
  }catch{
    if(active===owner)active=undefined;
    if(japaneseVoices().length)return speakDeviceJapanese(text,opts);
    opts.onError?.('Independent audio could not start. Tap to retry.');return false;
  }
}
