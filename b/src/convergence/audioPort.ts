/**
 * Bunshō Pre-Convergence Audio & Recording Service Ports (§14)
 *
 * Wraps Bunshō's standalone Web Speech synthesis (`src/utils/audio.ts`) and
 * ephemeral browser microphone recorder (`src/utils/recorder.ts`) behind
 * host-replaceable ports. Importing this module performs ZERO global audio
 * or speechSynthesis initialization.
 */

import {
  cancelSpeech,
  ensureVoicesListenerRegistered,
  getAudioStatus,
  playJapaneseChime,
  setAudioUiLanguage,
  speakJapaneseSentence,
} from '../utils/audio';
import {
  isMicrophoneRecordingSupported,
  startLocalMicRecording,
} from '../utils/recorder';
import type {
  AudioServicePort,
  AudioServiceStatus,
  AudioSpeakOptions,
  RecordingServicePort,
  UiLanguage,
} from './contract';

export function createStandaloneAudioPort(): AudioServicePort {
  return {
    speak(options: AudioSpeakOptions): number {
      ensureVoicesListenerRegistered();
      return speakJapaneseSentence(
        options.text,
        options.rate ?? 1.0,
        options.onStart,
        options.onEnd,
        options.onError,
        options.preferredVoiceURI,
        options.uiLanguage
      );
    },
    cancel(): number {
      return cancelSpeech();
    },
    playFeedbackChime(kind, enabled = true): void {
      playJapaneseChime(kind, enabled);
    },
    getStatus(preferredVoiceURI?: string): AudioServiceStatus {
      return getAudioStatus(preferredVoiceURI);
    },
    setUiLanguage(lang: UiLanguage): void {
      setAudioUiLanguage(lang);
    },
  };
}

export function createStandaloneRecordingPort(
  uiLanguage: UiLanguage = 'en'
): RecordingServicePort {
  return {
    isSupported(): boolean {
      return isMicrophoneRecordingSupported();
    },
    async startRecording() {
      let resolvedUrl: string | null = null;
      let resolvedDurationMs = 0;
      let errorMsg: string | null = null;
      let finishResolver:
        | ((val: { url: string; blob: Blob; durationMs: number; mimeType: string } | null) => void)
        | null = null;

      const controller = await startLocalMicRecording(
        (audioUrl, durationSec) => {
          resolvedUrl = audioUrl;
          resolvedDurationMs = durationSec * 1000;
          if (finishResolver) {
            finishResolver({
              url: audioUrl,
              blob: new Blob([], { type: 'audio/webm' }),
              durationMs: resolvedDurationMs,
              mimeType: 'audio/webm',
            });
            finishResolver = null;
          }
        },
        (msg) => {
          errorMsg = msg;
          if (finishResolver) {
            finishResolver(null);
            finishResolver = null;
          }
        },
        uiLanguage
      );

      if (!controller) {
        return {
          ok: false as const,
          error: errorMsg || 'Local microphone recording is unavailable.',
        };
      }

      return {
        ok: true as const,
        handle: {
          stop: () =>
            new Promise((resolve) => {
              if (resolvedUrl) {
                resolve({
                  url: resolvedUrl,
                  blob: new Blob([], { type: 'audio/webm' }),
                  durationMs: resolvedDurationMs,
                  mimeType: 'audio/webm',
                });
                return;
              }
              finishResolver = resolve;
              controller.stop();
            }),
          cancel: () => {
            finishResolver = null;
            controller.stop();
          },
        },
      };
    },
  };
}
