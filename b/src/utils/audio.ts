import type { AudioServicePort } from '../convergence/contract';
import { UiLanguage } from '../types/curriculum';
import { t3 } from './i18n';

export interface JapaneseVoiceOption {
  voiceURI: string;
  name: string;
  lang: string;
  localService: boolean;
}

export interface AudioStatus {
  supported: boolean;
  hasJapaneseVoice: boolean;
  voiceName: string | null;
  availableVoices: JapaneseVoiceOption[];
}

export type AudioPlaybackState = 'idle' | 'playing' | 'error';

let cachedVoice: SpeechSynthesisVoice | null = null;
let sharedAudioCtx: AudioContext | null = null;
let audioPlaybackGeneration = 0;
let activeAudioUiLanguage: UiLanguage = 'en';
let hostAudioDelegate: AudioServicePort | null = null;
let isDelegatingAudio = false;

/**
 * Allows a unified host shell to replace Bunshō's standalone Web Speech / chime audio
 * implementation with a shared host AudioServicePort (§17). Passing `null` restores
 * standalone browser audio.
 */
export function setHostAudioDelegate(delegate: AudioServicePort | null): void {
  hostAudioDelegate = delegate;
}

export function getHostAudioDelegate(): AudioServicePort | null {
  return hostAudioDelegate;
}

export function setAudioUiLanguage(lang: UiLanguage): void {
  activeAudioUiLanguage = lang;
  if (hostAudioDelegate && !isDelegatingAudio) {
    isDelegatingAudio = true;
    try {
      hostAudioDelegate.setUiLanguage?.(lang);
    } catch {
      // ignore host setUiLanguage errors
    } finally {
      isDelegatingAudio = false;
    }
  }
}

/**
 * Returns the current monotonic audio playback generation token.
 * Callers can compare a captured token against this to ignore stale callbacks or scheduled timers.
 */
export function getCurrentAudioGeneration(): number {
  return audioPlaybackGeneration;
}

export function isAudioGenerationCurrent(token: number): boolean {
  return token === audioPlaybackGeneration;
}

export function advanceAudioGeneration(): number {
  audioPlaybackGeneration += 1;
  return audioPlaybackGeneration;
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

export type JapaneseChimeKind = 'flip' | 'good' | 'correct' | 'again' | 'complete' | 'omikuji';

export function cancelSpeech(): number {
  const token = advanceAudioGeneration();
  if (hostAudioDelegate && !isDelegatingAudio) {
    isDelegatingAudio = true;
    try {
      hostAudioDelegate.cancel();
      return token;
    } catch {
      // ignore host cancel errors
    } finally {
      isDelegatingAudio = false;
    }
    return token;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore speech synthesis cancellation errors
    }
  }
  return token;
}

/**
 * Synthesizes traditional Japanese acoustic sounds using the Web Audio API:
 * - 'flip': Crisp hyōshigi / suzuribako inkstone wooden tap
 * - 'good': Shimmering Edo Fūrin (江戸風鈴) glass wind chime harmonic
 * - 'again': Soft bamboo shishi-odoshi knock
 * - 'complete': Warm Taiko thrum + Kyoto temple Rin singing bowl
 * - 'omikuji': Wooden hexagonal omikuji box shake + bright koto pluck
 */
