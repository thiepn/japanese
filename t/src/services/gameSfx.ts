export type GameSfxType = 'tap' | 'hit' | 'combo' | 'miss' | 'victory';

let sharedCtx: AudioContext | null = null;

function getAudioCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!sharedCtx) {
    try {
      sharedCtx = new Ctor();
    } catch {
      return null;
    }
  }
  if (sharedCtx.state === 'suspended') {
    void sharedCtx.resume().catch(() => {});
  }
  return sharedCtx;
}

function playTone(
  ctx: AudioContext,
  freq: number,
  startOffset: number,
  duration: number,
  gainPeak: number,
  type: OscillatorType = 'sine',
  freqEnd?: number
): void {
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (freqEnd !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);
  }
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(Math.max(0.0005, gainPeak), now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.01);
}

/** Subtle Japanese stationery / woodblock synthesized game chimes */
export function playGameSfx(sfx: GameSfxType, volume = 0.7): void {
  if (volume <= 0.01) return;
  const ctx = getAudioCtx();
  if (!ctx) return;

  const base = Math.min(1, Math.max(0.05, volume)) * 0.14;

  try {
    switch (sfx) {
      case 'tap':
        // Soft woodblock click
        playTone(ctx, 640, 0, 0.055, base * 0.7, 'triangle', 480);
        break;
      case 'hit':
        // Crisp pentatonic pluck (D5 -> A5)
        playTone(ctx, 587.33, 0, 0.09, base, 'triangle');
        playTone(ctx, 880, 0.045, 0.12, base * 0.85, 'sine');
        break;
      case 'combo':
        // Rising koto-like triad (D5 -> F#5 -> A5 -> D6)
        playTone(ctx, 587.33, 0, 0.08, base * 0.9, 'triangle');
        playTone(ctx, 739.99, 0.045, 0.09, base * 0.9, 'triangle');
        playTone(ctx, 1174.66, 0.09, 0.16, base, 'sine');
        break;
      case 'miss':
        // Gentle muted low wooden thud (never harsh buzzer)
        playTone(ctx, 220, 0, 0.15, base * 0.95, 'triangle', 145);
        break;
      case 'victory':
        // Warm Japanese pentatonic flourish (C5 -> D5 -> E5 -> G5 -> C6)
        playTone(ctx, 523.25, 0, 0.11, base * 0.85, 'triangle');
        playTone(ctx, 587.33, 0.08, 0.11, base * 0.85, 'triangle');
        playTone(ctx, 659.25, 0.16, 0.11, base * 0.9, 'triangle');
        playTone(ctx, 783.99, 0.24, 0.14, base * 0.95, 'sine');
        playTone(ctx, 1046.5, 0.34, 0.28, base, 'sine');
        break;
    }
  } catch {
    // Gracefully ignore audio errors in restricted contexts
  }
}
