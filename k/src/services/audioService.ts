import { inspectAudioCapabilities, japaneseVoices, speakJapanese, stopJapaneseAudio, subscribeJapaneseVoices } from '../../../t/src/services/audio';
import type { AudioCapabilitySnapshot, AudioPort } from '../contracts/unifiedContract';

/**
 * Kotoba V3 — Local Browser SpeechSynthesis, Voice Selection, Hands-Free Audio & Local Recorder
 * Strictly offline-capable browser Web Speech API with:
 *  - Async Japanese voice detection (never silently falls back to an English voice for Japanese)
 *  - Full Japanese voice enumeration & explicit user voice selection
 *  - Honest availability reporting (never claims human recordings when using device TTS)
 *  - Sequential hands-free playback with configurable recall pauses & safe abort
 *  - LocalSpokenRecorder for private on-device shadowing / pronunciation self-check
 */

export interface AudioStatusInfo {
  status: 'ja-voice-ready' | 'voices-loading' | 'no-ja-voice' | 'unsupported';
  hasJapaneseVoice: boolean;
  voiceName: string | null;
  voiceCount: number;
}

export interface JapaneseVoiceOption {
  voiceURI: string;
  name: string;
  lang: string;
  localService: boolean;
}

export interface SpeechCapabilityStatus {
  supported: boolean;
  hasJapaneseVoice: boolean;
  voiceCount: number;
  activeVoiceName: string | null;
  sourceKind: 'independent-audio' | 'device-tts' | 'unavailable';
}

export interface SpeakOptions {
  reading?: string;
  rate?: number;
  volume?: number;
  lang?: 'ja-JP' | 'en-US' | 'ko-KR';
  onEnd?: () => void;
  onError?: () => void;
  onCancel?: () => void;
}

export interface HandsFreePlaybackItem {
  id: string;
  promptText: string;
  promptLang?: 'ja-JP' | 'en-US' | 'ko-KR';
  answerText: string;
  answerLang?: 'ja-JP' | 'en-US' | 'ko-KR';
  exampleJa?: string;
}

export interface HandsFreeOptions {
  rate?: number;
  volume?: number;
  pauseBetweenPromptAndAnswerMs?: number;
  pauseBetweenItemsMs?: number;
  repeatJapaneseCount?: number;
  onItemStart?: (index: number, phase: 'prompt' | 'answer' | 'example') => void;
  onComplete?: () => void;
}

export class LocalSpokenRecorder {
  private mediaRecorder: MediaRecorder | null = null;
  private recordedChunks: Blob[] = [];
  private activeStream: MediaStream | null = null;
  private recordingStart = 0;

  async start(): Promise<void> {
    if (
      typeof navigator === 'undefined' ||
      !navigator.mediaDevices?.getUserMedia ||
      typeof MediaRecorder === 'undefined'
    ) {
      throw new Error('Microphone recording is not supported in this browser.');
    }
    this.release();
    this.activeStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    this.recordedChunks = [];
    this.mediaRecorder = new MediaRecorder(this.activeStream);
    this.mediaRecorder.ondataavailable = (ev) => {
      if (ev.data.size > 0) this.recordedChunks.push(ev.data);
    };
    this.recordingStart = Date.now();
    this.mediaRecorder.start();
  }

  stop(): Promise<{ blob: Blob; durationMs: number; mimeType: string }> {
    return new Promise((resolve, reject) => {
      if (!this.mediaRecorder) {
        reject(new Error('No active recording.'));
        return;
      }
      const recorder = this.mediaRecorder;
      const mimeType = recorder.mimeType || 'audio/webm';
      recorder.onstop = () => {
        const blob = new Blob(this.recordedChunks, { type: mimeType });
        const durationMs = Math.max(200, Date.now() - this.recordingStart);
        this.release();
        resolve({ blob, durationMs, mimeType });
      };
      recorder.onerror = () => {
        this.release();
        reject(new Error('Recording failed.'));
      };
      recorder.stop();
    });
  }

