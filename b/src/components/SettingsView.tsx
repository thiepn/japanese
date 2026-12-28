import React, { useEffect, useRef, useState } from 'react';
import { CURRICULUM_MANIFEST } from '../data/curriculumManifest';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  Moon,
  Sun,
  Trash2,
  Upload,
  Volume2,
} from 'lucide-react';
import {
  ALL_LEVELS,
  AcademyFocusState,
  AssistancePresetId,
  ComparisonLanguage,
  FuriganaMode,
  LearnerSettings,
  LevelId,
  PersistedAppState,
  UiLanguage,
} from '../types/curriculum';
import { COURSE_CATALOG } from '../data/units';
import { localizeCourse } from '../data/curriculumKoreanOverlay';
import {
  getIntlLocale,
  getLanguageBridgeName,
  getNativeLanguageName,
  isLanguageBridgeEnabled,
  t3,
} from '../utils/i18n';
import {
  AudioStatus,
  getAudioStatus,
  playJapaneseChime,
  speakJapaneseSentence,
} from '../utils/audio';
import {
  BackupValidationResult,
  loadRollbackSnapshot,
  validateAndParseBackupJson,
} from '../utils/storage';
import { getLocalDateString } from '../utils/srs';
import { serializeCompleteMigrationExport } from '../convergence/migrationExport';
import { SEASONAL_THEMES } from './JapaneseMotifs';
import { PWAInstallButton } from './PWAInstallPrompt';

