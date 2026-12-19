/**
 * Replaceable host service ports for Audio, Recorder, Lexical Lookup, and
 * Localization (Common Pre-Convergence Contract V1.0.1 Sections 4, 10, 12).
 *
 * Guarantees:
 * - Zero audio or service-worker initialization side effects on import.
 * - Honest graceful degradation when Kotoba lexical authority is unavailable
 *   (never invents canonical Kotoba lexeme IDs).
 * - Implements the exact frozen `LocalizationPort` (`getProfile` + `subscribe`)
 *   and translates `translationHidden` <-> internal `translationDisplay` without
 *   resetting learner progress on locale change.
 */

import type { LearnerSettings, TranslationDisplay } from '../domain/types';
import {
  inspectAudioCapabilities,
  speakJapanese,
  stopJapaneseAudio,
} from '../services/audio';
import { playGameSfx } from '../services/gameSfx';
import { isRecordingSupported, startLocalRecording } from '../services/recorder';
import type {
  AudioCapabilitySnapshot,
  AudioPort,
  AudioSpeakRequest,
  LexicalCandidate,
  LexicalLookupPort,
  LexicalLookupRequest,
  LocalizationPort,
  LocalizationProfile,
  LookupResult,
  RecorderPort,
  UiLanguage,
} from './contracts';

/**
 * Default lazy standalone audio port wrapping local Web Speech API + woodblock SFX.
 * No AudioContext or speechSynthesis calls occur until a method is explicitly invoked.
 */
export function createStandaloneAudioPort(): AudioPort {
  return {
    inspectCapabilities(): AudioCapabilitySnapshot {
      const cap = inspectAudioCapabilities();
      return {
        supported: cap.supported,
        hasJapaneseVoice: cap.hasJapaneseVoice,
        japaneseVoices: cap.japaneseVoices,
        sourceLabel: cap.sourceLabel,
      };
    },

    speak(request: AudioSpeakRequest): boolean {
      return speakJapanese(request.text, {
        rate: request.rate,
        volume: request.volume,
        preferredVoiceUri: request.preferredVoiceUri,
        onStart: request.onStart,
        onEnd: request.onEnd,
        onError: request.onError,
      });
    },

    stop(): void {
      stopJapaneseAudio();
    },

    playEffect(effect, volume = 0.7): void {
      playGameSfx(effect, volume);
    },

    subscribeCapabilitiesChanged(listener: () => void): () => void {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        return () => {};
      }
      window.speechSynthesis.addEventListener?.('voiceschanged', listener);
      return () => {
        window.speechSynthesis.removeEventListener?.('voiceschanged', listener);
      };
    },
  };
}

/**
 * Default lazy standalone microphone recorder port wrapping src/services/recorder.ts.
 * Never requests microphone permissions until startRecording() is explicitly called.
 */
export function createStandaloneRecorderPort(): RecorderPort {
  return {
    isSupported(): boolean {
      return isRecordingSupported();
    },
    startRecording() {
      return startLocalRecording();
    },
  };
}

/**
 * Default standalone LexicalLookupPort when Kotoba is not mounted in-process.
 * Explicitly returns `{ status: "unavailable", requiredPack }` rather than
 * inventing canonical Kotoba lexeme IDs or copying the Kotoba dictionary.
 */
export function createUnavailableLexicalLookupPort(
  requiredPack = 'kotoba-lexical-core'
): LexicalLookupPort {
  return {
    async lookupSurface(
      request: LexicalLookupRequest
    ): Promise<LookupResult<LexicalCandidate[]>> {
      if (!request.surface.trim()) {
        return { status: 'not-found' };
      }
      return {
        status: 'unavailable',
        requiredPack,
      };
    },
  };
}

/**
 * Resolves the exact frozen shared `LocalizationProfile` distinguishing UI,
 * explanation, answer, optional comparison languages, and `translationHidden`.
 */
export function resolveLocalizationProfile(
  settings: Pick<LearnerSettings, 'locale' | 'translationDisplay' | 'showHangulCues'>,
  hostOverride?: Partial<LocalizationProfile>
): LocalizationProfile {
  const uiLanguage: UiLanguage = hostOverride?.uiLanguage ?? settings.locale;
  const explanationLanguage: UiLanguage =
    hostOverride?.explanationLanguage ?? uiLanguage;
  const comparisonLanguage: UiLanguage | null =
    hostOverride?.comparisonLanguage !== undefined
      ? hostOverride.comparisonLanguage
      : uiLanguage === 'ko' && settings.showHangulCues
        ? 'ko'
        : null;

  return {
    uiLanguage,
    explanationLanguage,
    answerLanguage: hostOverride?.answerLanguage ?? 'ja',
    comparisonLanguage,
    translationHidden:
      hostOverride?.translationHidden ?? settings.translationDisplay === 'hidden',
  };
}

/**
 * Translates a frozen shared `LocalizationProfile` back into Foundations'
 * internal settings patch without touching or resetting any learner progress.
 */
export function fromSharedLocalizationProfileToSettingsPatch(
  profile: LocalizationProfile
): Pick<LearnerSettings, 'locale' | 'translationDisplay' | 'showHangulCues'> {
  const translationDisplay: TranslationDisplay = profile.translationHidden
    ? 'hidden'
    : profile.uiLanguage;
  return {
    locale: profile.uiLanguage,
    translationDisplay,
    showHangulCues: profile.uiLanguage === 'ko' && profile.comparisonLanguage === 'ko',
  };
}

/**
 * Implements the exact frozen shared `LocalizationPort` backed by Foundations
 * settings and optional host overrides.
 */
export function createFoundationsLocalizationPort(params: {
  getSettings(): Pick<LearnerSettings, 'locale' | 'translationDisplay' | 'showHangulCues'>;
  subscribeSettings?(listener: () => void): () => void;
  hostOverride?: Partial<LocalizationProfile>;
}): LocalizationPort {
  const getProfile = (): LocalizationProfile =>
    resolveLocalizationProfile(params.getSettings(), params.hostOverride);

  return {
    getProfile,
    subscribe(listener: (profile: LocalizationProfile) => void): () => void {
      if (!params.subscribeSettings) {
        return () => {};
      }
      return params.subscribeSettings(() => {
        listener(getProfile());
      });
    },
  };
}
