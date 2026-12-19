import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Database,
  Download,
  HardDrive,
  Info,
  RotateCcw,
  ShieldAlert,
  Trash2,
  Upload,
  Volume2,
} from 'lucide-react';
import type { CEFRLevel, LearningLanguageMode, UILanguage } from '../types/content';
import type { FuriganaMode, LearningProfile, ThemeMode } from '../types/learner';
import { useKotoba } from '../context/KotobaContext';
import { contentService } from '../services/contentLoader';
import { audioService, type JapaneseVoiceOption } from '../services/audioService';
import { clearAllRecordings, exportCompleteBackup } from '../storage/db';
import { validateBackupJson, type BackupValidationResult } from '../engine/backup';
import { buildCompleteMigrationExport } from '../convergence/migrationExport';
import { DE_CHROME_LABELS } from '../convergence/localizationAdapter';
import { PWAInstallButton } from '../components/PWAInstallButton';

export const SettingsView: React.FC = () => {
  const {
    t,
    preferences,
    manifest,
    audioStatus,
    updatePreferences,
    restoreFromBackup,
    resetAllLocalData,
    removePersonalCorrection,
  } = useKotoba();

  const isKo = preferences.uiLanguage === 'ko';
  const isDe = preferences.uiLanguage === 'de';
  const [explicitPacks, setExplicitPacks] = useState<Set<string>>(new Set());
  const [cachedPacks, setCachedPacks] = useState<Set<string>>(new Set());
  const [installingPacks, setInstallingPacks] = useState(false);
  const [packProgress, setPackProgress] = useState<string | null>(null);
  const [jaVoices, setJaVoices] = useState<JapaneseVoiceOption[]>(() => audioService.getJapaneseVoices());

  // Backup restore state
  const [restoreCheck, setRestoreCheck] = useState<BackupValidationResult | null>(null);
  const [restoreStatus, setRestoreStatus] = useState<string | null>(null);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [recordingCleared, setRecordingCleared] = useState(false);
  const [includeMigrationRecordings, setIncludeMigrationRecordings] = useState(false);
  const [migrationExportNotice, setMigrationExportNotice] = useState<string | null>(null);

  useEffect(() => {
    setJaVoices(audioService.getJapaneseVoices());
  }, [audioStatus]);

  useEffect(() => {
    contentService
      .getPackOfflineStatus()
      .then(({ explicitIds, cachedIds }) => {
        setExplicitPacks(explicitIds);
        setCachedPacks(cachedIds);
      })
      .catch(() => {});
  }, [manifest]);

  const handleInstallAllPacks = async () => {
    setInstallingPacks(true);
    try {
      const { installed, checksumMismatchCount } = await contentService.installAllOfflinePacks(
        (done, total, name) => {
          setPackProgress(`${done}/${total} · ${name}`);
        }
      );
      const { explicitIds, cachedIds } = await contentService.getPackOfflineStatus();
      setExplicitPacks(explicitIds);
      setCachedPacks(cachedIds);
      setPackProgress(
        checksumMismatchCount > 0
          ? isKo
            ? `${installed}개 오프라인 팩 설치 완료 (체크섬 불일치 ${checksumMismatchCount}건 건너뜀).`
            : `Installed ${installed} offline packs (${checksumMismatchCount} checksum mismatch skipped).`
          : isKo
            ? `${installed}개 오프라인 콘텐츠 팩 SHA-256 검증 및 캐시 완료.`
            : `Verified SHA-256 and installed ${installed} content packs for offline use.`
      );
    } finally {
      setInstallingPacks(false);
    }
  };

  const handleExportBackup = async () => {
    const host=window.japaneseHost;
    if(host)await host.flush();
    const payload = host?await host.K.exportCompleteBackup(manifest?.contentVersion || '2026.12.4'):await exportCompleteBackup(manifest?.contentVersion || '2026.12.4');
    const json = JSON.stringify(payload, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kotoba-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportMigrationBundle = async () => {
    const bundle = window.japaneseHost?await window.japaneseHost.exportWords(includeMigrationRecordings):await buildCompleteMigrationExport({
      contentVersion: manifest?.contentVersion || '2026.12.4',
      includeRecordingBlobs: includeMigrationRecordings,
    });
    const json = JSON.stringify(bundle, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kotoba-preconvergence-migration-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setMigrationExportNotice(
      isKo
        ? `통합 마이그레이션 패키지 내보내기 완료 (목표 ${bundle.manifest.recordCounts.memoryTargets} · 복습 ${bundle.manifest.recordCounts.reviewEvents} · 녹음 ${bundle.manifest.recordCounts.recordings}).`
        : `Exported complete migration bundle (${bundle.manifest.recordCounts.memoryTargets} targets · ${bundle.manifest.recordCounts.reviewEvents} reviews · ${bundle.manifest.recordCounts.recordings} recordings inventoried).`
    );
  };

  const handleSelectBackupFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setRestoreCheck(validateBackupJson(reader.result));
        setRestoreStatus(null);
      }
    };
    reader.readAsText(file);
  };

  const handleConfirmRestore = async () => {
    if (!restoreCheck?.valid || !restoreCheck.payload) return;
    if(window.japaneseHost){
      try{
        const result=await window.japaneseHost.ingest(JSON.stringify(restoreCheck.payload));
        setRestoreCheck(null);setRestoreStatus(result);
        if(result==='Import complete')location.reload();
      }catch(error){setRestoreStatus(String(error))}
      return;
    }
    await restoreFromBackup(restoreCheck.payload);
    setRestoreCheck(null);
    setRestoreStatus(
      isKo
        ? '백업 복원이 안전하게 완료되었습니다.'
        : 'Validated backup restored cleanly into local IndexedDB.'
    );
  };

  const koLevels: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1'];

  return (
    <div className="space-y-8 max-w-4xl">

      {/* 1. Language & Appearance */}
      <section className="rounded-xl border border-[#E5E1D9] bg-white p-6 space-y-5 dark:border-[#2C313E] dark:bg-[#1A1D24]">
        <h2 className="font-display text-lg font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
          {t.settings.languageSection} · {t.settings.appearanceSection}
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
            {isDe && (
              <p
                role="note"
                data-testid="de-gloss-fallback-notice"
                className="mt-2 rounded-lg border border-[#E5E1D9] bg-[#F9F8F6] px-2.5 py-1.5 text-[11px] leading-relaxed text-[#5C5952] dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#A4A9B4]"
              >
                {DE_CHROME_LABELS.fallbackNoticeDe}
              </p>
            )}

          <div>
            <label className="block text-xs font-medium text-[#5C5952] dark:text-[#A4A9B4]">
              {t.onboarding.chooseMeaningLang}
            </label>
            <select
              value={preferences.learningLanguage}
              onChange={(e) => updatePreferences({ learningLanguage: e.target.value as LearningLanguageMode })}
              className="mt-2 w-full rounded-lg border border-[#E5E1D9] bg-[#F9F8F6] px-3 py-2 text-sm text-[#1C1B19] dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#F2F0EC]"
            >
              <option value="both">English + 한국어</option>
              <option value="en">English</option>
              <option value="ko">한국어</option>
              <option value="ja">日本語 Immersion</option>
            </select>
          </div>


          <div>
            <label className="flex items-center justify-between text-xs font-medium text-[#5C5952] dark:text-[#A4A9B4]">
              <span>{isKo ? '일본어 글자 크기' : 'Japanese Text Scale'}</span>
              <span className="font-mono-nums">{Math.round((preferences.jpTextScale || 1) * 100)}%</span>
            </label>
            <input
              type="range"
              min={0.9}
              max={1.35}
              step={0.05}
              value={preferences.jpTextScale}
              onChange={(e) => updatePreferences({ jpTextScale: Number(e.target.value) })}
              className="mt-3 w-full accent-[#C83E2B]"
            />
          </div>

          <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#E5E1D9] bg-[#F9F8F6] px-4 py-3 dark:border-[#2C313E] dark:bg-[#222630]">
            <div>
              <p className="text-xs font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                {isKo ? '내장 로마자→가나 자동 입력 (Auto-IME)' : 'Built-in Romaji-to-Kana Auto-IME'}
              </p>
              <p className="mt-0.5 text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
                {isKo
                  ? '일본어 입력기가 없어도 영문 로마자로 입력하면 히라가나·가타카나로 자동 변환됩니다. OS 일본어 입력기와 충돌하지 않습니다.'
                  : 'Automatically converts Latin romaji to hiragana/katakana on Japanese typing prompts while safely pausing during native OS IME composition.'}
              </p>
            </div>
            <button
              type="button"
              data-testid="settings-auto-ime-toggle"
              onClick={() => updatePreferences({ autoImeEnabled: preferences.autoImeEnabled === false })}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap ${
                preferences.autoImeEnabled !== false
                  ? 'bg-[#2E7D5B] text-white'
                  : 'border border-[#E5E1D9] bg-white text-[#5C5952] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#A4A9B4]'
              }`}
            >
              {preferences.autoImeEnabled !== false ? (isKo ? '켜짐' : 'Enabled') : (isKo ? '꺼짐' : 'Disabled')}
            </button>
          </div>
        </div>
      </section>

      {/* 2. Study Profile & Genuine FSRS Scheduler */}
      <section className="rounded-xl border border-[#E5E1D9] bg-white p-6 space-y-5 dark:border-[#2C313E] dark:bg-[#1A1D24]">
        <h2 className="font-display text-lg font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
          {t.settings.studySection}
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-medium text-[#5C5952] dark:text-[#A4A9B4]">
              {t.onboarding.chooseProfile}
            </label>
            <select
              value={preferences.learningProfile}
              onChange={(e) => updatePreferences({ learningProfile: e.target.value as LearningProfile })}
              className="mt-2 w-full rounded-lg border border-[#E5E1D9] bg-[#F9F8F6] px-3 py-2 text-sm text-[#1C1B19] dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#F2F0EC]"
            >
              {(
                [
                  'balanced',
                  'conversation',
                  'reading',
                  'production',
                  'hanja-focus',
                  'kanji-intensive',
                  'jlpt',
                  'custom',
                ] as LearningProfile[]
              ).map((p) => (
                <option key={p} value={p}>
                  {t.profiles[p].name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#5C5952] dark:text-[#A4A9B4]">
              {t.onboarding.chooseLevel}
            </label>
            <select
              value={preferences.selectedLevel}
              onChange={(e) => updatePreferences({ selectedLevel: e.target.value as CEFRLevel })}
              className="mt-2 w-full rounded-lg border border-[#E5E1D9] bg-[#F9F8F6] px-3 py-2 text-sm text-[#1C1B19] dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#F2F0EC]"
            >
              {(['A1', 'A2', 'B1', 'B2', 'C1'] as CEFRLevel[]).map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className="flex items-center justify-between text-xs font-medium text-[#1C1B19] dark:text-[#F2F0EC]">
              <span>{t.settings.desiredRetention}</span>
              <span className="font-mono-nums text-sm font-semibold text-[#C83E2B] dark:text-[#E86F5B]">
                {Math.round(preferences.desiredRetention * 100)}%
              </span>
            </label>
            <input
              type="range"
              min={0.75}
              max={0.97}
              step={0.01}
              value={preferences.desiredRetention}
              onChange={(e) => updatePreferences({ desiredRetention: Number(e.target.value) })}
              className="mt-2 w-full accent-[#C83E2B]"
            />
            <p className="mt-1 text-xs text-[#5C5952] dark:text-[#A4A9B4]">{t.settings.retentionWarning}</p>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#5C5952] dark:text-[#A4A9B4]">
              {isKo ? '일일 학습 목표 시간 (분)' : 'Daily Study Goal (minutes)'}
            </label>
            <input
              type="number"
              min={5}
              max={180}
              value={preferences.dailyStudyMinutes}
              onChange={(e) => updatePreferences({ dailyStudyMinutes: Math.min(120,Math.max(5, Number(e.target.value) || 15)) })}
              className="mt-1.5 w-full rounded-lg border border-[#E5E1D9] bg-[#F9F8F6] px-3 py-2 font-mono-nums text-sm dark:border-[#2C313E] dark:bg-[#222630]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#5C5952] dark:text-[#A4A9B4]">
              {isKo ? '하루 최대 신규 어휘' : 'Max New Vocabulary / Day'}
            </label>
            <input
              type="number"
              min={1}
              max={50}
              value={preferences.maxNewVocabPerDay}
              onChange={(e) => updatePreferences({ maxNewVocabPerDay: Math.max(1, Number(e.target.value) || 10) })}
              className="mt-1.5 w-full rounded-lg border border-[#E5E1D9] bg-[#F9F8F6] px-3 py-2 font-mono-nums text-sm dark:border-[#2C313E] dark:bg-[#222630]"
            />
          </div>
        </div>
      </section>

      {/* 3. Assistance, Hanja Bridge, Handwriting, Voice Selection & Mascot */}
      <section className="rounded-xl border border-[#E5E1D9] bg-white p-6 space-y-4 dark:border-[#2C313E] dark:bg-[#1A1D24]">
        <h2 className="font-display text-lg font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
          {t.settings.assistanceSection} · {t.settings.motivationSection}
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-medium text-[#5C5952] dark:text-[#A4A9B4]">
              {t.immersion.furiganaLabel}
            </label>
            <select
              value={preferences.furiganaMode}
              onChange={(e) => updatePreferences({ furiganaMode: e.target.value as FuriganaMode })}
              className="mt-1.5 w-full rounded-lg border border-[#E5E1D9] bg-[#F9F8F6] px-3 py-2 text-sm dark:border-[#2C313E] dark:bg-[#222630]"
            >
              <option value="always">{t.immersion.furiganaAlways}</option>
              <option value="unfamiliar">{t.immersion.furiganaUnfamiliar}</option>
              <option value="on-demand">{t.immersion.furiganaDemand}</option>
              <option value="never">{t.immersion.furiganaNever}</option>
            </select>
          </div>

          <div>
            <label className="flex items-center justify-between text-xs font-medium text-[#5C5952] dark:text-[#A4A9B4]">
              <span>{isKo ? 'TTS 재생 속도' : 'Speech Rate'}</span>
              <span className="font-mono-nums">{preferences.audioSpeed.toFixed(2)}×</span>
            </label>
            <input
              type="range"
              min={0.65}
              max={1.25}
              step={0.05}
              value={preferences.audioSpeed}
              onChange={(e) => updatePreferences({ audioSpeed: Number(e.target.value) })}
              className="mt-3 w-full accent-[#27496D]"
            />
          </div>

          {/* V3 Japanese TTS Voice Selector */}
          <div className="sm:col-span-2">
            <label
              htmlFor="ja-voice-select"
              className="block text-xs font-medium text-[#5C5952] dark:text-[#A4A9B4]"
            >
              {isKo ? '일본어 기기 TTS 음성 선택' : 'Preferred Japanese Device TTS Voice'}
            </label>
            <div className="mt-1.5 flex flex-wrap gap-2">
              <select
                id="ja-voice-select"
                data-testid="settings-ja-voice-select"
                value={preferences.preferredVoiceURI || ''}
                onChange={(e) =>
                  updatePreferences({ preferredVoiceURI: e.target.value || undefined })
                }
                disabled={jaVoices.length === 0}
                className="flex-1 min-w-[200px] rounded-lg border border-[#E5E1D9] bg-[#F9F8F6] px-3 py-2 text-sm text-[#1C1B19] disabled:opacity-50 dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#F2F0EC]"
              >
                <option value="">
                  {jaVoices.length > 0
                    ? isKo
                      ? `자동 기본 일본어 음성 (${audioStatus.voiceName || 'ja-JP'})`
                      : `Auto Default Japanese Voice (${audioStatus.voiceName || 'ja-JP'})`
                    : isKo
                      ? '설치된 일본어 음성 없음'
                      : 'No Japanese voice installed'}
                </option>
                {jaVoices.map((v) => (
                  <option key={v.voiceURI} value={v.voiceURI}>
                    {v.name} ({v.lang}{v.localService ? ' · Local' : ''})
                  </option>
                ))}
              </select>
              <button
                type="button"
                disabled={!audioStatus.hasJapaneseVoice}
                onClick={() =>
                  audioService.speak('おはようございます。ことばの勉強を始めましょう。', {
                    rate: preferences.audioSpeed,
                    volume: preferences.audioVolume,
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E1D9] bg-white px-3.5 py-2 text-xs font-medium text-[#1C1B19] hover:border-[#27496D] disabled:opacity-45 dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#F2F0EC] whitespace-nowrap"
              >
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                {isKo ? '음성 테스트' : 'Test Voice'}
              </button>
            </div>
          </div>
        </div>

        <div className="divide-y divide-[#E5E1D9] dark:divide-[#2C313E]">
          {(
            [
              ['hanjaBridgeEnabled', isKo ? '한자 브리지 (한국어 한자음·동계어·가짜 동계어) 활성화' : 'Enable Hanja Bridge (Korean cognates, Hangul readings & false friends)'],
              ['handwritingEnabled', isKo ? '필수 복습에 한자 손글씨 포함 (기본값 꺼짐)' : 'Include Kanji Handwriting in required reviews (disabled by default)'],
              ['showRomaji', isKo ? '초급 보조용 로마자 표시' : 'Show beginner romaji support'],
              ['audioAutoplay', isKo ? '카드 표시 시 자동 발음 재생' : 'Auto-play Japanese pronunciation'],
              ['mascotEnabled', isKo ? '마스코트 마메(マメ) 표시' : 'Show companion mascot Mame (マメ)'],
              ['gamificationEnabled', isKo ? '가벼운 게임 점수 및 챌린지 표시' : 'Enable light gamification & game scores'],
            ] as [keyof typeof preferences, string][]
          ).map(([key, label]) => (
            <label key={key} className="flex cursor-pointer items-center justify-between gap-4 py-3 text-sm">
              <span className="text-[#1C1B19] dark:text-[#F2F0EC]">{label}</span>
              <input
                type="checkbox"
                checked={Boolean(preferences[key])}
                onChange={(e) => updatePreferences({ [key]: e.target.checked })}
                className="h-4 w-4 rounded accent-[#C83E2B]"
              />
            </label>
          ))}
        </div>

        <div
          className="rounded-lg border border-[#E5E1D9] bg-[#F9F8F6] px-3.5 py-2.5 text-xs text-[#5C5952] dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#A4A9B4]"
          data-testid="audio-engine-status"
        >
          {audioStatus.status === 'ja-voice-ready' ? (
            <p>
              {isKo
                ? `음성 엔진 상태: 기기 일본어(ja-JP) TTS 사용 가능 (${audioStatus.voiceName || 'ja-JP'}, 감지된 음성 ${audioStatus.voiceCount}종). 번들 인간 스튜디오 녹음은 포함되지 않았습니다.`
                : `Audio status: Device Web Speech Japanese (ja-JP) TTS ready (${audioStatus.voiceName || 'ja-JP'}, ${audioStatus.voiceCount} voice(s) detected). No bundled human studio recordings are included.`}
            </p>
          ) : audioStatus.status === 'voices-loading' ? (
            <p>
              {isKo
                ? '음성 엔진 상태: 브라우저에서 일본어(ja-JP) 음성을 확인하는 중입니다...'
                : 'Audio status: Checking browser for an installed Japanese (ja-JP) voice...'}
            </p>
          ) : audioStatus.status === 'no-ja-voice' ? (
            <p className="text-[#C83E2B] dark:text-[#E86F5B]">
              {isKo
                ? '음성 엔진 상태: 이 기기/브라우저에 설치된 일본어(ja-JP) TTS 음성이 없습니다. 부정확한 발음을 막기 위해 TTS 재생 및 듣기 전용 카드를 비활성화했습니다.'
                : 'Audio status: No Japanese (ja-JP) voice is installed in this browser/OS. Speech playback and listening-only cards are disabled rather than falling back to a non-Japanese voice.'}
            </p>
          ) : (
            <p className="text-[#C83E2B] dark:text-[#E86F5B]">{t.common.audioUnavailable}</p>
          )}
        </div>
      </section>

      {/* 4. Offline Content Packs & Honest V3 Coverage & Quality Inspector */}
      <section className="rounded-xl border border-[#E5E1D9] bg-white p-6 space-y-5 dark:border-[#2C313E] dark:bg-[#1A1D24]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
              <HardDrive className="h-4 w-4 text-[#27496D] dark:text-[#6B9FD4]" aria-hidden="true" />
              {t.settings.packsSection}
            </h2>
            <p className="mt-0.5 text-xs text-[#5C5952] dark:text-[#A4A9B4] font-mono-nums">
              {isKo
                ? `버전 ${manifest?.contentVersion || '—'} · 명시적 오프라인 설치 ${explicitPacks.size} / ${manifest?.packs.length || 0} (자동 캐시 ${cachedPacks.size})`
                : `Content v${manifest?.contentVersion || '—'} · ${explicitPacks.size} / ${manifest?.packs.length || 0} explicitly installed (${cachedPacks.size} in browser cache)`}
            </p>
          </div>

          <button
            type="button"
            disabled={installingPacks}
            onClick={handleInstallAllPacks}
            className="inline-flex items-center gap-2 rounded-lg bg-[#27496D] px-4 py-2 text-xs font-medium text-white hover:bg-[#1E3A57] disabled:opacity-50 dark:bg-[#6B9FD4] dark:text-[#111318]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            {installingPacks
              ? t.common.loading
              : isKo
                ? '모든 오프라인 팩 다운로드 및 검증'
                : 'Install & Verify All Offline Packs'}
          </button>
        </div>

        {packProgress && (
          <p className="text-xs font-medium text-[#2E7D5B] dark:text-[#4EA87E]">{packProgress}</p>
        )}

        {/* V3 Content Coverage, Quality & Provenance Inspector */}
        {manifest && (
          <div
            className="rounded-xl border border-[#E5E1D9] bg-[#F9F8F6] p-4 space-y-4 dark:border-[#2C313E] dark:bg-[#222630]"
            data-testid="content-coverage-inspector"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#5C5952] dark:text-[#A4A9B4]">
                <Info className="h-3.5 w-3.5" aria-hidden="true" />
                {t.settings.contentInspectorTitle}
              </h3>
              <span className="font-mono-nums text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
                v{manifest.contentVersion}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 font-mono-nums text-xs">
              <div>
                <p className="text-[#5C5952] dark:text-[#A4A9B4]">Curated A1–C1</p>
                <p className="mt-0.5 text-base font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                  {manifest.counts.curatedVocabTotal.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-[#5C5952] dark:text-[#A4A9B4]">Official Jōyō Kanji</p>
                <p className="mt-0.5 text-base font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                  {manifest.counts.joyoKanji.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-[#5C5952] dark:text-[#A4A9B4]">Reference Dict</p>
                <p className="mt-0.5 text-base font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                  {manifest.counts.referenceDictionaryTotal.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-[#5C5952] dark:text-[#A4A9B4]">KanjiVG Strokes</p>
                <p className="mt-0.5 text-base font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                  {manifest.counts.kanjiWithStrokeOrder.toLocaleString()} / {manifest.counts.joyoKanji.toLocaleString()}
                </p>
              </div>
            </div>

            <div className="text-xs text-[#5C5952] dark:text-[#A4A9B4] space-y-1.5 font-mono-nums">
              <p>
                A1: {manifest.counts.curatedByLevel.A1} · A2: {manifest.counts.curatedByLevel.A2} · B1:{' '}
                {manifest.counts.curatedByLevel.B1} · B2: {manifest.counts.curatedByLevel.B2} · C1:{' '}
                {manifest.counts.curatedByLevel.C1} · Lessons: {manifest.counts.totalLessons}
              </p>
              <p>
                Senses: {manifest.counts.totalSenses.toLocaleString()} · Examples:{' '}
                {manifest.counts.totalExamples.toLocaleString()} · Immersion:{' '}
                {manifest.counts.immersionPassages} · Comparisons: {manifest.counts.comparisonGroups}
              </p>
              <p>
                Expressions: {manifest.counts.practicalExpressions ?? 0} · Pitch Contrasts:{' '}
                {manifest.counts.curatedPitchContrasts ?? 0} · Semantic Domains:{' '}
                {manifest.counts.semanticDomains ?? 0} · Collocation Catalog:{' '}
                {manifest.counts.collocationCatalogItems ?? 0}
              </p>
            </div>

            {manifest.qualityStats && (
              <div className="border-t border-[#E5E1D9] pt-3 dark:border-[#2C313E] space-y-2.5">
                <p className="text-[11px] font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                  {isKo ? 'V4 콘텐츠 품질 및 언어 검증 지표' : 'V4 Content Quality & Provenance Audit'}
                </p>
                <div className="grid gap-2 sm:grid-cols-2 text-[11px] text-[#5C5952] dark:text-[#A4A9B4] font-mono-nums">
                  <p>
                    A1 priority anchors: {manifest.qualityStats.a1AnchorsMatched} /{' '}
                    {manifest.qualityStats.a1AnchorsTotal}
                  </p>
                  <p>
                    Gradable Korean entries: {manifest.qualityStats.koreanGradableEntries.toLocaleString()} /{' '}
                    {manifest.counts.curatedVocabTotal.toLocaleString()}
                  </p>
                  <p>
                    Genuine examples: {manifest.counts.totalExamples.toLocaleString()} (multi-context entries:{' '}
                    {(manifest.qualityStats.entriesWithMultiExamples ?? 0).toLocaleString()} · synthetic templates:{' '}
                    {manifest.qualityStats.syntheticTemplateExamples})
                  </p>
                  <p>
                    Cloze-eligible spans: {manifest.qualityStats.clozeEligibleExamples.toLocaleString()} ·
                    Collocations: {(manifest.counts.collocationCatalogItems ?? 0).toLocaleString()} (
                    {(manifest.counts.curatedCollocations ?? 0).toLocaleString()} curated +{' '}
                    {(manifest.counts.tatoebaAttestedCollocations ?? 0).toLocaleString()} Tatoeba-attested across{' '}
                    {manifest.qualityStats.entriesWithCollocations.toLocaleString()} entries)
                  </p>
                  <p>
                    Nuance groups: {manifest.counts.comparisonGroups} · Typed lexical relations:{' '}
                    {manifest.qualityStats.entriesWithTypedRelations.toLocaleString()} entries (
                    {manifest.qualityStats.totalTypedRelationLinks.toLocaleString()} links)
                  </p>
                  <p>
                    Immersion: {manifest.counts.immersionPassages} passages ({manifest.counts.immersionSeries ?? 0}{' '}
                    connected series / {(manifest.counts.immersionSeries ?? 0) * 5} episodes)
                  </p>
                  <p>
                    V4 Depth Packs: {manifest.counts.situationalScenarios ?? 0} scenarios ·{' '}
                    {manifest.counts.branchingScenarios ?? 0} deterministic dialogues ·{' '}
                    {manifest.counts.counters ?? 0} counters · {manifest.counts.mimetics ?? 0} mimetics ·{' '}
                    {manifest.counts.idioms ?? 0} idioms · {manifest.counts.affixes ?? 0} affixes ·{' '}
                    {manifest.counts.moraContrastDrills ?? 0} mora drills
                  </p>
                  {manifest.qualityStats.koreanFullSenseGradableEntries !== undefined && (
                    <p>
                      Full-sense verified Korean: {manifest.qualityStats.koreanFullSenseGradableEntries.toLocaleString()}{' '}
                      entries (all senses gradable) ·{' '}
                      {(manifest.qualityStats.koreanGradableSensesTotal ?? 0).toLocaleString()} /{' '}
                      {manifest.counts.totalSenses.toLocaleString()} total senses gradable
                    </p>
                  )}
                </div>

                {manifest.qualityStats.koreanGradableByLevel && (
                  <div className="rounded-lg border border-[#E5E1D9] bg-white p-3 dark:border-[#2C313E] dark:bg-[#1A1D24]">
                    <p className="text-[11px] font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                      {isKo ? '레벨별 한국어 채점 가능(검증 완료) 비율' : 'Verified Korean Recall-Gradable Coverage by Level'}
                    </p>
                    <div className="mt-2 grid grid-cols-5 gap-2 font-mono-nums text-[11px]">
                      {koLevels.map((lvl) => {
                        const gradable = manifest.qualityStats!.koreanGradableByLevel![lvl] ?? 0;
                        const total = manifest.counts.curatedByLevel[lvl] ?? 0;
                        const pct = total > 0 ? ((gradable / total) * 100).toFixed(1) : '0.0';
                        return (
                          <div key={lvl}>
                            <p className="font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">{lvl}</p>
                            <p className="text-[#2E7D5B] dark:text-[#4EA87E]">{pct}%</p>
                            <p className="text-[10px] text-[#5C5952] dark:text-[#A4A9B4]">
                              {gradable}/{total}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                <p className="text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
                  {isKo
                    ? '한국어 품질 등급: 직접 검증/큐레이션된 항목만 한국어 채점에 사용되며, 영어 경유 미검증 번역은 참고용으로만 표시됩니다.'
                    : 'Korean quality tiering: Only curated overrides, POS-matched Wiktionary entries, and Hanja-corroborated glosses are used for Korean grading; English-mediated translations remain strictly reference-only.'}
                </p>
              </div>
            )}

            <div className="border-t border-[#E5E1D9] pt-3 dark:border-[#2C313E]">
              <p className="text-[11px] font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                {isKo ? '오픈 라이선스 데이터 출처' : 'Open-Licensed Source Attributions'}
              </p>
              <ul className="mt-1.5 space-y-1 text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
                {manifest.attributions.map((s, idx) => (
                  <li key={idx}>
                    <span className="font-medium text-[#1C1B19] dark:text-[#F2F0EC]">{s.name}</span> ({s.version}) — {s.license}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </section>

      {/* 4B. V4 Personal Correction & Accepted-Answer Workspace (Strictly Learner-Owned) */}
      <section
        className="rounded-xl border border-[#E5E1D9] bg-white p-6 space-y-4 dark:border-[#2C313E] dark:bg-[#1A1D24]"
        data-testid="personal-correction-workspace"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
              {isKo ? '개인 정답 별칭 · 오류 제보 작업실' : 'Personal Correction & Alias Workspace'}
            </h2>
            <p className="mt-0.5 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
              {isKo
                ? '정규 사전 데이터와 완전히 분리된 학습자 전용 계층입니다. 백업 JSON에 함께 저장·복원됩니다.'
                : 'Strictly learner-owned layer separate from canonical dictionary files. Exported and restored inside your backup JSON.'}
            </p>
          </div>
          <button
            type="button"
            disabled={(preferences.personalCorrections ?? []).length === 0}
            onClick={() => {
              const json = JSON.stringify(
                {
                  appId: 'kotoba',
                  contentVersion: manifest?.contentVersion || '2026.12.4',
                  exportedAt: new Date().toISOString(),
                  personalCorrections: preferences.personalCorrections ?? [],
                },
                null,
                2
              );
              const blob = new Blob([json], { type: 'application/json' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = `kotoba-personal-corrections-${new Date().toISOString().slice(0, 10)}.json`;
              a.click();
              URL.revokeObjectURL(url);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E1D9] px-3 py-1.5 text-xs font-medium text-[#1C1B19] hover:bg-[#F2EFEA] disabled:opacity-40 dark:border-[#2C313E] dark:text-[#F2F0EC]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            {isKo ? '교정 기록 JSON 내보내기' : 'Export Corrections JSON'}
          </button>
        </div>

        {(preferences.personalCorrections ?? []).length === 0 ? (
          <p className="rounded-lg bg-[#F9F8F6] px-4 py-3 text-xs text-[#5C5952] dark:bg-[#222630] dark:text-[#A4A9B4]">
            {isKo
              ? '아직 저장된 개인 정답 별칭이나 오류 메모가 없습니다. 어휘 상세 창에서 추가할 수 있습니다.'
              : 'No personal aliases or editorial flags recorded yet. Add them from any Word Detail modal.'}
          </p>
        ) : (
          <div className="space-y-2">
            {(preferences.personalCorrections ?? []).map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#E5E1D9] bg-[#F9F8F6] px-3.5 py-2.5 text-xs dark:border-[#2C313E] dark:bg-[#222630]"
              >
                <div>
                  <span lang="ja" className="font-jp font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                    {item.primaryForm}
                  </span>{' '}
                  <span className="text-[#5C5952] dark:text-[#A4A9B4]">
                    · {item.kind === 'accepted-answer'
                      ? isKo ? '개인 정답 별칭' : 'Personal alias'
                      : isKo ? '오류 제보 메모' : 'Editorial flag'}:
                  </span>{' '}
                  <span className="font-medium text-[#27496D] dark:text-[#6B9FD4]">
                    {item.kind === 'accepted-answer' ? item.acceptedAliases.join(', ') : item.note}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => removePersonalCorrection(item.id)}
                  className="text-xs text-[#C83E2B] hover:underline dark:text-[#E86F5B]"
                >
                  {isKo ? '삭제' : 'Remove'}
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 5. Backup, Validated Restore & Isolated Kotoba Data Reset */}
      <section className="rounded-xl border border-[#E5E1D9] bg-white p-6 space-y-5 dark:border-[#2C313E] dark:bg-[#1A1D24]">
        <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
          <Database className="h-4 w-4 text-[#27496D] dark:text-[#6B9FD4]" aria-hidden="true" />
          {t.settings.backupSection}
        </h2>
        <p className="text-xs leading-relaxed text-[#5C5952] dark:text-[#A4A9B4]">
          {t.settings.backupMediaNote}
        </p>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleExportBackup}
            data-testid="export-backup-btn"
            className="inline-flex items-center gap-2 rounded-lg bg-[#27496D] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#1E3A57] dark:bg-[#6B9FD4] dark:text-[#111318]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            {t.settings.exportBackup}
          </button>

          <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#E5E1D9] px-4 py-2.5 text-sm font-medium text-[#1C1B19] hover:bg-[#F2EFEA] dark:border-[#2C313E] dark:text-[#F2F0EC] dark:hover:bg-[#222630]">
            <Upload className="h-4 w-4" aria-hidden="true" />
            {t.settings.importBackup}
            <input
              type="file"
              accept="application/json,.json"
              onChange={handleSelectBackupFile}
              className="sr-only"
            />
          </label>

          <button
            type="button"
            onClick={async () => {
              if(window.japaneseHost)await window.japaneseHost.K.clearAllRecordings();
              else await clearAllRecordings();
              setRecordingCleared(true);
            }}
            className="inline-flex items-center gap-2 rounded-lg border border-[#E5E1D9] px-4 py-2.5 text-sm font-medium text-[#5C5952] hover:text-[#1C1B19] dark:border-[#2C313E] dark:text-[#A4A9B4]"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            {isKo ? '로컬 음성 녹음 비우기' : 'Clear Local Voice Clips'}
          </button>
        </div>

        {/* Unified THIEPN Pre-Convergence Complete Migration Export */}
        <div className="rounded-xl border border-[#E5E1D9] bg-[#F9F8F6] p-4 space-y-3 dark:border-[#2C313E] dark:bg-[#222630]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                {isKo
                  ? '통합 THIEPN 마이그레이션 전체 내보내기 (Contract v2.0.0)'
                  : isDe
                    ? 'Vollständiger THIEPN-Migrationsexport (Contract v2.0.0)'
                    : 'Unified THIEPN Migration Export (Contract v2.0.0)'}
              </p>
              <p className="mt-0.5 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                {isKo
                  ? '모든 15개 IndexedDB 스토어, 원본 FSRS 상태, 개인 교정·노트, 녹음 목록을 매니페스트와 함께 비파괴 내보내기합니다.'
                  : isDe
                    ? 'Verlustfreier Export aller 15 IndexedDB-Stores, FSRS-Rohzustände, persönlichen Korrekturen, Untertitel-Dokumente und Aufnahmeliste.'
                    : 'Non-destructive export of all 15 IndexedDB stores, raw FSRS states, localStorage metadata, and recording inventory for future unified migration.'}
              </p>
            </div>
            <button
              type="button"
              onClick={handleExportMigrationBundle}
              data-testid="export-migration-bundle-btn"
              className="inline-flex items-center gap-2 rounded-lg border border-[#27496D] bg-white px-3.5 py-2 text-xs font-semibold text-[#27496D] hover:bg-[#27496D] hover:text-white transition-colors whitespace-nowrap dark:border-[#6B9FD4] dark:bg-[#1A1D24] dark:text-[#6B9FD4] dark:hover:bg-[#6B9FD4] dark:hover:text-[#111318]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              {isKo ? '마이그레이션 패키지 내보내기' : isDe ? 'Migrationspaket exportieren' : 'Export Migration Bundle'}
            </button>
          </div>
          <label className="inline-flex items-center gap-2 text-xs text-[#5C5952] dark:text-[#A4A9B4] cursor-pointer">
            <input
              type="checkbox"
              checked={includeMigrationRecordings}
              onChange={(e) => setIncludeMigrationRecordings(e.target.checked)}
              className="rounded border-[#E5E1D9]"
            />
            <span>
              {isKo
                ? '로컬 음성 녹음 오디오 데이터(base64)까지 패키지에 포함'
                : isDe
                  ? 'Lokale Sprachaufnahmen (Base64-Blobs) in die Migrationsdatei einbetten'
                  : 'Embed local voice recording audio blobs (base64) inside migration file'}
            </span>
          </label>
          {migrationExportNotice && (
            <p className="text-xs font-medium text-[#2E7D5B] dark:text-[#4FB286]" data-testid="migration-export-notice">
              {migrationExportNotice}
            </p>
          )}
        </div>

        {recordingCleared && (
          <p className="text-xs text-[#2E7D5B] dark:text-[#4EA87E]">
            {isKo ? '로컬 음성 녹음이 모두 삭제되었습니다.' : 'All local voice recordings cleared.'}
          </p>
        )}

        {restoreCheck && (
          <div className="rounded-xl border border-[#E5E1D9] bg-[#F9F8F6] p-4 text-xs dark:border-[#2C313E] dark:bg-[#222630]">
            {!restoreCheck.valid ? (
              <p className="font-medium text-[#C83E2B]">{restoreCheck.error}</p>
            ) : (
              <div className="space-y-2">
                <p className="font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                  {isKo ? '검증된 백업 미리보기' : 'Validated Backup Preview'}
                </p>
                <p className="font-mono-nums text-[#5C5952] dark:text-[#A4A9B4]">
                  Targets: {restoreCheck.summary?.memoryTargets} · Reviews: {restoreCheck.summary?.reviewEvents} · Decks:{' '}
                  {restoreCheck.summary?.personalDecks} · Saved Texts: {restoreCheck.summary?.savedTexts}
                </p>
                {restoreCheck.warnings && restoreCheck.warnings.length > 0 && (
                  <div className="rounded-lg border border-amber-300/60 bg-amber-50/70 p-2.5 text-[11px] text-amber-900 dark:border-amber-500/40 dark:bg-amber-950/30 dark:text-amber-200 space-y-1">
                    {restoreCheck.warnings.map((w, i) => (
                      <p key={i}>{w}</p>
                    ))}
                  </div>
                )}
                <div className="flex gap-2 pt-1">
                  <button
                    type="button"
                    onClick={handleConfirmRestore}
                    className="rounded-lg bg-[#2E7D5B] px-3.5 py-1.5 font-medium text-white hover:bg-[#246348]"
                  >
                    {t.common.confirm}
                  </button>
                  <button
                    type="button"
                    onClick={() => setRestoreCheck(null)}
                    className="rounded-lg border border-[#E5E1D9] px-3.5 py-1.5 dark:border-[#2C313E]"
                  >
                    {t.common.cancel}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {restoreStatus && (
          <p className="flex items-center gap-1.5 text-xs font-medium text-[#2E7D5B] dark:text-[#4EA87E]">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            {restoreStatus}
          </p>
        )}

        {/* Isolated Reset */}
        <div className="border-t border-[#E5E1D9] pt-5 dark:border-[#2C313E]">
          {!showResetConfirm ? (
            <button
              type="button"
              onClick={() => setShowResetConfirm(true)}
              className="inline-flex items-center gap-2 rounded-lg border border-[#C83E2B]/40 px-4 py-2 text-xs font-medium text-[#C83E2B] hover:bg-[#C83E2B]/10 dark:text-[#E86F5B]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              {t.settings.resetAllData}
            </button>
          ) : (
            <div className="rounded-xl border border-[#C83E2B] bg-[#C83E2B]/5 p-4 space-y-3">
              <p className="flex items-center gap-2 text-sm font-semibold text-[#C83E2B] dark:text-[#E86F5B]">
                <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                {t.settings.resetConfirmTitle}
              </p>
              <p className="text-xs leading-relaxed text-[#5C5952] dark:text-[#A4A9B4]">
                {t.settings.resetConfirmDesc}
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={async () => {
                    await resetAllLocalData();
                    setShowResetConfirm(false);
                  }}
                  className="rounded-lg bg-[#C83E2B] px-4 py-2 text-xs font-medium text-white hover:bg-[#AE3120]"
                >
                  {t.common.confirm}
                </button>
                <button
                  type="button"
                  onClick={() => setShowResetConfirm(false)}
                  className="rounded-lg border border-[#E5E1D9] px-4 py-2 text-xs font-medium dark:border-[#2C313E]"
                >
                  {t.common.cancel}
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