export function playJapaneseChime(kind: JapaneseChimeKind, enabled: boolean = true): void {
  if (!enabled) return;
  if (hostAudioDelegate && !isDelegatingAudio) {
    isDelegatingAudio = true;
    try {
      hostAudioDelegate.playFeedbackChime(kind, enabled);
      return;
    } catch {
      // ignore host chime errors
    } finally {
      isDelegatingAudio = false;
    }
  }
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    if (kind === 'flip') {
      // Suzuribako / Hyoshigi wood-and-stone tap
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(190, now + 0.045);

      gain.gain.setValueAtTime(0.11, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.055);
    } else if (kind === 'good' || kind === 'correct') {
      // Edo Furin (風鈴) glass wind chime (Yo-scale pentatonic harmonic D6 + A6)
      const freqs = [1174.66, 1760.0];
      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        const start = now + idx * 0.055;
        osc.frequency.setValueAtTime(f, start);

        gain.gain.setValueAtTime(0.09, start);
        gain.gain.exponentialRampToValueAtTime(0.0008, start + 0.55);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.58);
      });
    } else if (kind === 'again') {
      // Soft bamboo shishi-odoshi low knock
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(130, now + 0.11);

      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.13);
    } else if (kind === 'omikuji') {
      // Koto pentatonic arpeggio (Hirajoshi / Yo scale: D5 - E5 - G5 - A5 - D6)
      const notes = [587.33, 659.25, 783.99, 880.0, 1174.66];
      notes.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        const start = now + idx * 0.06;
        osc.frequency.setValueAtTime(f, start);

        gain.gain.setValueAtTime(0.09, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.38);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.4);
      });
    } else if (kind === 'complete') {
      // Warm Taiko thrum + Temple Rin singing bowl
      const taiko = ctx.createOscillator();
      const taikoGain = ctx.createGain();
      taiko.type = 'sine';
      taiko.frequency.setValueAtTime(115, now);
      taiko.frequency.exponentialRampToValueAtTime(58, now + 0.35);
      taikoGain.gain.setValueAtTime(0.18, now);
      taikoGain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
      taiko.connect(taikoGain);
      taikoGain.connect(ctx.destination);
      taiko.start(now);
      taiko.stop(now + 0.42);

      const rin = ctx.createOscillator();
      const rinGain = ctx.createGain();
      rin.type = 'sine';
      rin.frequency.setValueAtTime(1046.5, now + 0.08);
      rinGain.gain.setValueAtTime(0.1, now + 0.08);
      rinGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.95);
      rin.connect(rinGain);
      rinGain.connect(ctx.destination);
      rin.start(now + 0.08);
      rin.stop(now + 0.98);
    }
  } catch {
    // Ignore audio context restriction errors
  }
}

export function getAvailableJapaneseVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return [];
  }
  try {
    const voices = window.speechSynthesis.getVoices();
    if (!voices || voices.length === 0) return [];

    return voices.filter(
      (v) =>
        v.lang.toLowerCase().startsWith('ja') ||
        v.lang.toLowerCase().includes('jp') ||
        v.name.toLowerCase().includes('japanese')
    );
  } catch {
    return [];
  }
}

function findBestJapaneseVoice(preferredVoiceURI?: string): SpeechSynthesisVoice | null {
  const jpVoices = getAvailableJapaneseVoices();
  if (jpVoices.length === 0) return null;

  if (preferredVoiceURI) {
    const exact = jpVoices.find(
      (v) => v.voiceURI === preferredVoiceURI || v.name === preferredVoiceURI
    );
    if (exact) {
      cachedVoice = exact;
      return exact;
    }
  }

  const preferred =
    jpVoices.find(
      (v) => v.name.includes('Kyoko') || v.name.includes('Otoya') || v.name.includes('Google')
    ) ||
    jpVoices.find((v) => v.localService) ||
    jpVoices[0];

  cachedVoice = preferred;
  return preferred;
}

let voicesListenerRegistered = false;

export function ensureVoicesListenerRegistered(): void {
  if (voicesListenerRegistered) return;
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    voicesListenerRegistered = true;
    try {
      if (typeof window.speechSynthesis.addEventListener === 'function') {
        window.speechSynthesis.addEventListener('voiceschanged', () => {
          findBestJapaneseVoice();
        });
      } else {
        window.speechSynthesis.onvoiceschanged = () => {
          findBestJapaneseVoice();
        };
      }
    } catch {
      // Ignore environments where speechSynthesis event registration is restricted
    }
  }
}

export function getAudioStatus(preferredVoiceURI?: string): AudioStatus {
  if (hostAudioDelegate && !isDelegatingAudio) {
    isDelegatingAudio = true;
    try {
      const status = hostAudioDelegate.getStatus(preferredVoiceURI);
      return {
        supported: status.supported,
        hasJapaneseVoice: status.hasJapaneseVoice,
        voiceName: status.voiceName,
        availableVoices: status.availableVoices,
      };
    } catch {
      // fall through to standalone browser check
    } finally {
      isDelegatingAudio = false;
    }
  }
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return {
      supported: false,
      hasJapaneseVoice: false,
      voiceName: null,
      availableVoices: [],
    };
  }
  ensureVoicesListenerRegistered();
  const jpVoices = getAvailableJapaneseVoices();
  const voice = findBestJapaneseVoice(preferredVoiceURI) || cachedVoice;
  return {
    supported: true,
    hasJapaneseVoice: Boolean(voice),
    voiceName: voice ? voice.name : null,
    availableVoices: jpVoices.map((v) => ({
      voiceURI: v.voiceURI,
      name: v.name,
      lang: v.lang,
      localService: v.localService,
    })),
  };
}