interface SettingsViewProps {
  appState: PersistedAppState;
  onUpdateSettings: (partial: Partial<LearnerSettings>) => void;
  onImportState: (newState: PersistedAppState) => void;
  onResetAllProgress: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  appState,
  onUpdateSettings,
  onImportState,
  onResetAllProgress,
}) => {
  const lang: UiLanguage = appState.settings.uiLanguage || 'en';
  const intlLocale = getIntlLocale(lang);
  const bridgeName = getLanguageBridgeName(lang);
  const bridgeEnabled = isLanguageBridgeEnabled(appState.settings);
  const translationHidden = appState.settings.translationLanguage === 'hidden';
  const comparisonLang: ComparisonLanguage =
    appState.settings.comparisonLanguage && appState.settings.comparisonLanguage !== lang
      ? appState.settings.comparisonLanguage
      : 'none';

  const [importText, setImportText] = useState<string>('');
  const [importPreview, setImportPreview] = useState<BackupValidationResult | null>(null);
  const [importFeedback, setImportFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);
  const [showResetConfirm, setShowResetConfirm] = useState<boolean>(false);
  const [audioTestStatus, setAudioTestStatus] = useState<string | null>(null);
  const [audioInfo, setAudioInfo] = useState<AudioStatus>(() =>
    getAudioStatus(appState.settings.preferredVoiceURI)
  );
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setAudioInfo(getAudioStatus(appState.settings.preferredVoiceURI));
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const handleVoices = () => {
        setAudioInfo(getAudioStatus(appState.settings.preferredVoiceURI));
      };
      window.speechSynthesis.addEventListener?.('voiceschanged', handleVoices);
      return () => window.speechSynthesis.removeEventListener?.('voiceschanged', handleVoices);
    }
  }, [appState.settings.preferredVoiceURI]);

  const handleSelectUiLanguage = (nextUi: UiLanguage) => {
    const nextTranslation = translationHidden ? 'hidden' : nextUi;
    const nextComparison: ComparisonLanguage =
      comparisonLang === nextUi ? 'none' : comparisonLang;
    onUpdateSettings({
      uiLanguage: nextUi,
      translationLanguage: nextTranslation,
      comparisonLanguage: nextComparison,
    });
  };

  const handleApplyAssistancePreset = (preset: AssistancePresetId) => {
    // Presets change ONLY intended assistance settings — never language or SRS schedules.
    if (preset === 'beginner_assisted') {
      onUpdateSettings({
        furiganaMode: 'always_on',
        autoExpandBreakdown: true,
        autoPlayAudio: true,
        audioSpeed: 0.9,
      });
    } else if (preset === 'balanced') {
      onUpdateSettings({
        furiganaMode: 'reveal_on_demand',
        autoExpandBreakdown: true,
        autoPlayAudio: false,
        audioSpeed: 1.0,
      });
    } else if (preset === 'immersion') {
      onUpdateSettings({
        furiganaMode: 'always_off',
        autoExpandBreakdown: false,
        autoPlayAudio: false,
        audioSpeed: 1.0,
      });
    } else if (preset === 'listening_focus') {
      onUpdateSettings({
        furiganaMode: 'reveal_on_demand',
        autoExpandBreakdown: false,
        autoPlayAudio: true,
        audioSpeed: 1.0,
      });
    }
  };

  const handleExportBackup = () => {
    const jsonString = JSON.stringify(appState, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `bunsho-progress-backup-${getLocalDateString()}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleExportMigrationBundle = async () => {
    const jsonString = window.japaneseHost?JSON.stringify(await window.japaneseHost.exportSentences(),null,2):serializeCompleteMigrationExport(appState);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `bunsho-migration-bundle-${getLocalDateString()}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      setImportText(content);
      previewImportJson(content);
    };
    reader.readAsText(file);
  };

  const previewImportJson = (rawJson: string) => {
    setImportFeedback(null);
    setImportPreview(null);
    if (!rawJson.trim()) {
      setImportFeedback({
        type: 'error',
        message: t3(
          lang,
          'Please provide or select a non-empty JSON backup.',
          '비어 있지 않은 JSON 백업 내용을 입력하거나 파일을 선택해 주세요.',
          'Bitte füge ein nicht-leeres JSON-Backup ein oder wähle eine Datei aus.'
        ),
      });
      return;
    }

    const result = validateAndParseBackupJson(rawJson, lang);
    if (!result.valid || !result.state) {
      setImportFeedback({
        type: 'error',
        message:
          result.error ||
          t3(lang, 'Invalid backup file.', '유효하지 않은 백업 파일입니다.', 'Ungültige Backup-Datei.'),
      });
      return;
    }

    setImportPreview(result);
  };

  const handleConfirmRestore = async () => {
    if (!importPreview?.valid || !importPreview.state) return;
    if(window.japaneseHost){
      try{
        const message=await window.japaneseHost.ingest(importText);
        setImportFeedback({type:'success',message});setImportPreview(null);
        if(message==='Import complete')location.reload();
      }catch(error){setImportFeedback({type:'error',message:String(error)})}
      return;
    }
    onImportState(importPreview.state);
    setImportFeedback({
      type: 'success',
      message: t3(
        lang,
        `Restored v${importPreview.sourceVersion} backup (${importPreview.importedRecordCount} sentence records, ${importPreview.importedGrammarCount || 0} grammar FSRS records, ${importPreview.importedFavoriteCount} favorites). A rollback snapshot of your previous state was saved locally.`,
        `v${importPreview.sourceVersion} 백업을 복원했습니다 (문장 기록 ${importPreview.importedRecordCount}개, 문법 FSRS 기록 ${importPreview.importedGrammarCount || 0}개, 즐겨찾기 ${importPreview.importedFavoriteCount}개). 이전 상태의 되돌리기 스냅샷이 브라우저에 저장되었습니다.`,
        `v${importPreview.sourceVersion}-Backup wiederhergestellt (${importPreview.importedRecordCount} Satzeinträge, ${importPreview.importedGrammarCount || 0} Grammatik-FSRS-Einträge, ${importPreview.importedFavoriteCount} Favoriten). Ein Rücksetzpunkt deines vorherigen Stands wurde lokal gespeichert.`
      ),
    });
    setImportPreview(null);
  };

  const handleRollbackLastRestore = () => {
    const prevSnap = window.japaneseHost?window.japaneseHost.B.loadRollback():loadRollbackSnapshot();
    if (!prevSnap) {
      setImportFeedback({
        type: 'error',
        message: t3(
          lang,
          'No previous rollback snapshot is available in this browser.',
          '이 브라우저에 저장된 이전 되돌리기 스냅샷이 없습니다.',
          'In diesem Browser ist kein vorheriger Rücksetzpunkt vorhanden.'
        ),
      });
      return;
    }
    onImportState(prevSnap);
    setImportFeedback({
      type: 'success',
      message: t3(
        lang,
        'Rolled back to the exact state saved prior to your last backup import.',
        '마지막 백업 가져오기 직전의 상태로 정확히 되돌렸습니다.',
        'Exakt auf den Zustand vor dem letzten Backup-Import zurückgesetzt.'
      ),
    });
  };

  const handleTestAudio = () => {
    setAudioTestStatus(
      t3(
        lang,
        'Playing sample Japanese sentence...',
        '예시 일본어 문장을 재생 중입니다...',
        'Japanischer Beispielsatz wird abgespielt...'
      )
    );
    speakJapaneseSentence(
      '日本語を勉強します。',
      appState.settings.audioSpeed,
      () =>
        setAudioTestStatus(
          t3(
            lang,
            'Playing: 日本語を勉強します。',
            '재생 중: 日本語を勉強します。',
            'Wiedergabe: 日本語を勉強します。'
          )
        ),
      () =>
        setAudioTestStatus(
          t3(lang, 'Playback finished.', '재생이 완료되었습니다.', 'Wiedergabe beendet.')
        ),
      (err) => setAudioTestStatus(err),
      appState.settings.preferredVoiceURI
    );
  };

  const otherComparisonOptions: UiLanguage[] = (['en', 'ko', 'de'] as UiLanguage[]).filter(
    (code) => code !== lang
  );

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 md:py-12 pb-24 md:pb-16">

      <div className="mt-6 space-y-6">
        {/* 0. Language Localization, Comparison Mode & Assistance Presets */}
        <section className="bg-white dark:bg-[#151A26] border border-stone-200 dark:border-slate-800 rounded-2xl p-6 space-y-5">
          <div>
            <h2 className="font-display text-lg font-bold text-stone-900 dark:text-white">
              {t3(
                lang,
                'Instructional Language & Assistance Presets (言語・補助設定)',
                '학습 언어 및 학습 보조 프리셋 (言語・補助設定)',
                'Lernsprache & Lernhilfe-Voreinstellungen (言語・補助設定)'
              )}
            </h2>
            <p className="mt-1 text-xs text-stone-600 dark:text-slate-400">
              {t3(
                lang,
                'Switch between English, Korean, and German without resetting progress. Each language provides a standalone instructional experience alongside Japanese.',
                '학습 기록을 초기화하지 않고 영어·한국어·독일어 학습 모드를 자유롭게 전환하세요. 각 언어는 일본어와 함께 독립적인 학습 환경을 제공합니다.',
                'Wechsle jederzeit zwischen Englisch, Koreanisch und Deutsch, ohne deinen Lernfortschritt zurückzusetzen. Jede Sprache bildet eine eigenständige Lernumgebung für Japanisch.'
              )}
            </p>
          </div>

          {/* Optional Comparison Translation (Strict Single-Language Default = Off) */}
          <div className="pt-4 border-t border-stone-100 dark:border-slate-800 space-y-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <div className="text-xs font-semibold text-stone-700 dark:text-slate-300">
                  {t3(
                    lang,
                    'Optional Secondary Comparison Translation',
                    '선택적 보조 비교 번역 (기본 꺼짐)',
                    'Optionale Vergleichsübersetzung (standardmäßig aus)'
                  )}
                </div>
                <p className="text-[11px] text-stone-500 dark:text-slate-400">
                  {t3(
                    lang,
                    'Bunshō keeps your instructional language strictly isolated. Enable a second language here only if you want side-by-side reference translations on cards and sentences.',
                    '기본적으로 선택한 학습 언어만 독립적으로 표시됩니다. 카드와 문장에서 다른 언어 번역을 함께 비교하고 싶을 때만 켜세요.',
                    'Bunshō hält deine Lernsprache strikt isoliert. Aktiviere hier nur dann eine zweite Sprache, wenn du ausdrücklich eine zusätzliche Vergleichsübersetzung wünschst.'
                  )}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  data-testid="settings-compare-none"
                  onClick={() => onUpdateSettings({ comparisonLanguage: 'none' })}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                    comparisonLang === 'none'
                      ? 'border-[#C83E2B] bg-rose-50 dark:bg-rose-950/40 text-[#C83E2B] dark:text-rose-300'
                      : 'border-stone-200 dark:border-slate-700 bg-stone-50 dark:bg-slate-900 text-stone-700 dark:text-slate-200'
                  }`}
                >
                  {t3(lang, 'Off (Strict)', '끄기 (단일 언어)', 'Aus (Strikt)')}
                </button>
                {otherComparisonOptions.map((code) => (
                  <button
                    key={code}
                    type="button"
                    data-testid={`settings-compare-${code}`}
                    onClick={() => onUpdateSettings({ comparisonLanguage: code })}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                      comparisonLang === code
                        ? 'border-[#C83E2B] bg-rose-50 dark:bg-rose-950/40 text-[#C83E2B] dark:text-rose-300'
                        : 'border-stone-200 dark:border-slate-700 bg-stone-50 dark:bg-slate-900 text-stone-700 dark:text-slate-200'
                    }`}
                  >
                    + <span lang={code}>{getNativeLanguageName(code)}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-stone-100 dark:border-slate-800 space-y-2">
            <div className="text-xs font-semibold text-stone-700 dark:text-slate-300">
              {t3(lang, 'Quick Assistance Presets', '빠른 학습 보조 프리셋', 'Schnelle Lernhilfe-Voreinstellungen')}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {(
                [
                  {
                    id: 'beginner_assisted' as AssistancePresetId,
                    label: t3(lang, 'Beginner Assisted', '초급 보조', 'Einsteiger-Hilfe'),
                    note: t3(lang, 'Furigana ON · 0.9x audio', '후리가나 켜기 · 0.9배속', 'Furigana AN · 0,9x Audio'),
                  },
                  {
                    id: 'balanced' as AssistancePresetId,
                    label: t3(lang, 'Balanced', '균형', 'Ausgewogen'),
                    note: t3(lang, 'Reveal furigana · 1.0x', '필요시 표시 · 1.0배속', 'Auf Abruf · 1,0x'),
                  },
                  {
                    id: 'immersion' as AssistancePresetId,
                    label: t3(lang, 'Immersion', '몰입', 'Immersion'),
                    note: t3(lang, 'Furigana OFF · JP-first', '후리가나 끄기 · 원문 중심', 'Furigana AUS · Fokus JP'),
                  },
                  {
                    id: 'listening_focus' as AssistancePresetId,
                    label: t3(lang, 'Listening Focus', '듣기 집중', 'Hörfokus'),
                    note: t3(lang, 'Autoplay ON · Reveal', '자동 재생 켜기 · 필요시 표시', 'Autoplay AN · Auf Abruf'),
                  },
                ]
              ).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => handleApplyAssistancePreset(p.id)}
                  className="p-2.5 rounded-xl border border-stone-200 dark:border-slate-700 bg-stone-50 dark:bg-slate-900 hover:border-[#C83E2B] text-left cursor-pointer"
                >
                  <div className="text-xs font-bold text-stone-900 dark:text-white">{p.label}</div>
                  <div className="text-[11px] text-stone-500 dark:text-slate-400">{p.note}</div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 1. Furigana & Card Back Breakdown Preferences */}
        <section className="bg-white dark:bg-[#151A26] border border-stone-200 dark:border-slate-800 rounded-2xl p-6">
          <h2 className="font-display text-lg font-bold text-stone-900 dark:text-white">
            {t3(
              lang,
              'Furigana Reading Support (ふりがな)',
              '후리가나 읽기 보조 (ふりがな)',
              'Furigana-Lesehilfe (ふりがな)'
            )}
          </h2>
          <p className="mt-1 text-xs text-stone-600 dark:text-slate-400">
            {t3(
              lang,
              'Choose how phonetic readings appear above kanji on flashcards and in the library.',
              '플래시카드와 문장 라이브러리에서 한자 위에 발음 표기를 어떻게 보여줄지 선택하세요.',
              'Wähle, wie Lautlesungen über Kanji auf Lernkarten und in der Bibliothek erscheinen.'
            )}
          </p>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {(
              [
                {
                  id: 'always_on',
                  title: t3(lang, 'Always On (Default)', '항상 표시 (기본값)', 'Immer an (Standard)'),
                  desc: t3(
                    lang,
                    'Show contextual furigana above all kanji words.',
                    '모든 한자 어휘 위에 문맥에 맞는 후리가나를 표시합니다.',
                    'Kontextbezogene Furigana über allen Kanji-Wörtern anzeigen.'
                  ),
                },
                {
                  id: 'reveal_on_demand',
                  title: t3(lang, 'Reveal on Demand', '필요할 때 표시', 'Auf Abruf zeigen'),
                  desc: t3(
                    lang,
                    'Hide furigana initially and reveal with one click or F key.',
                    '처음에는 숨기고 클릭하거나 F 키를 눌러 확인합니다.',
                    'Zunächst ausblenden und per Klick oder Taste F einblenden.'
                  ),
                },
                {
                  id: 'always_off',
                  title: t3(lang, 'Always Off', '항상 숨김', 'Immer aus'),
                  desc: t3(
                    lang,
                    'Display kanji without furigana annotations.',
                    '후리가나 주석 없이 한자 원문 그대로 표시합니다.',
                    'Kanji ohne Furigana-Lesungen anzeigen.'
                  ),
                },
              ] as Array<{ id: FuriganaMode; title: string; desc: string }>
            ).map((option) => {
              const isSelected = appState.settings.furiganaMode === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => onUpdateSettings({ furiganaMode: option.id })}
                  className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-rose-600 bg-rose-50 dark:bg-rose-950 text-stone-900 dark:text-white'
                      : 'border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-900 hover:border-stone-400 dark:hover:border-stone-600'
                  }`}
                >
                  <div className="text-xs font-bold text-stone-900 dark:text-white">
                    {option.title}
                  </div>
                  <div className="mt-1 text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                    {option.desc}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-5 pt-4 border-t border-stone-100 dark:border-slate-800 space-y-3">
            <label className="flex items-start gap-2.5 text-sm font-medium text-stone-800 dark:text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={appState.settings.autoExpandBreakdown}
                onChange={(e) =>
                  onUpdateSettings({ autoExpandBreakdown: e.target.checked })
                }
                className="mt-0.5 rounded border-stone-300 text-rose-600 focus:ring-rose-500"
              />
              <span>
                {t3(
                  lang,
                  'Automatically expand Sentence Laboratory & Grammar Notes when revealing card back',
                  '카드 뒷면을 열 때 문장 분석실 및 문법 노트를 자동으로 펼치기',
                  'Satzlabor & Grammatikhinweise beim Aufdecken der Kartenrückseite automatisch öffnen'
                )}
              </span>
            </label>

            <label className="flex items-start gap-2.5 text-sm font-medium text-stone-800 dark:text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                data-testid="toggle-swipe-grading"
                checked={Boolean(appState.settings.swipeGradingEnabled)}
                onChange={(e) =>
                  onUpdateSettings({ swipeGradingEnabled: e.target.checked })
                }
                className="mt-0.5 rounded border-stone-300 text-rose-600 focus:ring-rose-500"
              />
              <span>
                {t3(
                  lang,
                  'Enable touch swipe grading on revealed flashcards (Off by default — prevents accidental grading while scrolling)',
                  '플래시카드 터치 스와이프 채점 허용 (기본값: 꺼짐 — 스크롤·텍스트 선택 중 실수 채점 방지)',
                  'Wischgesten zum Bewerten aufgedeckter Lernkarten aktivieren (Standard: aus — verhindert versehentliches Bewerten beim Scrollen)'
                )}
              </span>
            </label>
            <div className="pt-3 border-t border-stone-100 dark:border-slate-800 space-y-2.5">
              <div>
                <div className="text-sm font-semibold text-stone-800 dark:text-slate-200">
                  {t3(
                    lang,
                    'Built-in Romaji → Kana Typing Helper (No OS IME Needed)',
                    '내장 로마자 → 가나 입력 도우미 (일본어 키보드 불필요)',
                    'Integrierte Romaji → Kana-Tipphilfe (kein OS-IME nötig)'
                  )}
                </div>
                <p className="text-xs text-stone-500 dark:text-slate-400 mt-0.5">
                  {t3(
                    lang,
                    'Convert Romaji live to Hiragana or Katakana in typing exercises. Automatically pauses when using a native Japanese OS IME.',
                    '직접 입력 연습에서 로마자를 실시간으로 히라가나·가타카나로 변환합니다. OS 일본어 입력기 사용 시 자동으로 충돌을 방지합니다.',
                    'Wandelt Romaji beim Tippen direkt in Hiragana oder Katakana um. Pausiert automatisch bei nativem Japanisch-IME.'
                  )}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {(
                  [
                    {
                      id: 'off' as const,
                      title: t3(lang, 'Off (Use OS Keyboard)', '끄기 (기기 키보드 사용)', 'Aus (System-Tastatur)'),
                      example: t3(lang, 'Standard input passthrough', '기본 입력 그대로 유지', 'Standardeingabe unverändert'),
                    },
                    {
                      id: 'hiragana' as const,
                      title: t3(lang, 'あ Hiragana', 'あ 히라가나', 'あ Hiragana'),
                      example: 'arigatou → ありがとう',
                    },
                    {
                      id: 'katakana' as const,
                      title: t3(lang, 'ア Katakana', 'ア 가타카나', 'ア Katakana'),
                      example: 'ko-hi- → コーヒー',
                    },
                  ] as const
                ).map((opt) => {
                  const selected = (appState.settings.romajiInputMode || 'off') === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      data-testid={`settings-romaji-${opt.id}`}
                      onClick={() => onUpdateSettings({ romajiInputMode: opt.id })}
                      className={`text-left p-3 rounded-xl border transition-colors cursor-pointer ${
                        selected
                          ? 'border-rose-600 bg-rose-50 dark:bg-rose-950 text-stone-900 dark:text-white'
                          : 'border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-900 hover:border-stone-400 dark:hover:border-stone-600'
                      }`}
                    >
                      <div className="text-xs font-bold text-stone-900 dark:text-white">{opt.title}</div>
                      <div className="mt-0.5 text-[11px] font-jp text-stone-600 dark:text-slate-400">
                        {opt.example}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 1B. Independent Academy Focus & Language Bridge Controls */}
        <section className="bg-white dark:bg-[#151A26] border border-stone-200 dark:border-slate-800 rounded-2xl p-6">
          <h2 className="font-display text-lg font-bold text-stone-900 dark:text-white">
            {t3(
              lang,
              'Independent Academy Focus & Linguistic Controls (三学堂設定)',
              '학당별 독립 코스 집중 및 언어 제어 (三学堂設定)',
              'Unabhängiger Kursfokus & Sprachvergleiche (三学堂設定)'
            )}
          </h2>
          <p className="mt-1 text-xs text-stone-600 dark:text-slate-400">
            {t3(
              lang,
              'Set an independent active course (A1.1 through C1.2) for each of the three academies, and configure comparative grammar notes and SRS queue focus.',
              '세 학당 각각에 대해 A1.1~C1.2 중 독립적인 집중 코스를 지정하고 비교 문법 해설 및 SRS 대기열 구성을 설정하세요.',
              'Lege für jede der drei Akademien einen eigenen aktiven Kurs (A1.1 bis C1.2) fest und konfiguriere Sprachvergleiche sowie die SRS-Warteschlange.'
            )}
          </p>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {(
              [
                {
                  key: 'sentenceCourse' as keyof AcademyFocusState,
                  label: t3(lang, 'Sentence Academy (文)', '문장 학당 (文)', 'Satz-Akademie (文)'),
                  value:
                    appState.settings.academyFocus?.sentenceCourse ||
                    appState.settings.selectedLevel,
                },
                {
                  key: 'grammarCourse' as keyof AcademyFocusState,
                  label: t3(lang, 'Grammar Academy (文法)', '문법 학당 (文法)', 'Grammatik-Akademie (文法)'),
                  value:
                    appState.settings.academyFocus?.grammarCourse ||
                    appState.settings.selectedLevel,
                },
                {
                  key: 'readingCourse' as keyof AcademyFocusState,
                  label: t3(lang, 'Reading Academy (読解)', '독해 학당 (読解)', 'Lese-Akademie (読解)'),
                  value:
                    appState.settings.academyFocus?.readingCourse ||
                    appState.settings.selectedLevel,
                },
              ] as const
            ).map((item) => (
              <label
                key={item.key}
                className="flex flex-col gap-1.5 text-xs font-semibold text-stone-700 dark:text-slate-300"
              >
                <span>{item.label}</span>
                <select
                  value={item.value}
                  onChange={(e) => {
                    const nextLevel = e.target.value as LevelId;
                    const currentFocus: AcademyFocusState = appState.settings.academyFocus || {
                      sentenceCourse: appState.settings.selectedLevel,
                      grammarCourse: appState.settings.selectedLevel,
                      readingCourse: appState.settings.selectedLevel,
                    };
                    onUpdateSettings({
                      ...(item.key === 'sentenceCourse' ? { selectedLevel: nextLevel } : {}),
                      academyFocus: {
                        ...currentFocus,
                        [item.key]: nextLevel,
                      },
                    });
                  }}
                  className="bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-700 rounded-xl px-3 py-2 text-xs font-medium text-stone-900 dark:text-white"
                >
                  {ALL_LEVELS.map((lvl) => {
                    const rawMeta = COURSE_CATALOG.find((c) => c.level === lvl);
                    const meta = rawMeta ? localizeCourse(rawMeta, lang) : undefined;
                    return (
                      <option key={lvl} value={lvl}>
                        {lvl} — {meta ? meta.title : lvl}
                      </option>
                    );
                  })}
                </select>
              </label>
            ))}
          </div>

          <div className="mt-5 pt-4 border-t border-stone-100 dark:border-slate-800 space-y-3">
            <label className="flex items-start gap-2.5 text-sm font-medium text-stone-800 dark:text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                data-testid="toggle-language-bridge"
                checked={bridgeEnabled}
                onChange={(e) =>
                  onUpdateSettings({
                    showLanguageBridge: e.target.checked,
                    showKoreanBridge: e.target.checked,
                  })
                }
                className="mt-0.5 rounded border-stone-300 text-[#C83E2B] focus:ring-rose-500"
              />
              <span>
                {lang === 'ko' ? (
                  <>
                    문법 학당과 문장 분석실에서 <strong>{bridgeName}</strong>를 기본으로 표시하기
                  </>
                ) : lang === 'de' ? (
                  <>
                    <strong>{bridgeName}</strong> standardmäßig in der Grammatik-Akademie und im
                    Satzlabor anzeigen
                  </>
                ) : (
                  <>
                    Show <strong>{bridgeName}</strong> by default in Grammar Academy and Sentence
                    Laboratory
                  </>
                )}
              </span>
            </label>

            <label className="flex items-start gap-2.5 text-sm font-medium text-stone-800 dark:text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={Boolean(appState.settings.anchorSentencesOnlyForSrs)}
                onChange={(e) =>
                  onUpdateSettings({ anchorSentencesOnlyForSrs: e.target.checked })
                }
                className="mt-0.5 rounded border-stone-300 text-[#C83E2B] focus:ring-rose-500"
              />
              <span>
                {t3(
                  lang,
                  'Prioritize Anchor Sentences only in New-Card SRS queues (keeps A2–C1 daily queues focused while keeping all sentences open in Free Practice & Library)',
                  '신규 카드 SRS 대기열에서 핵심 앵커 문장만 우선 편성하기 (A2–C1 일일 학습 부담을 줄이면서 자유 연습과 라이브러리에서는 전체 문장을 유지)',
                  'Nur Ankersätze in SRS-Neulern-Warteschlangen priorisieren (hält A2–C1-Tagesziele schlank, während alle Sätze beim freien Üben & in der Bibliothek verfügbar bleiben)'
                )}
              </span>
            </label>
          </div>
        </section>

        {/* 2. Audio, Voice Selector & Pronunciation */}
        <section className="bg-white dark:bg-[#151A26] border border-stone-200 dark:border-slate-800 rounded-2xl p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-lg font-bold text-stone-900 dark:text-white">
                {t3(
                  lang,
                  'Japanese Audio Pronunciation & Voice Selector',
                  '일본어 음성 발음 및 목소리 선택',
                  'Japanische Aussprache & Stimmauswahl'
                )}
              </h2>
              <p className="mt-1 text-xs text-stone-600 dark:text-slate-400">
                {t3(
                  lang,
                  'Uses browser-native Web Speech synthesis (lang: ja-JP). ',
                  '브라우저 내장 Web Speech 합성(ja-JP)을 사용합니다. ',
                  'Nutzt die browserintegrierte Sprachsynthese (ja-JP). '
                )}
                {audioInfo.supported
                  ? audioInfo.voiceName
                    ? t3(
                        lang,
                        `Active voice: ${audioInfo.voiceName}`,
                        `사용 중인 음성: ${audioInfo.voiceName}`,
                        `Aktive Stimme: ${audioInfo.voiceName}`
                      )
                    : t3(
                        lang,
                        'Standard system speech synthesis ready.',
                        '표준 시스템 음성 합성이 준비되었습니다.',
                        'Standard-Systemsprachsynthese bereit.'
                      )
                  : t3(
                      lang,
                      'Speech synthesis is unavailable in this browser.',
                      '이 브라우저에서는 음성 합성을 사용할 수 없습니다.',
                      'Sprachsynthese wird in diesem Browser nicht unterstützt.'
                    )}
              </p>
            </div>

            <button
              type="button"
              onClick={handleTestAudio}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-100 text-xs font-semibold rounded-lg transition-colors self-start cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
              <span>{t3(lang, 'Test Japanese Audio', '일본어 음성 테스트', 'Japanische Stimme testen')}</span>
            </button>
          </div>

          {audioTestStatus && (
            <div className="mt-2 text-xs text-stone-500 dark:text-slate-400">{audioTestStatus}</div>
          )}

          <div className="mt-5 pt-5 border-t border-stone-100 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-4">
              <label className="inline-flex items-center gap-2.5 text-sm font-medium text-stone-800 dark:text-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={appState.settings.autoPlayAudio}
                  onChange={(e) => onUpdateSettings({ autoPlayAudio: e.target.checked })}
                  className="rounded border-stone-300 text-rose-600 focus:ring-rose-500"
                />
                <span>
                  {t3(
                    lang,
                    'Automatically play Japanese audio when a flashcard appears',
                    '플래시카드가 표시될 때 일본어 음성 자동 재생',
                    'Japanisches Audio automatisch abspielen, wenn eine Lernkarte erscheint'
                  )}
                </span>
              </label>

              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-slate-300 mb-1.5">
                  {t3(
                    lang,
                    'Preferred Browser Japanese Voice (ja-JP)',
                    '선호 브라우저 일본어 음성 (ja-JP)',
                    'Bevorzugte japanische Browser-Stimme (ja-JP)'
                  )}
                </label>
                <select
                  aria-label={t3(
                    lang,
                    'Preferred Japanese speech voice',
                    '선호 일본어 음성 선택',
                    'Bevorzugte japanische Stimme wählen'
                  )}
                  value={appState.settings.preferredVoiceURI}
                  onChange={(e) =>
                    onUpdateSettings({ preferredVoiceURI: e.target.value })
                  }
                  className="w-full bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-700 rounded-xl px-3 py-2 text-xs font-medium text-stone-900 dark:text-white"
                >
                  <option value="">
                    {t3(
                      lang,
                      'Automatic Best Japanese Voice (Kyoko / Otoya / Google ja-JP)',
                      '최적 일본어 음성 자동 선택 (Kyoko / Otoya / Google ja-JP)',
                      'Beste japanische Stimme automatisch wählen (Kyoko / Otoya / Google ja-JP)'
                    )}
                  </option>
                  {audioInfo.availableVoices.map((v) => (
                    <option key={v.voiceURI} value={v.voiceURI}>
                      {v.name} ({v.lang})
                      {v.localService ? t3(lang, ' · Local', ' · 로컬', ' · Lokal') : ''}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <div>
                <div className="text-xs font-semibold text-stone-700 dark:text-slate-300 mb-2">
                  {t3(
                    lang,
                    `Speech Playback Speed: ${appState.settings.audioSpeed}x`,
                    `음성 재생 속도: ${appState.settings.audioSpeed}x`,
                    `Sprechgeschwindigkeit: ${appState.settings.audioSpeed}x`
                  )}
                </div>
                <div className="inline-flex items-center gap-1.5">
                  {[0.75, 0.9, 1.0, 1.15].map((spd) => (
                    <button
                      key={spd}
                      type="button"
                      onClick={() => onUpdateSettings({ audioSpeed: spd })}
                      className={`px-3 py-1.5 text-xs font-mono-tabular font-semibold rounded-lg transition-colors cursor-pointer ${
                        appState.settings.audioSpeed === spd
                          ? 'bg-[#C83E2B] text-white'
                          : 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-200 hover:bg-stone-200 dark:hover:bg-stone-700'
                      }`}
                    >
                      {spd}x
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-stone-100 dark:border-slate-800">
                <div className="flex items-center justify-between gap-3">
                  <label className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-medium text-stone-800 dark:text-slate-200 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={appState.settings.soundEffectsEnabled !== false}
                      onChange={(e) =>
                        onUpdateSettings({ soundEffectsEnabled: e.target.checked })
                      }
                      className="rounded border-stone-300 text-[#C83E2B] focus:ring-rose-500"
                    />
                    <span>
                      {t3(
                        lang,
                        'Traditional Acoustic Chimes (風鈴 Fūrin · 拍子木 Hyōshigi · 太鼓 Taiko)',
                        '전통 음향 효과음 (風鈴 풍경 · 拍子木 효시기 · 太鼓 북)',
                        'Traditionelle Klangsignale (風鈴 Windspiel · 拍子木 Hyōshigi · 太鼓 Taiko)'
                      )}
                    </span>
                  </label>
                  <button
                    type="button"
                    onClick={() => playJapaneseChime('good', true)}
                    className="px-2.5 py-1 text-[11px] font-semibold bg-stone-100 dark:bg-slate-800 hover:bg-stone-200 dark:hover:bg-slate-700 text-stone-700 dark:text-slate-200 rounded-lg cursor-pointer shrink-0"
                  >
                    {t3(lang, 'Ring Fūrin 🎐', '풍경 울리기 🎐', 'Fūrin läuten 🎐')}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Theme, Daily New Target & Daily Review Cap */}
        <section className="bg-white dark:bg-[#151A26] border border-stone-200 dark:border-slate-800 rounded-2xl p-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

            <div>
              <h2 className="font-display text-lg font-bold text-stone-900 dark:text-white">
                {t3(lang, 'Daily New-Sentence Target', '일일 신규 문장 목표', 'Tagesziel neue Sätze')}
              </h2>
              <p className="mt-1 text-xs text-stone-600 dark:text-slate-400">
                {t3(
                  lang,
                  'Default number of new unseen sentences per study session.',
                  '한 학습 세션에서 기본으로 편성할 미학습 신규 문장 수입니다.',
                  'Standardanzahl neuer, noch ungelernter Sätze pro Lernsitzung.'
                )}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {[5, 10, 20, 30].map((target) => (
                  <button
                    key={target}
                    type="button"
                    onClick={() => onUpdateSettings({ dailyNewTarget: target })}
                    className={`px-3.5 py-2 text-xs font-mono-tabular font-semibold rounded-xl border transition-colors cursor-pointer ${
                      appState.settings.dailyNewTarget === target
                        ? 'border-rose-600 bg-rose-600 text-white'
                        : 'border-stone-200 dark:border-stone-700 bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-200'
                    }`}
                  >
                    {t3(lang, `${target} / day`, `${target}문장 / 일`, `${target} / Tag`)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-5 border-t border-stone-100 dark:border-slate-800">
            <div>
              <h3
                id="seasonal-atmosphere-heading"
                className="font-display text-base font-bold text-stone-900 dark:text-white"
              >
                {t3(
                  lang,
                  'Japanese Four-Seasons Atmosphere (四季の風情)',
                  '일본 사계절 분위기 (四季の風情)',
                  'Atmosphäre der vier Jahreszeiten (四季の風情)'
                )}
              </h3>
              <p className="mt-1 text-xs text-stone-600 dark:text-slate-400">
                {t3(
                  lang,
                  'Toggle the live canvas atmosphere between classic, sakura, momiji, and yuki.',
                  'classic, sakura, momiji, yuki 네 가지 배경 분위기를 즉시 전환합니다.',
                  'Wechsle die Hintergrundstimmung direkt zwischen classic, sakura, momiji und yuki.'
                )}
              </p>
            </div>

            <div
              role="radiogroup"
              aria-labelledby="seasonal-atmosphere-heading"
              data-testid="seasonal-theme-switcher"
              className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
            >
              {SEASONAL_THEMES.map((season) => {
                const isSelected =
                  (appState.settings.seasonalTheme || 'classic') === season.id;
                const isDarkMode = appState.settings.theme === 'dark';
                return (
                  <button
                    key={season.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    data-testid={`season-option-${season.id}`}
                    data-season-option={season.id}
                    onClick={() => onUpdateSettings({ seasonalTheme: season.id })}
                    className={`group flex flex-col justify-between p-3.5 rounded-xl border text-left transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C83E2B] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#151A26] ${
                      isSelected
                        ? season.activeCardClass
                        : 'border-stone-200 dark:border-slate-800 bg-stone-50/70 dark:bg-slate-900/70 hover:border-stone-400 dark:hover:border-slate-600'
                    }`}
                  >
                    <div>
                      <div
                        aria-hidden="true"
                        className={`h-8 w-full rounded-lg border border-black/10 dark:border-white/10 overflow-hidden flex items-end ${
                          isDarkMode ? season.swatchDarkClass : season.swatchLightClass
                        }`}
                      >
                        <div className={`h-1.5 w-full ${season.accentBarClass}`} />
                      </div>

                      <div className="mt-3 flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-stone-900 dark:text-white leading-snug">
                          {t3(lang, season.label, season.labelKo, season.labelDe)}
                        </span>
                        <span
                          lang="ja"
                          className={`font-jp-serif text-xs font-bold shrink-0 ${
                            isSelected
                              ? season.activeAccentTextClass
                              : 'text-stone-500 dark:text-slate-400'
                          }`}
                        >
                          {season.kanji}
                        </span>
                      </div>

                      <div className="mt-1 text-[11px] text-stone-600 dark:text-slate-400 leading-snug">
                        {t3(lang, season.subLabel, season.subLabelKo, season.subLabelDe)}
                      </div>
                    </div>

                    <div className="mt-3 pt-2 border-t border-stone-200/70 dark:border-slate-800/80 flex items-center justify-between text-[11px]">
                      <span className="font-mono-tabular text-stone-500 dark:text-slate-400">
                        {season.id}
                      </span>
                      {isSelected ? (
                        <span
                          className={`inline-flex items-center gap-1 font-semibold ${season.activeAccentTextClass}`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{t3(lang, 'Active', '적용 중', 'Aktiv')}</span>
                        </span>
                      ) : (
                        <span className="text-stone-400 dark:text-slate-500 group-hover:text-stone-700 dark:group-hover:text-slate-300 transition-colors">
                          {t3(lang, 'Select', '선택', 'Wählen')}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-5 border-t border-stone-100 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <h2 className="font-display text-lg font-bold text-stone-900 dark:text-white">
                {t3(lang, 'Daily SRS Review Cap', '일일 SRS 복습 상한', 'Tageslimit SRS-Wiederholungen')}
              </h2>
              <p className="mt-1 text-xs text-stone-600 dark:text-slate-400">
                {t3(
                  lang,
                  'Maximum number of due reviews queued in a single daily review session.',
                  '한 번의 일일 복습 세션에 대기열로 넣을 최대 예정 복습 수입니다.',
                  'Maximale Anzahl fälliger Wiederholungen pro täglicher Sitzung.'
                )}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {[
                  { cap: 20, label: t3(lang, '20 / session', '20개 / 회', '20 / Sitzung') },
                  { cap: 50, label: t3(lang, '50 / session', '50개 / 회', '50 / Sitzung') },
                  { cap: 100, label: t3(lang, '100 / session', '100개 / 회', '100 / Sitzung') },
                  { cap: 999, label: t3(lang, 'Unlimited', '무제한', 'Unbegrenzt') },
                ].map((item) => (
                  <button
                    key={item.cap}
                    type="button"
                    onClick={() => onUpdateSettings({ dailyReviewCap: item.cap })}
                    className={`px-3.5 py-2 text-xs font-mono-tabular font-semibold rounded-xl border transition-colors cursor-pointer ${
                      appState.settings.dailyReviewCap === item.cap
                        ? 'border-rose-600 bg-rose-600 text-white'
                        : 'border-stone-200 dark:border-stone-700 bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-200'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-display text-lg font-bold text-stone-900 dark:text-white">
                {t3(lang, 'Weekly Study Goal Target', '주간 학습 목표 일수', 'Wöchentliches Lernziel')}
              </h2>
              <p className="mt-1 text-xs text-stone-600 dark:text-slate-400">
                {t3(
                  lang,
                  'Target number of active study days per rolling 7-day week.',
                  '최근 7일 기준 목표로 하는 활동 학습 일수입니다.',
                  'Angestrebte Anzahl aktiver Lerntage pro rollierender 7-Tage-Woche.'
                )}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {[3, 5, 7].map((daysTarget) => (
                  <button
                    key={daysTarget}
                    type="button"
                    onClick={() => onUpdateSettings({ weeklyDaysTarget: daysTarget })}
                    className={`px-3.5 py-2 text-xs font-mono-tabular font-semibold rounded-xl border transition-colors cursor-pointer ${
                      (appState.settings.weeklyDaysTarget || 5) === daysTarget
                        ? 'border-rose-600 bg-rose-600 text-white'
                        : 'border-stone-200 dark:border-stone-700 bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-200'
                    }`}
                  >
                    {t3(lang, `${daysTarget} days / week`, `주 ${daysTarget}일`, `${daysTarget} Tage / Woche`)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3B. Installable Offline Progressive Web App (PWA) */}
        <section className="bg-white dark:bg-[#151A26] border border-stone-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-bold text-stone-900 dark:text-white">
              {t3(
                lang,
                'Install Offline Mobile & Desktop App (PWA · 携帯アプリ)',
                '오프라인 모바일·데스크톱 앱 설치 (PWA · 携帯アプリ)',
                'Offline-App für Mobilgeräte & Desktop installieren (PWA · 携帯アプリ)'
              )}
            </h2>
            <p className="mt-1 text-xs text-stone-600 dark:text-slate-400">
              {t3(
                lang,
                `Install THIEPN Japanese on your home screen or desktop for full offline study of all ${CURRICULUM_MANIFEST.totalSentences.toLocaleString(intlLocale)} A1–C1 sentences, ${CURRICULUM_MANIFEST.totalGrammarLessons} grammar lessons (${CURRICULUM_MANIFEST.totalGrammarTargets} targets), ${CURRICULUM_MANIFEST.totalReadings} graded readings, and Shodō calligraphy without an internet connection.`,
                `홈 화면이나 데스크톱에 THIEPN Japanese를 설치하면 인터넷 연결 없이도 A1–C1 문장 ${CURRICULUM_MANIFEST.totalSentences.toLocaleString(intlLocale)}개, 문법 강의 ${CURRICULUM_MANIFEST.totalGrammarLessons}개(목표 ${CURRICULUM_MANIFEST.totalGrammarTargets}개), 단계별 독해 ${CURRICULUM_MANIFEST.totalReadings}편, 서예(書道) 연습을 오프라인으로 학습할 수 있습니다.`,
                `Installiere THIEPN Japanese auf deinem Startbildschirm oder Desktop, um alle ${CURRICULUM_MANIFEST.totalSentences.toLocaleString(intlLocale)} A1–C1-Sätze, ${CURRICULUM_MANIFEST.totalGrammarLessons} Grammatiklektionen (${CURRICULUM_MANIFEST.totalGrammarTargets} Lernziele), ${CURRICULUM_MANIFEST.totalReadings} abgestuften Lesetexte und Shodō-Kalligrafie vollständig offline zu lernen.`
              )}
            </p>
          </div>
          <div className="shrink-0">
            <PWAInstallButton uiLanguage={lang} />
          </div>
        </section>

        {/* 4. Progress Export & Import (JSON) */}
        <section className="bg-white dark:bg-[#151A26] border border-stone-200 dark:border-slate-800 rounded-2xl p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-lg font-bold text-stone-900 dark:text-white">
                {t3(
                  lang,
                  'Backup & Restore Progress (JSON)',
                  '학습 기록 백업 및 복원 (JSON)',
                  'Fortschritt sichern & wiederherstellen (JSON)'
                )}
              </h2>
              <p className="mt-1 text-xs text-stone-600 dark:text-slate-400">
                {t3(
                  lang,
                  'Export your spaced-repetition records, favorites, and settings to a JSON file, or restore from a validated backup.',
                  '간격 반복 기록, 즐겨찾기, 환경 설정을 JSON 파일로 내보내거나 검증된 백업에서 복원하세요.',
                  'Exportiere deine Wiederholungsdaten, Favoriten und Einstellungen als JSON-Datei oder stelle ein geprüftes Backup wieder her.'
                )}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleExportBackup}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-stone-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{t3(lang, 'Export JSON Backup', 'JSON 백업 내보내기', 'JSON-Backup exportieren')}</span>
              </button>

              <button
                type="button"
                data-testid="export-migration-bundle"
                onClick={handleExportMigrationBundle}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-amber-50 dark:bg-amber-950/50 hover:bg-amber-100 dark:hover:bg-amber-900/50 text-amber-900 dark:text-amber-200 border border-amber-300/80 dark:border-amber-800 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>
                  {t3(
                    lang,
                    'Export Migration Bundle',
                    '통합 마이그레이션 내보내기',
                    'Migrationspaket exportieren'
                  )}
                </span>
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                onChange={handleFileUpload}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-200 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>{t3(lang, 'Upload JSON File', 'JSON 파일 불러오기', 'JSON-Datei laden')}</span>
              </button>
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-xs font-medium text-stone-600 dark:text-slate-400 mb-1.5">
              {t3(
                lang,
                'Or paste backup JSON directly to validate and import:',
                '또는 백업 JSON을 직접 붙여넣어 검증 후 가져오세요:',
                'Oder füge ein JSON-Backup direkt zur Prüfung und Wiederherstellung ein:'
              )}
            </label>
            <textarea
              rows={4}
              aria-label={t3(lang, 'Backup JSON input', '백업 JSON 입력란', 'JSON-Backup-Eingabe')}
              placeholder='{"version": 1, "settings": {...}, "records": {...}, "favorites": [...]}'
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
              className="w-full p-3 text-xs font-mono-tabular bg-stone-50 dark:bg-slate-900 border border-stone-200 dark:border-slate-700 rounded-xl text-stone-900 dark:text-white"
            />
            <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => previewImportJson(importText)}
                  className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  {t3(lang, 'Validate & Preview Backup', '백업 검증 및 미리보기', 'Backup prüfen & Vorschau')}
                </button>
                <button
                  type="button"
                  onClick={handleRollbackLastRestore}
                  className="px-3.5 py-2 bg-stone-100 dark:bg-slate-800 hover:bg-stone-200 text-stone-700 dark:text-slate-200 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  {t3(lang, 'Rollback Last Restore', '직전 복원 되돌리기', 'Letzte Wiederherstellung rückgängig')}
                </button>
              </div>

              <button
                type="button"
                onClick={() => setImportText(JSON.stringify(appState, null, 2))}
                className="text-xs font-medium text-stone-500 dark:text-slate-400 hover:text-stone-900 dark:hover:text-white cursor-pointer"
              >
                {t3(lang, 'Load Current State into Editor', '현재 상태를 편집기에 불러오기', 'Aktuellen Stand in Editor laden')}
              </button>
            </div>

            {importPreview?.valid && (
              <div className="mt-3 p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-300 dark:border-amber-800 space-y-2.5 text-xs">
                <div className="font-bold text-amber-950 dark:text-amber-200">
                  {t3(
                    lang,
                    `Validated Backup Preview (Schema v${importPreview.sourceVersion} → v3)`,
                    `검증된 백업 미리보기 (스키마 v${importPreview.sourceVersion} → v3)`,
                    `Geprüfte Backup-Vorschau (Schema v${importPreview.sourceVersion} → v3)`
                  )}
                </div>
                <div className="text-stone-700 dark:text-slate-300">
                  {lang === 'ko' ? (
                    <>
                      문장 SM-2 기록 <strong>{importPreview.importedRecordCount}</strong>개, 문법 FSRS 기록{' '}
                      <strong>{importPreview.importedGrammarCount || 0}</strong>개, 독해 점검{' '}
                      <strong>{importPreview.importedReadingCount || 0}</strong>개, 채집 문장{' '}
                      <strong>{importPreview.importedMinedCount || 0}</strong>개, 즐겨찾기{' '}
                      <strong>{importPreview.importedFavoriteCount}</strong>개가 포함되어 있습니다. 적용 전
                      현재 상태가 되돌리기용 스냅샷으로 저장됩니다.
                    </>
                  ) : lang === 'de' ? (
                    <>
                      Enthält <strong>{importPreview.importedRecordCount}</strong> Satz-SM-2-Einträge,{' '}
                      <strong>{importPreview.importedGrammarCount || 0}</strong> Grammatik-FSRS-Einträge,{' '}
                      <strong>{importPreview.importedReadingCount || 0}</strong> Lesetests,{' '}
                      <strong>{importPreview.importedMinedCount || 0}</strong> gesammelte Sätze und{' '}
                      <strong>{importPreview.importedFavoriteCount}</strong> Favoriten. Vor dem Anwenden
                      wird dein aktueller Stand als Rücksetzpunkt gesichert.
                    </>
                  ) : (
                    <>
                      Contains <strong>{importPreview.importedRecordCount}</strong> sentence SM-2 records,{' '}
                      <strong>{importPreview.importedGrammarCount || 0}</strong> grammar FSRS records,{' '}
                      <strong>{importPreview.importedReadingCount || 0}</strong> reading checks,{' '}
                      <strong>{importPreview.importedMinedCount || 0}</strong> mined sentences, and{' '}
                      <strong>{importPreview.importedFavoriteCount}</strong> favorites. Your current state
                      will be snapshotted for rollback before applying.
                    </>
                  )}
                </div>
                {importPreview.warnings && importPreview.warnings.length > 0 && (
                  <div className="text-amber-800 dark:text-amber-300">
                    {importPreview.warnings.join(' ')}
                  </div>
                )}
                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={handleConfirmRestore}
                    className="px-4 py-1.5 rounded-lg bg-[#C83E2B] hover:bg-[#B03221] text-white font-semibold cursor-pointer"
                  >
                    {t3(lang, 'Confirm & Apply Restore', '복원 확인 및 적용', 'Wiederherstellung bestätigen')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setImportPreview(null)}
                    className="px-3 py-1.5 rounded-lg border border-stone-300 dark:border-slate-700 text-stone-700 dark:text-slate-300 font-semibold cursor-pointer"
                  >
                    {t3(lang, 'Cancel', '취소', 'Abbrechen')}
                  </button>
                </div>
              </div>
            )}

            {importFeedback && (
              <div
                role="status"
                className={`mt-3 p-3 rounded-xl text-xs flex items-center gap-2 ${
                  importFeedback.type === 'success'
                    ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                    : 'bg-rose-50 dark:bg-rose-950/50 text-rose-800 dark:text-rose-300 border border-rose-200 dark:border-rose-800'
                }`}
              >
                {importFeedback.type === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                ) : (
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                )}
                <span>{importFeedback.message}</span>
              </div>
            )}
          </div>
        </section>

        {/* 5. Reset Progress with Confirmation */}
        <section className="bg-white dark:bg-[#151A26] border border-stone-200 dark:border-slate-800 rounded-2xl p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-lg font-bold text-stone-900 dark:text-white">
                {t3(lang, 'Reset Learning Progress', '학습 기록 초기화', 'Lernfortschritt zurücksetzen')}
              </h2>
              <p className="mt-1 text-xs text-stone-600 dark:text-slate-400">
                {t3(
                  lang,
                  'Permanently clear all spaced-repetition review history, daily logs, and favorites from this browser.',
                  '이 브라우저에 저장된 모든 간격 반복 복습 기록, 일일 로그, 즐겨찾기를 영구적으로 삭제합니다.',
                  'Löscht dauerhaft alle Wiederholungsdaten, Tagesprotokolle und Favoriten in diesem Browser.'
                )}
              </p>
            </div>

            {!showResetConfirm ? (
              <button
                type="button"
                onClick={() => setShowResetConfirm(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-stone-100 dark:bg-stone-800 hover:bg-rose-50 dark:hover:bg-rose-950/50 text-rose-600 dark:text-rose-400 text-xs font-semibold rounded-lg transition-colors self-start cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{t3(lang, 'Clear All Progress', '모든 학습 기록 삭제', 'Gesamten Fortschritt löschen')}</span>
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onResetAllProgress();
                    setShowResetConfirm(false);
                  }}
                  className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold rounded-lg cursor-pointer"
                >
                  {t3(lang, 'Confirm Full Reset', '전체 초기화 확인', 'Vollständiges Zurücksetzen bestätigen')}
                </button>
                <button
                  type="button"
                  onClick={() => setShowResetConfirm(false)}
                  className="px-3 py-2 bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 text-xs font-semibold rounded-lg cursor-pointer"
                >
                  {t3(lang, 'Cancel', '취소', 'Abbrechen')}
                </button>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