  release(): void {
    this.activeStream?.getTracks().forEach((t) => t.stop());
    this.activeStream = null;
    this.mediaRecorder = null;
  }
}

class AudioService {
  private voices: SpeechSynthesisVoice[] = [];
  private voicesLoadedOnce = false;
  private initialized = false;
  private jaVoice: SpeechSynthesisVoice | null = null;
  private preferredVoiceURI: string | undefined = undefined;
  private listeners = new Set<(status: AudioStatusInfo) => void>();
  private sequenceAbortToken = 0;

  /**
   * Lazily binds Web Speech API voice listeners only when audio functionality is
   * actually invoked in a browser context — never on module import (§14).
   */
  ensureInitialized(): void {
    if (this.initialized) return;
    this.initialized = true;
    if (typeof window !== 'undefined' && !!window.speechSynthesis) {
      const load = () => {
        let list: SpeechSynthesisVoice[] = [];
        try { list = window.speechSynthesis.getVoices(); } catch {}
        if (list.length > 0) {
          this.voices = list;
          this.voicesLoadedOnce = true;
          this.resolveActiveVoice();
          this.emitStatus();
        }
      };
      load();
      window.speechSynthesis.addEventListener?.('voiceschanged', load);
      setTimeout(() => {
        if (!this.voicesLoadedOnce && typeof window !== 'undefined' && !!window.speechSynthesis) {
          try { this.voices = window.speechSynthesis.getVoices(); } catch { this.voices = []; }
          this.voicesLoadedOnce = true;
          this.resolveActiveVoice();
          this.emitStatus();
        }
      }, 900);
    }
  }

  isInitialized(): boolean {
    return this.initialized;
  }

  private emitStatus(): void {
    const status = this.getStatus();
    for (const cb of this.listeners) {
      try {
        cb(status);
      } catch {
        // Ignore subscriber error
      }
    }
  }

  private resolveActiveVoice(): void {
    const jaVoices = this.voices.filter((v) => v.lang.toLowerCase().startsWith('ja'));
    if (this.preferredVoiceURI) {
      const chosen = jaVoices.find((v) => v.voiceURI === this.preferredVoiceURI);
      if (chosen) {
        this.jaVoice = chosen;
        return;
      }
    }
    this.jaVoice =
      jaVoices.find((v) => v.lang.toLowerCase() === 'ja-jp' && v.localService) ||
      jaVoices.find((v) => v.lang.toLowerCase() === 'ja-jp') ||
      jaVoices[0] ||
      null;
  }

  getJapaneseVoices(): JapaneseVoiceOption[] {
    this.ensureInitialized();
    if (typeof window !== 'undefined' && !!window.speechSynthesis) {
      try { this.voices = window.speechSynthesis.getVoices(); } catch { this.voices = []; }
      if (this.voices.length) this.voicesLoadedOnce = true;
      this.resolveActiveVoice();
    }
    return japaneseVoices()
      .map((v) => ({
        voiceURI: v.voiceURI,
        name: v.name,
        lang: v.lang,
        localService: v.localService,
      }));
  }

  setPreferredVoiceURI(uri?: string): void {
    this.preferredVoiceURI = uri || undefined;
    if (this.initialized) {
      this.resolveActiveVoice();
      this.emitStatus();
    }
  }

  getStatus(): AudioStatusInfo {
    if(inspectAudioCapabilities().sourceLabel==='independent_audio')return {status:'ja-voice-ready',hasJapaneseVoice:true,voiceName:'Open JTalk (Mei)',voiceCount:this.getJapaneseVoices().length};
    if (!this.isSpeechSupported()) {
      return { status: 'unsupported', hasJapaneseVoice: false, voiceName: null, voiceCount: 0 };
    }
    this.ensureInitialized();
    const jaVoices = this.getJapaneseVoices();
    if (jaVoices.length > 0) {
      return {
        status: 'ja-voice-ready',
        hasJapaneseVoice: true,
        voiceName: this.jaVoice?.name || jaVoices[0].name,
        voiceCount: jaVoices.length,
      };
    }
    if (!this.voicesLoadedOnce) {
      return { status: 'voices-loading', hasJapaneseVoice: false, voiceName: null, voiceCount: 0 };
    }
    return { status: 'no-ja-voice', hasJapaneseVoice: false, voiceName: null, voiceCount: 0 };
  }