export function speakJapaneseSentence(
  text: string,
  rate: number = 1.0,
  onStart?: () => void,
  onEnd?: () => void,
  onError?: (reason: string) => void,
  preferredVoiceURI?: string,
  uiLanguage?: UiLanguage
): number {
  const token = advanceAudioGeneration();
  const lang = uiLanguage ?? activeAudioUiLanguage;
  // Host ports may synchronously report errors or use unrelated generation IDs.
  // Wrap all callbacks in our own token and defer delivery until the caller has received it.
  const start = onStart, end = onEnd, error = onError;
  onStart = () => queueMicrotask(() => {if(isAudioGenerationCurrent(token))start?.();});
  onEnd = () => queueMicrotask(() => {if(isAudioGenerationCurrent(token))end?.();});
  onError = (reason: string) => queueMicrotask(() => {if(isAudioGenerationCurrent(token))error?.(reason);});

  if (hostAudioDelegate && !isDelegatingAudio) {
    isDelegatingAudio = true;
    try {
      hostAudioDelegate.speak({
        text,
        rate,
        preferredVoiceURI,
        uiLanguage: lang,
        onStart,
        onEnd,
        onError,
      });
      return token;
    } catch {
      // fall through to standalone playback
    } finally {
      isDelegatingAudio = false;
    }
  }

  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    onError?.(
      t3(lang, {
        en: 'Browser speech synthesis is not available in this environment.',
        ko: '이 브라우저 환경에서는 음성 합성을 사용할 수 없습니다.',
        de: 'Die Sprachsynthese des Browsers ist in dieser Umgebung nicht verfügbar.',
      })
    );
    return token;
  }

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ja-JP';
    utterance.rate = Math.max(0.6, Math.min(1.4, rate));

    const voice = findBestJapaneseVoice(preferredVoiceURI);
    if (!voice) {
      onError?.(t3(lang, {en:'No Japanese device voice is available.',ko:'일본어 기기 음성을 사용할 수 없습니다.',de:'Keine japanische Gerätestimme verfügbar.'}));
      return token;
    }
    utterance.voice = voice;

    utterance.onstart = () => {
      if (!isAudioGenerationCurrent(token)) return;
      onStart?.();
    };
    utterance.onend = () => {
      if (!isAudioGenerationCurrent(token)) return;
      onEnd?.();
    };
    utterance.onerror = (ev) => {
      if (!isAudioGenerationCurrent(token)) return;
      const errCode = (ev as SpeechSynthesisErrorEvent | undefined)?.error;
      // Browser fires 'canceled' or 'interrupted' during normal cancellation; do not show an error toast for explicit cancels
      if (errCode === 'canceled' || errCode === 'interrupted') {
        return;
      }
      onError?.(
        errCode
          ? t3(lang, {
              en: `Japanese speech audio could not play (${errCode}).`,
              ko: `일본어 음성을 재생할 수 없습니다 (${errCode}).`,
              de: `Japanische Sprachausgabe konnte nicht abgespielt werden (${errCode}).`,
            })
          : t3(lang, {
              en: 'Japanese speech audio could not play on this device.',
              ko: '이 기기에서 일본어 음성을 재생할 수 없습니다.',
              de: 'Japanische Sprachausgabe konnte auf diesem Gerät nicht abgespielt werden.',
            })
      );
    };

    window.speechSynthesis.speak(utterance);
  } catch {
    if (isAudioGenerationCurrent(token)) {
      onError?.(
        t3(lang, {
          en: 'Unable to play Japanese speech audio on this device.',
          ko: '이 기기에서 일본어 음성을 재생할 수 없습니다.',
          de: 'Japanische Sprachausgabe kann auf diesem Gerät nicht abgespielt werden.',
        })
      );
    }
  }
  return token;
}
