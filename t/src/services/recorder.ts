export interface RecorderSession {
  stop: () => Promise<{ blob: Blob; mimeType: string; durationMs: number } | null>;
  cancel: () => void;
}

export function isRecordingSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof navigator !== 'undefined' &&
    Boolean(navigator.mediaDevices?.getUserMedia) &&
    typeof MediaRecorder !== 'undefined'
  );
}

/**
 * Starts a local-only microphone recording ONLY when explicitly triggered by the user.
 * Automatically releases MediaStream tracks upon stop or cancel. Never transmits audio externally.
 */
export async function startLocalRecording(): Promise<
  { ok: true; session: RecorderSession } | { ok: false; reason: string }
> {
  if (!isRecordingSupported()) {
    return { ok: false, reason: 'Microphone recording is not supported in this browser environment.' };
  }

  let stream: MediaStream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  } catch (err) {
    const name = err instanceof Error ? err.name : '';
    if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
      return { ok: false, reason: 'Microphone permission was denied. You can continue all other lessons normally.' };
    }
    return { ok: false, reason: 'No microphone hardware was available or accessible.' };
  }

  const releaseTracks = () => {
    for (const track of stream.getTracks()) {
      try {
        track.stop();
      } catch {
        // ignore
      }
    }
  };

  try {
    const mimeType = MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
      ? 'audio/webm;codecs=opus'
      : MediaRecorder.isTypeSupported('audio/webm')
        ? 'audio/webm'
        : '';

    const recorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
    const chunks: BlobPart[] = [];
    const startedAt = Date.now();

    recorder.ondataavailable = (ev) => {
      if (ev.data && ev.data.size > 0) chunks.push(ev.data);
    };

    recorder.start();

    const session: RecorderSession = {
      stop: () =>
        new Promise((resolve) => {
          if (recorder.state === 'inactive') {
            releaseTracks();
            resolve(null);
            return;
          }
          recorder.onstop = () => {
            const durationMs = Math.max(200, Date.now() - startedAt);
            const finalType = recorder.mimeType || mimeType || 'audio/webm';
            const blob = new Blob(chunks, { type: finalType });
            releaseTracks();
            resolve({ blob, mimeType: finalType, durationMs });
          };
          recorder.stop();
        }),
      cancel: () => {
        try {
          if (recorder.state !== 'inactive') recorder.stop();
        } catch {
          // ignore
        }
        releaseTracks();
      },
    };

    return { ok: true, session };
  } catch {
    releaseTracks();
    return { ok: false, reason: 'Could not initialize local audio recorder.' };
  }
}