  subscribeVoiceChanges(cb: (status: AudioStatusInfo) => void): () => void {
    this.ensureInitialized();
    this.listeners.add(cb);
    const unsubscribe = subscribeJapaneseVoices(() => cb(this.getStatus()));
    return () => {
      unsubscribe();
      this.listeners.delete(cb);
    };
  }

  getCapabilityStatus(): SpeechCapabilityStatus {
    const st = this.getStatus();
    return {
      supported: inspectAudioCapabilities().supported,
      hasJapaneseVoice: st.hasJapaneseVoice,
      voiceCount: st.voiceCount,
      activeVoiceName: st.voiceName,
      sourceKind: inspectAudioCapabilities().sourceLabel==='independent_audio'?'independent-audio':st.hasJapaneseVoice ? 'device-tts' : 'unavailable',
    };
  }

  isSpeechSupported(): boolean {
    return typeof window !== 'undefined' && !!window.speechSynthesis;
  }

  hasJapaneseVoice(): boolean {
    return inspectAudioCapabilities().hasJapaneseVoice;
  }

  speak(text: string, options: SpeakOptions = {}): boolean {
    this.ensureInitialized();
    const lang = options.lang ?? 'ja-JP';
    const content = (options.reading && lang === 'ja-JP' ? options.reading : text).trim();
    if ((!this.isSpeechSupported() && lang!=='ja-JP') || !content) {
      options.onError?.();
      return false;
    }
    if (lang === 'ja-JP') return speakJapanese(content, {
      preferredVoiceUri: this.preferredVoiceURI, rate: options.rate ?? 1, volume: options.volume ?? 1, rateBounds:[.5,1.5],
      onEnd: options.onEnd, onError: options.onError, onCancel: options.onCancel,
    });
    try {
      stopJapaneseAudio();
      const utter = new SpeechSynthesisUtterance(content);
      utter.lang = lang;
      utter.rate = Math.max(0.5, Math.min(1.5, options.rate ?? 1.0));
      if (options.volume !== undefined) {
        utter.volume = Math.max(0, Math.min(1, options.volume));
      }
      {
        const prefix = lang.slice(0, 2).toLowerCase();
        const match = this.voices.find((v) => v.lang.toLowerCase().startsWith(prefix));
        if (match) utter.voice = match;
      }
      utter.onend = () => options.onEnd?.();
      utter.onerror = () => options.onError?.();
      window.speechSynthesis.speak(utter);
      return true;
    } catch {
      options.onError?.();
      return false;
    }
  }

  speakAsync(text: string, lang: 'ja-JP' | 'en-US' | 'ko-KR' = 'ja-JP', rate = 1.0, volume = 1.0): Promise<boolean> {
    return new Promise((resolve) => {
      const ok = this.speak(text, {
        lang,
        rate,
        volume,
        onEnd: () => resolve(true),
        onError: () => resolve(false),
        onCancel: () => resolve(false),
      });
      if (!ok) resolve(false);
    });
  }

  speakJapanese(text: string, rate = 1.0): Promise<boolean> {
    return this.speakAsync(text, 'ja-JP', rate);
  }

  private waitMs(ms: number, token: number): Promise<boolean> {
    return new Promise((resolve) => {
      setTimeout(() => resolve(this.sequenceAbortToken === token), Math.max(0, ms));
    });
  }

