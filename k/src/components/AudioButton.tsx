import React, { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { getActiveAudioPort } from '../services/audioService';
import { useKotoba } from '../context/KotobaContext';

interface AudioButtonProps {
  text: string;
  reading?: string;
  size?: 'sm' | 'md';
  compact?: boolean;
  label?: string;
  onPlay?: () => void;
}

export const AudioButton: React.FC<AudioButtonProps> = ({
  text,
  reading,
  size = 'md',
  compact = false,
  label,
  onPlay,
}) => {
  const { preferences, audioAvailable, audioStatus, t } = useKotoba();
  const [speaking, setSpeaking] = useState(false);
  const isSm = compact || size === 'sm';
  const isKo = preferences.uiLanguage === 'ko';

  const handlePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!audioAvailable) return;
    onPlay?.();
    setSpeaking(true);
    const ok = getActiveAudioPort().speak(text, {
      reading,
      rate: preferences.audioSpeed,
      volume: preferences.audioVolume,
      onEnd: () => setSpeaking(false),
      onError: () => setSpeaking(false),
    });
    if (!ok) setSpeaking(false);
  };

  if (!audioAvailable) {
    const unavailableText =
      audioStatus.status === 'no-ja-voice'
        ? isKo
          ? '일본어 음성 미설치'
          : 'No ja-JP voice'
        : audioStatus.status === 'voices-loading'
          ? isKo
            ? '음성 확인 중…'
            : 'Checking voice…'
          : t.common.audioUnavailable;
    const tooltip =
      audioStatus.status === 'no-ja-voice'
        ? isKo
          ? '기기에 일본어(ja-JP) TTS 음성이 설치되어 있지 않아 잘못된 영문 발음을 재생하지 않습니다.'
          : 'No Japanese (ja-JP) device TTS voice is installed; playback disabled to prevent broken non-Japanese pronunciation.'
        : t.common.audioUnavailable;

    return (
      <span
        className="inline-flex items-center gap-1.5 text-xs text-[#5C5952] dark:text-[#A4A9B4]"
        title={tooltip}
        aria-label={unavailableText}
      >
        <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
        {!compact && <span>{unavailableText}</span>}
      </span>
    );
  }

  return (
    <button
      type="button"
      onClick={handlePlay}
      aria-label={`${t.common.playAudio}: ${reading || text}`}
      className={`inline-flex items-center gap-1.5 rounded-lg border border-[#E5E1D9] bg-white text-[#1C1B19] transition-colors hover:border-[#C83E2B] hover:text-[#C83E2B] dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#F2F0EC] dark:hover:border-[#E45A45] whitespace-nowrap shrink-0 ${
        isSm ? 'px-2.5 py-1.5 text-xs' : 'px-3 py-2 text-sm'
      } ${speaking ? 'border-[#C83E2B] text-[#C83E2B] dark:border-[#E45A45] dark:text-[#E45A45]' : ''}`}
    >
      <Volume2 className={isSm ? 'h-3.5 w-3.5' : 'h-4 w-4'} aria-hidden="true" />
      {label && <span>{label}</span>}
    </button>
  );
};
