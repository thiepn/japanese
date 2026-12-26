export interface AudioCapabilities {
  supported: boolean;
  hasJapaneseVoice: boolean;
  japaneseVoices: { voiceURI: string; name: string; lang: string; localService: boolean }[];
  sourceLabel: 'device_tts' | 'unavailable';
}

export function inspectAudioCapabilities(): AudioCapabilities {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return { supported: false, hasJapaneseVoice: false, japaneseVoices: [], sourceLabel: 'unavailable' };
  }
  const voices = window.speechSynthesis.getVoices();
  const jp = voices
    .filter((v) => v.lang.toLowerCase().startsWith('ja'))
    .map((v) => ({
      voiceURI: v.voiceURI,
      name: v.name,
      lang: v.lang,
      localService: v.localService,
    }));

  return {
    supported: true,
    hasJapaneseVoice: jp.length > 0,
    japaneseVoices: jp,
    sourceLabel: jp.length > 0 ? 'device_tts' : 'unavailable',
  };
}

export function stopJapaneseAudio(): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // ignore browser speechSynthesis cancellation quirks
  }
}

export interface SpeakOptions {
  rate?: number;
  volume?: number;
  preferredVoiceUri?: string;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (reason: string) => void;
}

/**
 * Plays Japanese text via device Web Speech API cleanly:
 * - Cancels overlapping previous utterances before speaking.
 * - Never pretends unavailable TTS succeeded.
 * - Preserves pitch & avoids distortion when slowing playback slightly.
 */
export function speakJapanese(text: string, opts: SpeakOptions = {}): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    opts.onError?.('Speech synthesis is unavailable in this browser.');
    return false;
  }

  const voices = window.speechSynthesis.getVoices();
  const jpVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('ja'));

  if (jpVoices.length === 0) {
    // An empty voice list is not confirmation of a Japanese voice.
    opts.onError?.('No Japanese (ja-JP) voice is available yet on this device.');
    return false;
  }

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ja-JP';
    utterance.rate = Math.min(1.2, Math.max(0.65, opts.rate ?? 0.9));
    utterance.volume = Math.min(1, Math.max(0, opts.volume ?? 0.9));
    utterance.pitch = 1.0;

    const chosen =
      (opts.preferredVoiceUri && jpVoices.find((v) => v.voiceURI === opts.preferredVoiceUri)) ||
      jpVoices.find((v) => v.localService) ||
      jpVoices[0];
    if (chosen) {
      utterance.voice = chosen;
    }

    utterance.onstart = () => opts.onStart?.();
    utterance.onend = () => opts.onEnd?.();
    utterance.onerror = (ev) => {
      const code = (ev as SpeechSynthesisErrorEvent | undefined)?.error;
      if (code === 'canceled' || code === 'interrupted') return;
      opts.onError?.('Audio playback could not complete on this device.');
    };

    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    opts.onError?.('Audio playback failed in this browser.');
    return false;
  }
}