  async playHandsFreeSequence(items: HandsFreePlaybackItem[], options: HandsFreeOptions = {}): Promise<void> {
    if (!this.hasJapaneseVoice() || items.length === 0) {
      options.onComplete?.();
      return;
    }
    const token = ++this.sequenceAbortToken;
    const rate = options.rate ?? 0.95;
    const volume = options.volume ?? 1.0;
    const pauseAns = options.pauseBetweenPromptAndAnswerMs ?? 2500;
    const pauseNext = options.pauseBetweenItemsMs ?? 1500;
    const repeatCount = Math.max(1, Math.min(3, options.repeatJapaneseCount ?? 1));

    for (let i = 0; i < items.length; i++) {
      if (this.sequenceAbortToken !== token) return;
      const item = items[i];
      options.onItemStart?.(i, 'prompt');
      for (let r = 0; r < repeatCount; r++) {
        if (this.sequenceAbortToken !== token) return;
        await this.speakAsync(item.promptText, item.promptLang ?? 'ja-JP', rate, volume);
        if (r < repeatCount - 1) {
          if (!(await this.waitMs(650, token))) return;
        }
      }
      if (!(await this.waitMs(pauseAns, token))) return;

      options.onItemStart?.(i, 'answer');
      await this.speakAsync(item.answerText, item.answerLang ?? 'en-US', Math.min(1.1, rate + 0.05), volume);
      if (this.sequenceAbortToken !== token) return;

      if (item.exampleJa) {
        if (!(await this.waitMs(700, token))) return;
        options.onItemStart?.(i, 'example');
        await this.speakAsync(item.exampleJa, 'ja-JP', rate, volume);
      }
      if (!(await this.waitMs(pauseNext, token))) return;
    }

    if (this.sequenceAbortToken === token) {
      options.onComplete?.();
    }
  }

  stop(): void {
    this.sequenceAbortToken++;
    stopJapaneseAudio();
  }

  stopSpeaking(): void {
    this.stop();
  }
}

export const audioService = new AudioService();

let hostAudioPortOverride: AudioPort | null = null;

/**
 * Adapts the standalone browser AudioService to the shared pre-convergence AudioPort interface.
 */
export function createStandaloneAudioPort(): AudioPort {
  return {
    isSpeechSupported: () => inspectAudioCapabilities().supported,
    hasJapaneseVoice: () => audioService.hasJapaneseVoice(),
    getStatus: (): AudioCapabilitySnapshot => {
      const st = audioService.getStatus();
      return {
        ...st,
        sourceKind: inspectAudioCapabilities().sourceLabel==='independent_audio'?'independent-audio':st.hasJapaneseVoice ? 'device-tts' : 'unavailable',
      };
    },
    getJapaneseVoices: () => audioService.getJapaneseVoices(),
    setPreferredVoiceURI: (uri?: string) => audioService.setPreferredVoiceURI(uri),
    subscribeVoiceChanges: (cb) =>
      audioService.subscribeVoiceChanges((st) =>
        cb({
          ...st,
          sourceKind: inspectAudioCapabilities().sourceLabel==='independent_audio'?'independent-audio':st.hasJapaneseVoice ? 'device-tts' : 'unavailable',
        })
      ),
    speak: (text, options) =>
      audioService.speak(text, {
        reading: options?.reading,
        rate: options?.rate,
        volume: options?.volume,
        lang: options?.lang === 'de-DE' ? 'en-US' : options?.lang,
        onEnd: options?.onEnd,
        onError: options?.onError,
        onCancel: options?.onCancel,
      }),
    speakAsync: (text, lang, rate, volume) => audioService.speakAsync(text, lang, rate, volume),
    stop: () => audioService.stop(),
  };
}

const standaloneAudioPortSingleton = createStandaloneAudioPort();

/**
 * Allows an embedding host to replace Kotoba's standalone audio controller
 * with a unified shared AudioPort (pass null to restore standalone default).
 */
export function setHostAudioPort(port: AudioPort | null): void {
  hostAudioPortOverride = port;
}

export function getActiveAudioPort(): AudioPort {
  return hostAudioPortOverride || standaloneAudioPortSingleton;
}

