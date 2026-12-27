/**
 * Optional local-only browser microphone recorder for Shadowing & Speaking practice (Spec §57).
 * - Requests permission ONLY on explicit user click
 * - Never uploads audio; recordings live strictly in temporary browser object URLs
 * - Excluded from JSON backups by default
 * - Gracefully handles unsupported browsers and denied microphone permissions
 */

import { UiLanguage } from '../types/curriculum';
import { t3 } from './i18n';

export interface LocalRecordingController {
  stop: () => void;
}

export function isMicrophoneRecordingSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof navigator !== 'undefined' &&
    Boolean(navigator.mediaDevices?.getUserMedia) &&
    typeof MediaRecorder !== 'undefined'
  );
}

export async function startLocalMicRecording(
  onComplete: (audioUrl: string, durationSec: number) => void,
  onError: (friendlyMessage: string) => void,
  uiLanguage: UiLanguage = 'en'
): Promise<LocalRecordingController | null> {
  if (!isMicrophoneRecordingSupported()) {
    onError(
      t3(uiLanguage, {
        en: 'Local microphone recording is not supported in this browser environment. Shadowing audio playback still works normally.',
        ko: '이 브라우저 환경에서는 로컬 마이크 녹음이 지원되지 않습니다. 섀도잉 오디오 재생은 정상적으로 작동합니다.',
        de: 'Lokale Mikrofonaufnahme wird in dieser Browser-Umgebung nicht unterstützt. Die Audiowiedergabe zum Nachsprechen funktioniert weiterhin normal.',
      })
    );
    return null;
  }

  let stream: MediaStream | null = null;
  const release = () => stream?.getTracks().forEach(t => t.stop());
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const chunks: BlobPart[] = [];
    const recorder = new MediaRecorder(stream);
    const startedAt = Date.now();
    let settled = false;
    const fail = () => {
      release();
      if (settled) return;
      settled = true;
      onError(t3(uiLanguage, {
        en: 'Microphone recording encountered an unexpected browser error.',
        ko: '마이크 녹음 중 예상치 못한 브라우저 오류가 발생했습니다.',
        de: 'Bei der Mikrofonaufnahme ist ein unerwarteter Browserfehler aufgetreten.',
      }));
    };

    recorder.ondataavailable = (ev) => {
      if (ev.data && ev.data.size > 0) {
        chunks.push(ev.data);
      }
    };

    recorder.onstop = () => {
      release();
      if (settled) return;
      const blob = new Blob(chunks, { type: recorder.mimeType || 'audio/webm' });
      if (!blob.size) { fail(); return; }
      settled = true;
      const url = URL.createObjectURL(blob);
      const durationSec = Math.max(1, Math.round((Date.now() - startedAt) / 1000));
      onComplete(url, durationSec);
    };

    recorder.onerror = fail;

    recorder.start();

    return {
      stop: () => {
        try {
          if (recorder.state !== 'inactive') recorder.stop();
          else release();
        } catch { fail(); }
      },
    };
  } catch (err) {
    release();
    const errName = err instanceof Error ? err.name : '';
    if (errName === 'NotAllowedError' || errName === 'PermissionDeniedError') {
      onError(
        t3(uiLanguage, {
          en: 'Microphone access was denied. You can continue shadowing without recording or enable microphone permission in browser settings.',
          ko: '마이크 권한이 거부되었습니다. 녹음 없이 섀도잉을 계속하거나 브라우저 설정에서 마이크 권한을 허용해 주세요.',
          de: 'Der Mikrofonzugriff wurde verweigert. Du kannst ohne Aufnahme weiter nachsprechen oder die Berechtigung in den Browsereinstellungen aktivieren.',
        })
      );
    } else if (errName === 'NotFoundError') {
      onError(
        t3(uiLanguage, {
          en: 'No microphone device was detected on this system.',
          ko: '이 기기에서 마이크 장치를 찾을 수 없습니다.',
          de: 'Auf diesem Gerät wurde kein Mikrofon erkannt.',
        })
      );
    } else {
      onError(
        t3(uiLanguage, {
          en: 'Unable to access local microphone in this preview frame.',
          ko: '이 미리보기 환경에서는 로컬 마이크에 접근할 수 없습니다.',
          de: 'In dieser Vorschauumgebung ist kein Zugriff auf das lokale Mikrofon möglich.',
        })
      );
    }
    return null;
  }
}
