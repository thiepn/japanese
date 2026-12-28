import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BarChart3,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Download,
  HardDrive,
  History,
  Play,
  RefreshCw,
  RotateCcw,
  Settings2,
  ShieldCheck,
  Trash2,
  Undo2,
  Upload,
  Volume2,
} from 'lucide-react';
import {
  DEFAULT_COMPANION_CONFIG,
  isSafeCompanionUrl,
  resolveCompanionBaseUrl,
  THIRD_PARTY_SOURCES,
} from '../data/ecosystem';
import {
  BASIC_HIRAGANA,
  BASIC_KATAKANA,
  ESSENTIAL_EXTENDED_KATAKANA,
  KANA_BY_ID,
  MODIFIED_HIRAGANA,
  MODIFIED_KATAKANA,
  YOON_HIRAGANA,
  YOON_KATAKANA,
} from '../data/kanaInventory';
import type {
  CompanionOpenMode,
  CurriculumPathId,
  Locale,
  RomanizationPreference,
  TextSizePreference,
  ThemePreference,
  TranslationDisplay,
} from '../domain/types';
import { ASSESSMENT_SCOPES } from '../engine/assessments';
import { isTargetDue, isTargetOverdue } from '../engine/fsrsEngine';
import { runContentValidation } from '../engine/validator';
import {
  createPortableBackup,
  parseAndValidateBackup,
  type BackupValidationResult,
} from '../services/backup';
import {
  getStorageInfo,
  requestPersistentStorage,
} from '../services/storage';
import { useApp, type ProgressSubTab } from '../context/AppContext';
import { pickLocalized, t, tr } from '../i18n';
import { PWAInstallButton } from '../components/PWAInstallButton';
import { DailyRoutineHeatmap } from '../components/DailyRoutineHeatmap';
import { MilestoneCompanionBridge } from '../components/CompanionBridge';
import { HanamaruStamp, SectionKanjiTag } from '../components/JapaneseAccents';
import { ToriMascot } from '../components/ToriMascot';

const PROGRESS_TABS: {
  id: ProgressSubTab;
  key: Parameters<typeof t>[1];
  icon: React.ComponentType<{ className?: string }>;
  activeCard: string;
  activeIcon: string;
  idleIcon: string;
}[] = [
  {
    id: 'analytics',
    key: 'progress.tab.analytics',
    icon: BarChart3,
    activeCard:
      'border-[#6D28D9]/45 bg-[#F5F3FF] text-[#6D28D9] dark:border-[#A78BFA]/45 dark:bg-[#A78BFA]/15 dark:text-[#A78BFA]',
    activeIcon: 'bg-[#6D28D9] text-white dark:bg-[#A78BFA] dark:text-[#0B0F17]',
    idleIcon: 'bg-[#F5F3FF] text-[#6D28D9] dark:bg-[#A78BFA]/12 dark:text-[#A78BFA]',
  },
  {
    id: 'assessments',
    key: 'progress.tab.assessments',
    icon: ClipboardCheck,
    activeCard:
      'border-[#254E8A]/45 bg-[#EFF5FF] text-[#254E8A] dark:border-[#6EA3F2]/45 dark:bg-[#6EA3F2]/15 dark:text-[#6EA3F2]',
    activeIcon: 'bg-[#254E8A] text-white dark:bg-[#6EA3F2] dark:text-[#0B0F17]',
    idleIcon: 'bg-[#EFF5FF] text-[#254E8A] dark:bg-[#6EA3F2]/12 dark:text-[#6EA3F2]',
  },
  {
    id: 'history',
    key: 'progress.tab.history',
    icon: History,
    activeCard:
      'border-[#1F7A54]/45 bg-[#ECFDF5] text-[#1F7A54] dark:border-[#4FD19B]/45 dark:bg-[#4FD19B]/15 dark:text-[#4FD19B]',
    activeIcon: 'bg-[#1F7A54] text-white dark:bg-[#4FD19B] dark:text-[#0B0F17]',
    idleIcon: 'bg-[#ECFDF5] text-[#1F7A54] dark:bg-[#4FD19B]/12 dark:text-[#4FD19B]',
  },
  {
    id: 'settings',
    key: 'progress.tab.settings',
    icon: Settings2,
    activeCard:
      'border-[#B45309]/45 bg-[#FEF3C7]/80 text-[#B45309] dark:border-[#F59E0B]/45 dark:bg-[#F59E0B]/15 dark:text-[#F59E0B]',
    activeIcon: 'bg-[#B45309] text-white dark:bg-[#F59E0B] dark:text-[#0B0F17]',
    idleIcon: 'bg-[#FEF3C7]/80 text-[#B45309] dark:bg-[#F59E0B]/12 dark:text-[#F59E0B]',
  },
];

export const ProgressView: React.FC<{ embedded?: boolean; hideSubNav?: boolean }> = ({
  embedded = false,
  hideSubNav = false,
}) => {
  const {
    state,
    recordings,
    progressTab,
    setProgressTab,
    readiness,
    audioCapabilities,
    refreshAudioCapabilities,
    updateSettings,
    updateCompanionConfig,
    startAssessmentSession,
    undoReviewEvent,
    toggleSuspendTarget,
    importBackup,
    resetDataScope,
    openCharacterModal,
    playAudio,
    exportCompleteMigration,
  } = useApp();

  const locale = state.settings.locale;
  const companionConfig = state.settings.companionConfig;
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [backupCheck, setBackupCheck] = useState<BackupValidationResult | null>(null);
  const [backupStatusMsg, setBackupStatusMsg] = useState<string | null>(null);
  const [includeRecordingsInMigration, setIncludeRecordingsInMigration] = useState(false);
  const [exportingMigration, setExportingMigration] = useState(false);
  const [storageInfo, setStorageInfo] = useState<{
    persisted: boolean | null;
    usageBytes: number | null;
    quotaBytes: number | null;
  }>({ persisted: null, usageBytes: null, quotaBytes: null });
  const [confirmReset, setConfirmReset] = useState<'reviews' | 'games' | 'all' | null>(null);
  const [showAboutSources, setShowAboutSources] = useState(false);
  const [showDeepLinkPaths, setShowDeepLinkPaths] = useState(false);

  // Debounced Companion Base URL drafts with inline validation
  const [kotobaUrlDraft, setKotobaUrlDraft] = useState(companionConfig.kotobaBaseUrl);
  const [bunshouUrlDraft, setBunshouUrlDraft] = useState(companionConfig.bunshouBaseUrl);
  const kotobaDebounceRef = useRef<number | null>(null);
  const bunshouDebounceRef = useRef<number | null>(null);

  useEffect(() => {
    setKotobaUrlDraft(companionConfig.kotobaBaseUrl);
  }, [companionConfig.kotobaBaseUrl]);

  useEffect(() => {
    setBunshouUrlDraft(companionConfig.bunshouBaseUrl);
  }, [companionConfig.bunshouBaseUrl]);

  useEffect(() => {
    return () => {
      if (kotobaDebounceRef.current) window.clearTimeout(kotobaDebounceRef.current);
      if (bunshouDebounceRef.current) window.clearTimeout(bunshouDebounceRef.current);
    };
  }, []);

  const handleKotobaUrlChange = (value: string) => {
    setKotobaUrlDraft(value);
    if (kotobaDebounceRef.current) window.clearTimeout(kotobaDebounceRef.current);
    kotobaDebounceRef.current = window.setTimeout(() => {
      kotobaDebounceRef.current = null;
      void updateCompanionConfig({ kotobaBaseUrl: value });
    }, 350);
  };

  const handleBunshouUrlChange = (value: string) => {
    setBunshouUrlDraft(value);
    if (bunshouDebounceRef.current) window.clearTimeout(bunshouDebounceRef.current);
    bunshouDebounceRef.current = window.setTimeout(() => {
      bunshouDebounceRef.current = null;
      void updateCompanionConfig({ bunshouBaseUrl: value });
    }, 350);
  };

  const flushKotobaUrl = () => {
    if (kotobaDebounceRef.current) {
      window.clearTimeout(kotobaDebounceRef.current);
      kotobaDebounceRef.current = null;
    }
    if (kotobaUrlDraft !== companionConfig.kotobaBaseUrl) {
      void updateCompanionConfig({ kotobaBaseUrl: kotobaUrlDraft });
    }
  };

  const flushBunshouUrl = () => {
    if (bunshouDebounceRef.current) {
      window.clearTimeout(bunshouDebounceRef.current);
      bunshouDebounceRef.current = null;
    }
    if (bunshouUrlDraft !== companionConfig.bunshouBaseUrl) {
      void updateCompanionConfig({ bunshouBaseUrl: bunshouUrlDraft });
    }
  };

  const kotobaUrlInvalid =
    kotobaUrlDraft.trim().length > 0 && !isSafeCompanionUrl(kotobaUrlDraft);
  const bunshouUrlInvalid =
    bunshouUrlDraft.trim().length > 0 && !isSafeCompanionUrl(bunshouUrlDraft);

  useEffect(() => {
    void getStorageInfo().then(setStorageInfo);
  }, [state.revision]);

  const now = useMemo(() => new Date(), [state.revision, state.reviewEvents.length]);

  const validationReport = useMemo(() => runContentValidation(), []);

  const targets = Object.values(state.targets);
  const readingTargets = targets.filter((tg) => tg.skill !== 'handwriting');
  const hwTargets = targets.filter((tg) => tg.skill === 'handwriting');
  const dueNow = readingTargets.filter((tg) => isTargetDue(tg, now)).length;
  const overdueNow = readingTargets.filter((tg) => isTargetOverdue(tg, now)).length;
  const totalActiveMins = Math.round(
    state.sessions.reduce((sum, s) => sum + s.activeMs, 0) / 60000
  );
  const studyDays = new Set(state.sessions.map((s) => s.localDate)).size;

  const hasAnyLearningData =
    state.sessions.length > 0 ||
    state.reviewEvents.length > 0 ||
    state.assessments.length > 0 ||
    readingTargets.length > 0;

  const categoryProgress = useMemo(() => {
    const groups = [
      { id: 'hira', label: { en: 'Basic Hiragana', ko: '기본 히라가나', de: 'Grund-Hiragana' }, items: BASIC_HIRAGANA },
      { id: 'kata', label: { en: 'Basic Katakana', ko: '기본 가타카나', de: 'Grund-Katakana' }, items: BASIC_KATAKANA },
      { id: 'mod', label: { en: 'Modified Kana', ko: '탁음·반탁음', de: 'Modifizierte Kana' }, items: [...MODIFIED_HIRAGANA, ...MODIFIED_KATAKANA] },
      { id: 'yoon', label: { en: 'Yōon Combinations', ko: '요음 조합', de: 'Yōon-Kombinationen' }, items: [...YOON_HIRAGANA, ...YOON_KATAKANA] },
      { id: 'ext', label: { en: 'Essential Extended Katakana', ko: '필수 확장 가타카나', de: 'Wichtige erweiterte Katakana' }, items: ESSENTIAL_EXTENDED_KATAKANA },
    ];
    return groups.map((g) => {
      const ids = g.items.map((k) => k.id);
      const introduced = ids.filter((id) => readingTargets.some((tg) => tg.kanaId === id)).length;
      const recalled = ids.filter((id) =>
        readingTargets.some((tg) => tg.kanaId === id && tg.independentCorrectCount >= 1)
      ).length;
      return { ...g, total: ids.length, introduced, recalled };
    });
  }, [readingTargets]);

  const handleExportBackup = async () => {
    const env = window.japaneseHost ? await window.japaneseHost.backup() : createPortableBackup(state);
    const blob = new Blob([JSON.stringify(env, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `thiepn-japanese-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setBackupStatusMsg(
      tr(
        locale,
        'Portable JSON backup downloaded cleanly.',
        '휴대용 JSON 백업 파일이 다운로드되었습니다.',
        'Portables JSON-Backup wurde heruntergeladen.'
      )
    );
  };

  const handleExportMigrationPackage = async () => {
    setExportingMigration(true);
    try {
      const pkg = await exportCompleteMigration({
        includeRecordingBlobs: includeRecordingsInMigration,
      });
      const blob = new Blob([JSON.stringify(pkg, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `thiepn-foundations-migration-v2-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      setBackupStatusMsg(
        tr(
          locale,
          `Complete migration package exported (${pkg.manifest.recordCounts.targets} targets, ${pkg.manifest.recordCounts.evidenceEvents} evidence events, ${pkg.manifest.recordCounts.recordingsEmbedded}/${pkg.manifest.recordCounts.recordingsInventory} recordings embedded).`,
          `통합 마이그레이션 패키지를 내보냈습니다 (학습 카드 ${pkg.manifest.recordCounts.targets}개, 학습 기록 ${pkg.manifest.recordCounts.evidenceEvents}건, 음성 ${pkg.manifest.recordCounts.recordingsEmbedded}/${pkg.manifest.recordCounts.recordingsInventory}개 포함).`,
          `Vollständiges Migrationspaket exportiert (${pkg.manifest.recordCounts.targets} Karten, ${pkg.manifest.recordCounts.evidenceEvents} Nachweise, ${pkg.manifest.recordCounts.recordingsEmbedded}/${pkg.manifest.recordCounts.recordingsInventory} Aufnahmen eingebettet).`
        )
      );
    } finally {
      setExportingMigration(false);
    }
  };

  const handleSelectBackupFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    if(window.japaneseHost){
      try{
        const data=JSON.parse(text)
        if(data.format==='thiepn-1'||data.originalBundle||data.manifest||data.appId||data.meta?.appId==='kotoba'||data.records){
          const result=await window.japaneseHost.ingest(text)
          window.alert(result)
          location.reload()
          return
        }
      }catch(error){setBackupStatusMsg(String(error));return}
    }
    const checked = parseAndValidateBackup(text);
    setBackupCheck(checked);
    setBackupStatusMsg(null);
    e.target.value = '';
  };

  const visibleProgressTabs = embedded
    ? PROGRESS_TABS.filter((tab) => tab.id !== 'settings')
    : PROGRESS_TABS;

  return (
    <div
      className={
        embedded
          ? 'space-y-6'
          : 'mx-auto max-w-6xl space-y-6 px-4 py-4 sm:px-6 sm:py-5 lg:px-8'
      }
    >
      {/* Clean Flat Page Header */}
      {(!embedded || !hideSubNav) && (
      <header className="space-y-4">
        {!embedded && (
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
          {t(locale, 'nav.progress')}
          <SectionKanjiTag kanji="記録" />
        </h1>
        )}

        {!hideSubNav && (
        <nav
          aria-label={tr(locale, 'Progress sections', '학습 현황 메뉴', 'Fortschrittsbereiche')}
          className="grid grid-cols-2 gap-2 sm:grid-cols-4"
        >
          {visibleProgressTabs.map((tab) => {
            const active = progressTab === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setProgressTab(tab.id)}
                aria-current={active ? 'page' : undefined}
                className={`flex items-center gap-2.5 rounded-2xl border px-3 py-2.5 text-left text-xs font-semibold transition-all sm:text-sm ${
                  active
                    ? `${tab.activeCard} shadow-xs`
                    : 'border-slate-200/90 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-[#131924] dark:text-slate-200 dark:hover:border-slate-700 dark:hover:bg-[#1A2232]'
                }`}
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-colors ${
                    active ? tab.activeIcon : tab.idleIcon
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <span className="truncate whitespace-nowrap">{t(locale, tab.key)}</span>
              </button>
            );
          })}
        </nav>
        )}
      </header>
      )}

      {/* TAB 1: ANALYTICS & 3-TIER READINESS */}
      {progressTab === 'analytics' && (
        <div className="space-y-6">
          {!hasAnyLearningData && (
            <div className="app-card p-6 text-center">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-50">
                {t(locale, 'analytics.emptyTitle')}
              </h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                {t(locale, 'analytics.emptyBody')}
              </p>
            </div>
          )}

          {/* Top KPI Strip */}
          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4 tabular-nums">
            {[
              { label: tr(locale, 'Due / Overdue', '예정 복습 / 지연', 'Fällig / Überfällig'), value: `${dueNow} / ${overdueNow}` },
              { label: tr(locale, 'Total Reviews', '총 복습', 'Wiederholungen'), value: String(state.reviewEvents.filter((e) => !e.undone).length) },
              { label: tr(locale, 'Active Study Time', '활성 학습 시간', 'Aktive Lernzeit'), value: `${totalActiveMins} ${t(locale, 'curriculum.minutes')}` },
              { label: tr(locale, 'Study Days', '학습한 날', 'Lerntage'), value: String(studyDays) },
            ].map((stat, idx) => (
              <div key={idx} className="app-card p-4">
                <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">{stat.label}</dt>
                <dd className="mt-1 font-sans text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 tabular-nums">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>

          {/* Cross-App Daily Routine & 12-Week Activity Heatmap */}
          <DailyRoutineHeatmap />

          {/* 3-Tier Kana Readiness */}
          <section className="app-card p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-50">
                  {t(locale, 'analytics.readinessTitle')}
                  <SectionKanjiTag kanji="段階" />
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {pickLocalized(locale, readiness.disclaimer)}
                </p>
              </div>
              {state.settings.gamificationEnabled &&
                (readiness.recognitionReadiness.achieved ||
                  readiness.independentReadingReadiness.achieved ||
                  readiness.retainedFluency.achieved) && (
                  <ToriMascot
                    mode={state.settings.mascotMode}
                    reducedMotion={state.settings.reducedMotion}
                    mood="celebrating"
                    size="xs"
                    cheerJa={
                      readiness.retainedFluency.achieved
                        ? '達人！'
                        : readiness.independentReadingReadiness.achieved
                          ? 'すごい！'
                          : 'よくできました！'
                    }
                  />
                )}
            </div>

            <div className="grid gap-4 lg:grid-cols-3">
              {[
                { key: 'analytics.tier1' as const, tier: readiness.recognitionReadiness },
                { key: 'analytics.tier2' as const, tier: readiness.independentReadingReadiness },
                { key: 'analytics.tier3' as const, tier: readiness.retainedFluency },
              ].map(({ key, tier }) => (
                <div
                  key={key}
                  className="rounded-xl border border-slate-100 bg-slate-50 p-4 space-y-3 dark:border-slate-800 dark:bg-[#1A2232]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-slate-50">
                      {t(locale, key)}
                    </h3>
                    {tier.achieved && state.settings.gamificationEnabled && (
                      <HanamaruStamp
                        size="sm"
                        perfect={key === 'analytics.tier3'}
                        label={tr(locale, 'Milestone achieved', '단계 달성', 'Meilenstein erreicht')}
                      />
                    )}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    {pickLocalized(locale, tier.summary)}
                  </p>
                  <div className="space-y-2.5 pt-1">
                    {tier.requirements.map((req, rIdx) => {
                      const pct = Math.min(100, Math.round((req.current / Math.max(1, req.target)) * 100));
                      return (
                        <div key={rIdx} className="space-y-1">
                          <div className="flex justify-between gap-2 text-[11px] tabular-nums">
                            <span className="text-slate-600 dark:text-slate-300">
                              {pickLocalized(locale, req.label)}
                            </span>
                            <span className="shrink-0 font-mono font-semibold text-slate-900 dark:text-slate-50">
                              {req.current}/{req.target}
                            </span>
                          </div>
                          <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                            <div
                              className={`h-full rounded-full transition-all ${
                                req.met ? 'bg-[#1F7A54] dark:bg-[#4FD19B]' : 'bg-[#254E8A] dark:bg-[#6EA3F2]'
                              }`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <MilestoneCompanionBridge
              title={
                readiness.independentReadingReadiness.achieved
                  ? tr(
                      locale,
                      'Ready for Kotoba & Bunshō',
                      'Kotoba · Bunshō 학습 준비 완료',
                      'Bereit für Kotoba & Bunshō'
                    )
                  : tr(
                      locale,
                      'Continue with Kotoba & Bunshō',
                      'Kotoba · Bunshō와 함께 이어가기',
                      'Weiter mit Kotoba & Bunshō'
                    )
              }
              description={
                readiness.independentReadingReadiness.achieved
                  ? tr(
                      locale,
                      'Independent kana reading reached. Build vocabulary in Kotoba or read sentences in Bunshō.',
                      '가나 독립 읽기를 달성했습니다. Kotoba 단어장과 Bunshō 문장 학습을 시작해 보세요.',
                      'Selbstständiges Kana-Lesen erreicht. Starte mit Vokabeln in Kotoba oder Sätzen in Bunshō.'
                    )
                  : tr(
                      locale,
                      'Pair your kana progress with vocabulary in Kotoba or beginner reading in Bunshō.',
                      '가나 학습과 함께 Kotoba 단어장이나 Bunshō 기초 문장을 병행할 수 있습니다.',
                      'Kombiniere deinen Kana-Fortschritt mit Vokabeln in Kotoba oder Sätzen in Bunshō.'
                    )
              }
              kotobaSection="vocabulary"
              bunshouSection="grammar"
            />
          </section>

          {/* Curriculum Category Coverage */}
          <section className="app-card p-5 sm:p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-50">
              {tr(
                locale,
                'Category Coverage',
                '영역별 학습 현황',
                'Kategorie-Abdeckung'
              )}
            </h2>
            <div className="space-y-3">
              {categoryProgress.map((cat) => {
                const recPct = Math.round((cat.recalled / cat.total) * 100);
                const introPct = Math.round((cat.introduced / cat.total) * 100);
                return (
                  <div key={cat.id} className="space-y-1.5">
                    <div className="flex flex-wrap justify-between gap-2 text-xs tabular-nums">
                      <span className="font-semibold text-slate-900 dark:text-slate-50">
                        {pickLocalized(locale, cat.label)}
                      </span>
                      <span className="font-mono text-slate-500 dark:text-slate-400">
                        {tr(
                          locale,
                          `Recalled ${cat.recalled}/${cat.total} · Seen ${cat.introduced}/${cat.total}`,
                          `독립 회상 ${cat.recalled}/${cat.total} · 학습 ${cat.introduced}/${cat.total}`,
                          `Frei ${cat.recalled}/${cat.total} · Gesehen ${cat.introduced}/${cat.total}`
                        )}
                      </span>
                    </div>
                    <div className="relative h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      <div
                        className="absolute inset-y-0 left-0 rounded-full bg-[#254E8A]/25 dark:bg-[#6EA3F2]/30"
                        style={{ width: `${introPct}%` }}
                      />
                      <div
                        className="absolute inset-y-0 left-0 rounded-full bg-[#1F7A54] dark:bg-[#4FD19B]"
                        style={{ width: `${recPct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
            {hwTargets.length > 0 && (
              <p className="border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400 tabular-nums">
                {tr(
                  locale,
                  `Handwriting logged: ${hwTargets.length} characters (tracked separately from reading).`,
                  `필기 연습 기록: ${hwTargets.length}자 (읽기 준비도와 별도 집계).`,
                  `Handschrift erfasst: ${hwTargets.length} Zeichen (getrennt vom Lesen).`
                )}
              </p>
            )}
          </section>
        </div>
      )}

      {/* TAB 2: DIAGNOSTIC & PROGRESSION ASSESSMENTS */}
      {progressTab === 'assessments' && (
        <div className="space-y-5">
          <div className="grid gap-4 md:grid-cols-2">
            {ASSESSMENT_SCOPES.map((sc) => {
              const latest = state.assessments.find((a) => a.scope === sc.id);
              const blockedByAudio = Boolean(sc.requiresAudio && !audioCapabilities.hasJapaneseVoice);
              return (
                <article
                  key={sc.id}
                  className="app-card flex flex-col justify-between p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      <span>{sc.questionCount} {tr(locale, 'questions', '문항', 'Fragen')}</span>
                      {latest?.accuracyPercent !== undefined && latest.accuracyPercent !== null && (
                        <span className="rounded-lg bg-[#EFF5FF] px-2 py-0.5 font-mono text-xs font-semibold text-[#254E8A] dark:bg-[#6EA3F2]/15 dark:text-[#6EA3F2]">
                          {latest.accuracyPercent}%
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1.5 text-base font-bold text-slate-900 dark:text-slate-50">
                      {pickLocalized(locale, sc.title)}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {pickLocalized(locale, sc.description)}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3.5 dark:border-slate-800">
                    {latest && latest.weakKanaIds.length > 0 ? (
                      <button
                        type="button"
                        onClick={() => void startAssessmentSession(sc.id, latest.weakKanaIds)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#D14334] hover:underline dark:text-[#F27B6D]"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        {t(locale, 'assessments.retestWeak')} ({latest.weakKanaIds.length})
                      </button>
                    ) : (
                      <span className="text-[11px] text-slate-500 dark:text-slate-400">
                        {blockedByAudio
                          ? tr(locale, 'Requires ja-JP voice', '기기 일본어 음성 필요', 'Benötigt ja-JP-Stimme')
                          : latest
                            ? latest.localDate
                            : t(locale, 'common.unassessed')}
                      </span>
                    )}

                    <button
                      type="button"
                      disabled={blockedByAudio}
                      onClick={() => void startAssessmentSession(sc.id)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#254E8A] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D3F73] disabled:opacity-45 dark:bg-[#6EA3F2] dark:text-[#0B0F17] dark:hover:bg-[#86B4F6]"
                    >
                      <Play className="h-3.5 w-3.5" />
                      {t(locale, 'common.start')}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: REVIEW HISTORY & ACTIVE TARGETS */}
      {progressTab === 'history' && (
        <div className="space-y-6">
          {/* Recent Review Events with Undo */}
          <section className="app-card p-5 space-y-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-50">
              {tr(
                locale,
                `Recent Reviews (${state.reviewEvents.length})`,
                `최근 복습 기록 (${state.reviewEvents.length})`,
                `Letzte Wiederholungen (${state.reviewEvents.length})`
              )}
            </h3>

            {state.reviewEvents.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {tr(
                  locale,
                  'No reviews yet. Complete a lesson or review session to see your history here.',
                  '아직 복습 기록이 없습니다. 레슨이나 복습을 완료하면 여기에 표시됩니다.',
                  'Noch keine Wiederholungen. Schließe eine Lektion ab, um deinen Verlauf hier zu sehen.'
                )}
              </p>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {state.reviewEvents.slice(0, 30).map((ev) => {
                  const k = KANA_BY_ID[ev.kanaId];
                  const ratingName =
                    ev.rating === 1
                      ? tr(locale, 'Again', '다시', 'Nochmal')
                      : ev.rating === 2
                        ? tr(locale, 'Hard', '어려움', 'Schwer')
                        : ev.rating === 3
                          ? tr(locale, 'Good', '좋음', 'Gut')
                          : tr(locale, 'Easy', '쉬움', 'Leicht');
                  const skillLabel: Record<string, string> = {
                    recognition: tr(locale, 'Recognition', '인식', 'Erkennung'),
                    character_to_sound: tr(locale, 'Reading recall', '읽기 회상', 'Lese-Abruf'),
                    sound_to_script: tr(locale, 'Script recall', '문자 쓰기', 'Schrift-Abruf'),
                    audio_discrimination: tr(locale, 'Listening', '듣기 식별', 'Hörverstehen'),
                    handwriting: tr(locale, 'Handwriting', '손글씨', 'Handschrift'),
                  };
                  const outcomeLabel: Record<string, string> = {
                    correct: tr(locale, 'correct', '정답', 'richtig'),
                    assisted: tr(locale, 'assisted', '힌트 사용', 'mit Hilfe'),
                    alternative_valid: tr(locale, 'accepted variant', '유사 표기 인정', 'akzeptierte Variante'),
                    incorrect: tr(locale, 'incorrect', '오답', 'falsch'),
                    revealed: tr(locale, 'revealed', '정답 확인', 'aufgedeckt'),
                    skipped: tr(locale, 'skipped', '건너뜀', 'übersprungen'),
                    self_assessed: tr(locale, 'self-assessed', '자가 평가', 'Selbsteinschätzung'),
                  };
                  return (
                    <div
                      key={ev.eventId}
                      className={`flex flex-wrap items-center justify-between gap-3 py-2.5 text-xs ${
                        ev.undone ? 'opacity-45 line-through' : ''
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <button
                          type="button"
                          onClick={() => openCharacterModal(ev.kanaId)}
                          lang="ja"
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-base font-medium text-slate-900 transition-colors hover:border-[#254E8A] hover:bg-[#EFF5FF] dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-50 dark:hover:border-[#6EA3F2]"
                        >
                          {k?.char ?? ev.kanaId}
                        </button>
                        <div className="min-w-0">
                          <p className="font-semibold text-slate-900 dark:text-slate-50">
                            {skillLabel[ev.skill] ?? ev.skill} · {ratingName} ({outcomeLabel[ev.outcome] ?? ev.outcome})
                          </p>
                          <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                            {ev.localDate} · S={ev.resultingCard.stability.toFixed(2)} · D=
                            {ev.resultingCard.difficulty.toFixed(2)}
                          </p>
                        </div>
                      </div>
                      {!ev.undone && (
                        <button
                          type="button"
                          onClick={() => void undoReviewEvent(ev.eventId)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600 transition-colors hover:border-[#254E8A] hover:text-slate-900 dark:border-slate-700 dark:bg-[#1A2232] dark:text-slate-300 dark:hover:border-[#6EA3F2] dark:hover:text-slate-50"
                        >
                          <Undo2 className="h-3 w-3" />
                          {t(locale, 'history.undoReview')}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Active Learning Targets with Suspend / Reactivate */}
          <section className="app-card p-5 space-y-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-50">
              {tr(
                locale,
                `Memory Targets (${targets.length})`,
                `활성 학습 카드 (${targets.length})`,
                `Aktive Lernkarten (${targets.length})`
              )}
            </h3>
            {targets.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t(locale, 'common.unassessed')}
              </p>
            ) : (
              <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {targets.slice(0, 60).map((tg) => {
                  const k = KANA_BY_ID[tg.kanaId];
                  return (
                    <div
                      key={tg.targetId}
                      className={`flex items-center justify-between rounded-xl border p-3 text-xs ${
                        tg.suspended
                          ? 'border-slate-200/80 bg-slate-100/70 opacity-60 dark:border-slate-800 dark:bg-[#1A2232]/60'
                          : 'border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-[#1A2232]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-baseline gap-2">
                          <button
                            type="button"
                            lang="ja"
                            onClick={() => openCharacterModal(tg.kanaId)}
                            className="text-lg font-medium text-slate-900 hover:text-[#254E8A] dark:text-slate-50 dark:hover:text-[#6EA3F2]"
                          >
                            {k?.char ?? tg.kanaId}
                          </button>
                          <span className="truncate font-mono text-[11px] text-slate-500 dark:text-slate-400">
                            {tg.skill === 'recognition'
                              ? tr(locale, 'Recognition', '인식', 'Erkennung')
                              : tg.skill === 'character_to_sound'
                                ? tr(locale, 'Reading', '읽기', 'Lesen')
                                : tg.skill === 'sound_to_script'
                                  ? tr(locale, 'Script', '문자', 'Schrift')
                                  : tg.skill === 'audio_discrimination'
                                    ? tr(locale, 'Listening', '듣기', 'Hören')
                                    : tr(locale, 'Handwriting', '손글씨', 'Handschrift')}
                          </span>
                        </div>
                        <p className="font-mono text-[10px] text-slate-500 dark:text-slate-400 tabular-nums">
                          {tr(locale, 'reps', '복습', 'Wdh.')} {tg.card.reps} ·{' '}
                          {tr(locale, 'indep.', '독립', 'selbst.')} {tg.independentCorrectCount} ·{' '}
                          {tr(locale, 'due', '예정', 'fällig')} {tg.card.dueAt.slice(0, 10)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => void toggleSuspendTarget(tg.targetId)}
                        className="shrink-0 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-600 transition-colors hover:border-[#254E8A] hover:text-slate-900 dark:border-slate-700 dark:bg-[#131924] dark:text-slate-300 dark:hover:border-[#6EA3F2] dark:hover:text-slate-50"
                      >
                        {tg.suspended ? t(locale, 'history.reactivate') : t(locale, 'history.suspend')}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      )}

      {/* TAB 4: SETTINGS, BACKUP & SOURCES */}
      {progressTab === 'settings' && (
        <div className="space-y-6">
          <div className="grid gap-5 lg:grid-cols-2">
            {/* Language & Display Aids */}
            <section className="app-card p-5 space-y-4">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-50">
                {t(locale, 'settings.sec.language')}
              </h3>


              <label className="block space-y-1 text-xs">
                <span className="font-medium text-slate-600 dark:text-slate-300">
                  {t(locale, 'settings.translationDisplay')}
                </span>
                <select
                  value={state.settings.translationDisplay === 'hidden' ? 'hidden' : locale}
                  onChange={(e) =>
                    void updateSettings({ translationDisplay: e.target.value as TranslationDisplay })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-[#254E8A] focus:bg-white dark:focus:bg-[#131924] focus:outline-none dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-50 dark:focus:border-[#6EA3F2]"
                >
                  <option value={locale}>
                    {tr(locale, 'Show meanings (English)', '뜻 표시 (한국어)', 'Bedeutungen anzeigen (Deutsch)')}
                  </option>
                  <option value="hidden">{tr(locale, 'Hidden (Immersion)', '숨기기 (몰입 모드)', 'Ausgeblendet (Immersion)')}</option>
                </select>
              </label>

              <label className="block space-y-1 text-xs">
                <span className="font-medium text-slate-600 dark:text-slate-300">
                  {t(locale, 'settings.romanization')}
                </span>
                <select
                  value={state.settings.romanizationPreference}
                  onChange={(e) =>
                    void updateSettings({
                      romanizationPreference: e.target.value as RomanizationPreference,
                    })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-[#254E8A] focus:bg-white dark:focus:bg-[#131924] focus:outline-none dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-50 dark:focus:border-[#6EA3F2]"
                >
                  <option value="always">{tr(locale, 'Always', '항상 표시', 'Immer')}</option>
                  <option value="new_only">{tr(locale, 'New characters only', '새 글자만', 'Nur neue Zeichen')}</option>
                  <option value="on_demand">{tr(locale, 'On demand', '필요할 때만', 'Bei Bedarf')}</option>
                  <option value="after_reveal">{tr(locale, 'After reveal', '정답 확인 후', 'Nach dem Aufdecken')}</option>
                  <option value="hidden">{tr(locale, 'Hidden', '숨김', 'Ausgeblendet')}</option>
                </select>
              </label>

              {locale === 'ko' && (
                <label className="flex cursor-pointer items-center justify-between gap-3 text-xs">
                  <span className="text-slate-700 dark:text-slate-200">
                    {t(locale, 'settings.hangulCues')}
                  </span>
                  <input
                    type="checkbox"
                    checked={state.settings.showHangulCues}
                    onChange={(e) => void updateSettings({ showHangulCues: e.target.checked })}
                    className="h-4 w-4 accent-[#254E8A] dark:accent-[#6EA3F2]"
                  />
                </label>
              )}
            </section>

            {/* Curriculum & Scheduling */}
            <section className="app-card p-5 space-y-4">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-50">
                {t(locale, 'settings.sec.learning')}
              </h3>

              <label className="block space-y-1 text-xs">
                <span className="font-medium text-slate-600 dark:text-slate-300">
                  {t(locale, 'curriculum.pathLabel')}
                </span>
                <select
                  value={state.settings.preferredPath}
                  onChange={(e) =>
                    void updateSettings({ preferredPath: e.target.value as CurriculumPathId })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-[#254E8A] focus:bg-white dark:focus:bg-[#131924] focus:outline-none dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-50 dark:focus:border-[#6EA3F2]"
                >
                  <option value="hiragana-first">{t(locale, 'curriculum.path.hiraganaFirst')}</option>
                  <option value="katakana-first">{t(locale, 'curriculum.path.katakanaFirst')}</option>
                  <option value="parallel">{t(locale, 'curriculum.path.parallel')}</option>
                </select>
              </label>

              <div className="space-y-1.5">
                <div className="flex justify-between text-xs tabular-nums">
                  <span className="font-medium text-slate-600 dark:text-slate-300">
                    {t(locale, 'settings.desiredRetention')}
                  </span>
                  <span className="font-mono font-semibold text-[#254E8A] dark:text-[#6EA3F2]">
                    {Math.round(state.settings.desiredRetention * 100)}%
                  </span>
                </div>
                <input
                  type="range"
                  min={75}
                  max={97}
                  value={Math.round(state.settings.desiredRetention * 100)}
                  onChange={(e) =>
                    void updateSettings({ desiredRetention: Number(e.target.value) / 100 })
                  }
                  className="w-full accent-[#254E8A] dark:accent-[#6EA3F2]"
                />
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {t(locale, 'settings.retentionHint')}
                </p>
              </div>

              <label className="flex cursor-pointer items-center justify-between gap-3 text-xs">
                <span className="text-slate-700 dark:text-slate-200">
                  {t(locale, 'settings.includeHandwriting')}
                </span>
                <input
                  type="checkbox"
                  checked={state.settings.includeHandwriting}
                  onChange={(e) => void updateSettings({ includeHandwriting: e.target.checked })}
                  className="h-4 w-4 accent-[#254E8A] dark:accent-[#6EA3F2]"
                />
              </label>

              <label className="flex cursor-pointer items-center justify-between gap-3 text-xs">
                <span className="text-slate-700 dark:text-slate-200">
                  {t(locale, 'settings.enableTimed')}
                </span>
                <input
                  type="checkbox"
                  checked={state.settings.enableTimedActivities}
                  onChange={(e) => void updateSettings({ enableTimedActivities: e.target.checked })}
                  className="h-4 w-4 accent-[#254E8A] dark:accent-[#6EA3F2]"
                />
              </label>
            </section>

            {/* Appearance, Accessibility & Mascot */}
            <section className="app-card p-5 space-y-4">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-50">
                {t(locale, 'settings.sec.appearance')}
              </h3>


              <label className="block space-y-1 text-xs">
                <span className="font-medium text-slate-600 dark:text-slate-300">
                  {t(locale, 'settings.textSize')}
                </span>
                <select
                  value={state.settings.textSize}
                  onChange={(e) =>
                    void updateSettings({ textSize: e.target.value as TextSizePreference })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-[#254E8A] focus:bg-white dark:focus:bg-[#131924] focus:outline-none dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-50 dark:focus:border-[#6EA3F2]"
                >
                  <option value="normal">{tr(locale, 'Normal', '보통', 'Normal')}</option>
                  <option value="large">{tr(locale, 'Large', '크게', 'Groß')}</option>
                  <option value="xlarge">{tr(locale, 'Extra Large', '매우 크게', 'Sehr groß')}</option>
                </select>
              </label>

              <label className="block space-y-1 text-xs">
                <span className="font-medium text-slate-600 dark:text-slate-300">
                  {t(locale, 'settings.mascotMode')}
                </span>
                <select
                  value={state.settings.mascotMode}
                  onChange={(e) =>
                    void updateSettings({
                      mascotMode: e.target.value as 'full' | 'reduced' | 'disabled',
                    })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-[#254E8A] focus:bg-white dark:focus:bg-[#131924] focus:outline-none dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-50 dark:focus:border-[#6EA3F2]"
                >
                  <option value="full">{tr(locale, 'Full (Gentle Animation)', '전체 (부드러운 애니메이션)', 'Vollständig (Sanfte Animation)')}</option>
                  <option value="reduced">{tr(locale, 'Reduced (Static)', '축소 (정적)', 'Reduziert (Statisch)')}</option>
                  <option value="disabled">{tr(locale, 'Disabled (Minimalist)', '끄기 (미니멀)', 'Deaktiviert (Minimalistisch)')}</option>
                </select>
              </label>

              <label className="flex cursor-pointer items-center justify-between gap-3 text-xs">
                <span className="text-slate-700 dark:text-slate-200">
                  {t(locale, 'settings.reducedMotion')}
                </span>
                <input
                  type="checkbox"
                  checked={state.settings.reducedMotion}
                  onChange={(e) => void updateSettings({ reducedMotion: e.target.checked })}
                  className="h-4 w-4 accent-[#254E8A] dark:accent-[#6EA3F2]"
                />
              </label>

              <label className="flex cursor-pointer items-center justify-between gap-3 text-xs">
                <span className="text-slate-700 dark:text-slate-200">
                  {t(locale, 'settings.gamification')}
                </span>
                <input
                  type="checkbox"
                  checked={state.settings.gamificationEnabled}
                  onChange={(e) => void updateSettings({ gamificationEnabled: e.target.checked })}
                  className="h-4 w-4 accent-[#254E8A] dark:accent-[#6EA3F2]"
                />
              </label>
            </section>

            {/* Audio & PWA Install */}
            <section className="app-card p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-50">
                  {t(locale, 'settings.sec.audio')}
                </h3>
                <button
                  type="button"
                  onClick={refreshAudioCapabilities}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#254E8A] hover:underline dark:text-[#6EA3F2]"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  {tr(locale, 'Refresh Voices', '음성 새로고침', 'Stimmen aktualisieren')}
                </button>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300">
                {audioCapabilities.hasJapaneseVoice
                  ? `${tr(locale, 'Japanese voice available', '기기 일본어 음성 사용 가능', 'Japanische Gerätestimme verfügbar')} (${audioCapabilities.japaneseVoices.length})`
                  : t(locale, 'session.audioUnavailable')}
              </p>

              {audioCapabilities.japaneseVoices.length > 0 && (
                <select
                  value={state.settings.preferredVoiceUri}
                  onChange={(e) => void updateSettings({ preferredVoiceUri: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-[#254E8A] focus:bg-white dark:focus:bg-[#131924] focus:outline-none dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-50 dark:focus:border-[#6EA3F2]"
                >
                  <option value="">{tr(locale, 'Auto-select best ja-JP voice', '자동 선택 (기본 ja-JP)', 'Beste ja-JP-Stimme automatisch wählen')}</option>
                  {audioCapabilities.japaneseVoices.map((v) => (
                    <option key={v.voiceURI} value={v.voiceURI}>
                      {v.name} ({v.lang})
                    </option>
                  ))}
                </select>
              )}

              <div className="space-y-1">
                <div className="flex justify-between text-xs tabular-nums">
                  <span className="text-slate-600 dark:text-slate-300">
                    {tr(locale, 'Speech Speed', '재생 속도', 'Sprechgeschwindigkeit')}
                  </span>
                  <span className="font-mono font-semibold text-slate-900 dark:text-slate-50">
                    {state.settings.audioSpeed.toFixed(2)}×
                  </span>
                </div>
                <input
                  type="range"
                  min={70}
                  max={110}
                  step={5}
                  value={Math.round(state.settings.audioSpeed * 100)}
                  onChange={(e) => void updateSettings({ audioSpeed: Number(e.target.value) / 100 })}
                  aria-label={tr(locale, 'Speech Speed', '재생 속도', 'Sprechgeschwindigkeit')}
                  className="w-full accent-[#254E8A] dark:accent-[#6EA3F2]"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs tabular-nums">
                  <span className="text-slate-600 dark:text-slate-300">
                    {tr(locale, 'Audio Volume', '음성 볼륨', 'Lautstärke')}
                  </span>
                  <span className="font-mono font-semibold text-slate-900 dark:text-slate-50">
                    {Math.round(state.settings.audioVolume * 100)}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={Math.round(state.settings.audioVolume * 100)}
                  onChange={(e) => void updateSettings({ audioVolume: Number(e.target.value) / 100 })}
                  aria-label={tr(locale, 'Audio Volume', '음성 볼륨', 'Lautstärke')}
                  className="w-full accent-[#254E8A] dark:accent-[#6EA3F2]"
                />
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => playAudio('あいうえお')}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-[#254E8A] hover:bg-[#EFF5FF] hover:text-[#254E8A] dark:border-slate-700 dark:bg-[#1A2232] dark:text-slate-200 dark:hover:border-[#6EA3F2] dark:hover:text-[#6EA3F2]"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  {tr(locale, 'Test Audio (あいうえお)', '음성 테스트 (あいうえお)', 'Audio testen (あいうえお)')}
                </button>
              </div>

              <div className="border-t border-slate-100 pt-4 dark:border-slate-800">
                <p className="mb-2 text-xs font-semibold text-slate-900 dark:text-slate-50">
                  {tr(locale, 'Offline App', '오프라인 앱 설치', 'Offline-App')}
                </p>
                <PWAInstallButton />
              </div>
            </section>
          </div>

          {/* Companion App URLs & Deep-Links */}
          <section className="app-card p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-50">
                {t(locale, 'settings.sec.ecosystem')}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    void updateCompanionConfig({
                      kotobaBaseUrl: 'https://japanese.thiepn.dev/kotoba',
                      bunshouBaseUrl: 'https://japanese.thiepn.dev/bunshou',
                    })
                  }
                  className="rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 transition-colors hover:border-[#254E8A] hover:text-slate-900 dark:border-slate-700 dark:bg-[#1A2232] dark:text-slate-200 dark:hover:border-[#6EA3F2]"
                >
                  {tr(locale, 'Production URLs', '프로덕션 URL', 'Produktions-URLs')}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    void updateCompanionConfig({
                      kotobaBaseUrl: '/kotoba',
                      bunshouBaseUrl: '/bunshou',
                    })
                  }
                  className="rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 transition-colors hover:border-[#254E8A] hover:text-slate-900 dark:border-slate-700 dark:bg-[#1A2232] dark:text-slate-200 dark:hover:border-[#6EA3F2]"
                >
                  {tr(locale, 'Same-Origin (/kotoba)', '상대 경로 (/kotoba)', 'Relativer Pfad (/kotoba)')}
                </button>
                <button
                  type="button"
                  onClick={() => void updateCompanionConfig({ ...DEFAULT_COMPANION_CONFIG })}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-2.5 py-1.5 text-[11px] font-medium text-slate-500 transition-colors hover:text-slate-900 dark:border-slate-700 dark:text-slate-400 dark:hover:text-slate-50"
                >
                  <RotateCcw className="h-3 w-3" />
                  {tr(locale, 'Reset', '기본값', 'Zurücksetzen')}
                </button>
              </div>
            </div>

            <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2">
              <div className="min-w-0 space-y-1.5">
                <label
                  htmlFor="setting-kotoba-url"
                  className="block text-xs font-semibold text-slate-900 dark:text-slate-50"
                >
                  Kotoba (<span lang="ja" className="text-[#D14334] dark:text-[#F27B6D]">言葉</span>) {tr(locale, 'Base URL', '기본 URL', 'Basis-URL')}
                </label>
                <input
                  id="setting-kotoba-url"
                  type="text"
                  value={kotobaUrlDraft}
                  onChange={(e) => handleKotobaUrlChange(e.target.value)}
                  onBlur={flushKotobaUrl}
                  aria-invalid={kotobaUrlInvalid || undefined}
                  placeholder={tr(locale, 'https://japanese.thiepn.dev/kotoba or /kotoba', 'https://japanese.thiepn.dev/kotoba 또는 /kotoba', 'https://japanese.thiepn.dev/kotoba oder /kotoba')}
                  className={`min-w-0 w-full rounded-xl border bg-slate-50 px-3 py-2 font-mono text-xs text-slate-900 focus:bg-white dark:focus:bg-[#131924] focus:outline-none dark:bg-[#1A2232] dark:text-slate-50 ${
                    kotobaUrlInvalid
                      ? 'border-[#D14334] focus:border-[#D14334] dark:border-[#F27B6D] dark:focus:border-[#F27B6D]'
                      : 'border-slate-200 focus:border-[#D14334] dark:border-slate-700/80 dark:focus:border-[#F27B6D]'
                  }`}
                />
                {kotobaUrlInvalid ? (
                  <p role="alert" className="text-[11px] font-medium text-[#D14334] dark:text-[#F27B6D]">
                    {tr(
                      locale,
                      'Invalid URL — use https://, http://, or a /path. Falling back to default.',
                      '올바르지 않은 URL입니다 — https://, http:// 또는 /경로를 입력하세요. 기본값으로 대체됩니다.',
                      'Ungültige URL — verwende https://, http:// oder /pfad. Standard-URL wird genutzt.'
                    )}
                  </p>
                ) : (
                  <p className="break-all font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    {tr(locale, 'Resolved:', '실제 연결:', 'Aufgelöst:')}{' '}
                    {resolveCompanionBaseUrl('kotoba', companionConfig)}
                  </p>
                )}
              </div>

              <div className="min-w-0 space-y-1.5">
                <label
                  htmlFor="setting-bunshou-url"
                  className="block text-xs font-semibold text-slate-900 dark:text-slate-50"
                >
                  Bunshō (<span lang="ja" className="text-[#1F7A54] dark:text-[#4FD19B]">文章</span>) {tr(locale, 'Base URL', '기본 URL', 'Basis-URL')}
                </label>
                <input
                  id="setting-bunshou-url"
                  type="text"
                  value={bunshouUrlDraft}
                  onChange={(e) => handleBunshouUrlChange(e.target.value)}
                  onBlur={flushBunshouUrl}
                  aria-invalid={bunshouUrlInvalid || undefined}
                  placeholder={tr(locale, 'https://japanese.thiepn.dev/bunshou or /bunshou', 'https://japanese.thiepn.dev/bunshou 또는 /bunshou', 'https://japanese.thiepn.dev/bunshou oder /bunshou')}
                  className={`min-w-0 w-full rounded-xl border bg-slate-50 px-3 py-2 font-mono text-xs text-slate-900 focus:bg-white dark:focus:bg-[#131924] focus:outline-none dark:bg-[#1A2232] dark:text-slate-50 ${
                    bunshouUrlInvalid
                      ? 'border-[#D14334] focus:border-[#D14334] dark:border-[#F27B6D] dark:focus:border-[#F27B6D]'
                      : 'border-slate-200 focus:border-[#1F7A54] dark:border-slate-700/80 dark:focus:border-[#4FD19B]'
                  }`}
                />
                {bunshouUrlInvalid ? (
                  <p role="alert" className="text-[11px] font-medium text-[#D14334] dark:text-[#F27B6D]">
                    {tr(
                      locale,
                      'Invalid URL — use https://, http://, or a /path. Falling back to default.',
                      '올바르지 않은 URL입니다 — https://, http:// 또는 /경로를 입력하세요. 기본값으로 대체됩니다.',
                      'Ungültige URL — verwende https://, http:// oder /pfad. Standard-URL wird genutzt.'
                    )}
                  </p>
                ) : (
                  <p className="break-all font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    {tr(locale, 'Resolved:', '실제 연결:', 'Aufgelöst:')}{' '}
                    {resolveCompanionBaseUrl('bunshou', companionConfig)}
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-slate-900 dark:text-slate-50">
                  {tr(locale, 'Open Links In:', '앱 열기 방식:', 'Links öffnen:')}
                </span>
                {(
                  [
                    { id: 'same_tab', en: 'Same Tab', ko: '같은 탭', de: 'Gleicher Tab' },
                    { id: 'new_tab', en: 'New Tab', ko: '새 탭', de: 'Neuer Tab' },
                  ] as { id: CompanionOpenMode; en: string; ko: string; de: string }[]
                ).map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => void updateCompanionConfig({ openMode: mode.id })}
                    className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      companionConfig.openMode === mode.id
                        ? 'border-[#254E8A] bg-[#254E8A] text-white dark:border-[#6EA3F2] dark:bg-[#6EA3F2] dark:text-[#0B0F17]'
                        : 'border-slate-200 bg-slate-50 text-slate-600 hover:text-slate-900 dark:border-slate-700 dark:bg-[#1A2232] dark:text-slate-300 dark:hover:text-slate-50'
                    }`}
                  >
                    {tr(locale, mode.en, mode.ko, mode.de)}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setShowDeepLinkPaths((v) => !v)}
                className="text-xs font-semibold text-[#254E8A] hover:underline dark:text-[#6EA3F2]"
              >
                {showDeepLinkPaths
                  ? tr(locale, 'Hide Deep-Link Subpaths', '딥링크 하위 경로 숨기기', 'Deep-Link-Pfade ausblenden')
                  : tr(locale, 'Edit Deep-Link Subpaths', '딥링크 하위 경로 편집', 'Deep-Link-Pfade bearbeiten')}
              </button>
            </div>

            {showDeepLinkPaths && (
              <div className="grid gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-2 dark:border-slate-800 dark:bg-[#1A2232]">
                <div className="space-y-2.5">
                  <p className="text-xs font-semibold text-[#D14334] dark:text-[#F27B6D]">
                    {tr(locale, 'Kotoba Subpaths', 'Kotoba 하위 경로', 'Kotoba-Unterpfade')}
                  </p>
                  {(
                    [
                      ['vocabulary', tr(locale, 'Vocabulary', '어휘', 'Vokabeln')],
                      ['kanji', tr(locale, 'Kanji', '한자', 'Kanji')],
                      ['dictionary', tr(locale, 'Dictionary', '사전', 'Wörterbuch')],
                      ['hanja', tr(locale, 'Hanja', '한자 브리지', 'Hanja')],
                      ['dictionaryQueryParam', tr(locale, 'Query Param', '검색 파라미터', 'Suchparameter')],
                    ] as const
                  ).map(([field, label]) => (
                    <div key={field} className="grid grid-cols-[96px_1fr] items-center gap-2">
                      <label className="text-[11px] text-slate-600 dark:text-slate-300">{label}</label>
                      <input
                        type="text"
                        value={companionConfig.deepLinks.kotoba[field]}
                        onChange={(e) =>
                          void updateCompanionConfig({
                            deepLinks: {
                              ...companionConfig.deepLinks,
                              kotoba: {
                                ...companionConfig.deepLinks.kotoba,
                                [field]: e.target.value,
                              },
                            },
                          })
                        }
                        className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-mono text-xs text-slate-900 dark:border-slate-700 dark:bg-[#131924] dark:text-slate-50"
                      />
                    </div>
                  ))}
                </div>

                <div className="space-y-2.5">
                  <p className="text-xs font-semibold text-[#1F7A54] dark:text-[#4FD19B]">
                    {tr(locale, 'Bunshō Subpaths', 'Bunshō 하위 경로', 'Bunshō-Unterpfade')}
                  </p>
                  {(
                    [
                      ['grammar', tr(locale, 'Grammar', '문법', 'Grammatik')],
                      ['sentences', tr(locale, 'Sentences', '문장', 'Sätze')],
                      ['dialogues', tr(locale, 'Dialogues', '대화', 'Dialoge')],
                      ['reading', tr(locale, 'Reading', '독해', 'Lesen')],
                      ['searchQueryParam', tr(locale, 'Query Param', '검색 파라미터', 'Suchparameter')],
                    ] as const
                  ).map(([field, label]) => (
                    <div key={field} className="grid grid-cols-[96px_1fr] items-center gap-2">
                      <label className="text-[11px] text-slate-600 dark:text-slate-300">{label}</label>
                      <input
                        type="text"
                        value={companionConfig.deepLinks.bunshou[field]}
                        onChange={(e) =>
                          void updateCompanionConfig({
                            deepLinks: {
                              ...companionConfig.deepLinks,
                              bunshou: {
                                ...companionConfig.deepLinks.bunshou,
                                [field]: e.target.value,
                              },
                            },
                          })
                        }
                        className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-mono text-xs text-slate-900 dark:border-slate-700 dark:bg-[#131924] dark:text-slate-50"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* Backup, Restore & Reset */}
          <section className="app-card p-5 sm:p-6 space-y-5">
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-50">
              {t(locale, 'settings.sec.data')}
            </h3>

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={handleExportBackup}
                className="inline-flex items-center gap-2 rounded-xl bg-[#254E8A] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1D3F73] dark:bg-[#6EA3F2] dark:text-[#0B0F17] dark:hover:bg-[#86B4F6]"
              >
                <Download className="h-4 w-4" />
                {t(locale, 'settings.exportBackup')}
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-900 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-[#1A2232] dark:text-slate-50 dark:hover:bg-slate-800"
              >
                <Upload className="h-4 w-4" />
                {t(locale, 'settings.importBackup')}
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                onChange={(e) => void handleSelectBackupFile(e)}
                className="hidden"
              />

              <button
                type="button"
                onClick={async () => {
                  const granted = await requestPersistentStorage();
                  const info = await getStorageInfo();
                  setStorageInfo({ ...info, persisted: granted || info.persisted });
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-medium text-slate-600 transition-colors hover:border-[#254E8A] hover:text-slate-900 dark:border-slate-700 dark:bg-[#1A2232] dark:text-slate-300 dark:hover:border-[#6EA3F2] dark:hover:text-slate-50"
              >
                <HardDrive className="h-4 w-4" />
                {t(locale, 'settings.requestPersist')}
              </button>
            </div>

            {/* Unified THIEPN Japanese Pre-Convergence Migration Export */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 space-y-3 dark:border-slate-800 dark:bg-[#1A2232]/70">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0 max-w-xl space-y-1">
                  <p className="text-xs font-bold text-slate-900 dark:text-slate-50">
                    {tr(
                      locale,
                      'Unified Migration Package (Contract v2.0)',
                      '통합 앱 마이그레이션 패키지 (규격 v2.0)',
                      'Einheitliches Migrationspaket (Vertrag v2.0)'
                    )}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {tr(
                      locale,
                      'Exports all learner-owned records, raw FSRS-6 memory states, interoperable review & evidence envelopes, custom flashcard decks, workspace items, and recording inventory for future Unified THIEPN Japanese import.',
                      '모든 학습 기록, 원본 FSRS-6 기억 상태, 호환 복습·증거 봉투, 맞춤 플래시카드 덱, 워크스페이스, 녹음 목록을 향후 통합 THIEPN Japanese 이전용으로 내보냅니다.',
                      'Exportiert alle Lerndaten, FSRS-6-Rohzustände, kompatible Review- & Nachweis-Umschläge, eigene Karteikarten-Decks und Aufnahme-Inventar für den künftigen Import in Unified THIEPN Japanese.'
                    )}
                  </p>
                </div>
                <button
                  type="button"
                  disabled={exportingMigration}
                  onClick={() => void handleExportMigrationPackage()}
                  className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#254E8A] bg-white px-3.5 py-2 text-xs font-semibold text-[#254E8A] transition-colors hover:bg-[#EFF5FF] disabled:opacity-50 dark:border-[#6EA3F2] dark:bg-[#131924] dark:text-[#6EA3F2] dark:hover:bg-[#6EA3F2]/10"
                >
                  <Download className="h-3.5 w-3.5" />
                  {exportingMigration
                    ? tr(locale, 'Preparing…', '준비 중…', 'Wird erstellt…')
                    : tr(
                        locale,
                        'Export Migration Package',
                        '마이그레이션 패키지 내보내기',
                        'Migrationspaket exportieren'
                      )}
                </button>
              </div>
              {recordings.length > 0 && (
                <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-slate-700 dark:text-slate-200">
                  <input
                    type="checkbox"
                    checked={includeRecordingsInMigration}
                    onChange={(e) => setIncludeRecordingsInMigration(e.target.checked)}
                    className="h-3.5 w-3.5 rounded accent-[#254E8A]"
                  />
                  <span>
                    {tr(
                      locale,
                      `Embed ${recordings.length} local voice recording(s) inside export (base64)`,
                      `로컬 음성 녹음 ${recordings.length}개도 파일에 함께 포함 (base64)`,
                      `${recordings.length} lokale Sprachaufnahme(n) im Export einbetten (Base64)`
                    )}
                  </span>
                </label>
              )}
            </div>

            <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
              {tr(locale, 'Storage:', '저장소:', 'Speicher:')} {state.storageStatus}
              {storageInfo.persisted !== null
                ? ` · ${tr(locale, 'Persistent:', '영구 보관:', 'Dauerhaft:')} ${
                    storageInfo.persisted
                      ? tr(locale, 'Yes', '허용됨', 'Aktiv')
                      : tr(locale, 'Not granted', '미허용', 'Nicht erteilt')
                  }`
                : ''}
              {storageInfo.usageBytes !== null
                ? ` · ${tr(locale, 'Used:', '사용량:', 'Belegt:')} ${(storageInfo.usageBytes / 1024).toFixed(1)} KB`
                : ''}
            </p>

            {backupStatusMsg && (
              <p className="text-xs font-semibold text-[#1F7A54] dark:text-[#4FD19B]">{backupStatusMsg}</p>
            )}

            {backupCheck && (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3 dark:border-slate-800 dark:bg-[#1A2232]">
                {!backupCheck.ok ? (
                  <p className="text-xs font-semibold text-[#D14334] dark:text-[#F27B6D]">
                    {backupCheck.error}
                  </p>
                ) : (
                  <>
                    <p className="text-xs font-semibold text-[#1F7A54] dark:text-[#4FD19B]">
                      {tr(locale, 'Valid backup verified', '유효한 백업 파일 확인 완료', 'Gültiges Backup geprüft')}
                    </p>
                    {backupCheck.preview && (
                      <p className="font-mono text-[11px] text-slate-600 dark:text-slate-300 tabular-nums">
                        {tr(locale, 'Exported', '내보낸 날짜', 'Exportiert')}{' '}
                        {backupCheck.preview.exportedAt.slice(0, 10)} ·{' '}
                        {backupCheck.preview.targetsCount} {tr(locale, 'targets', '학습 카드', 'Karten')} ·{' '}
                        {backupCheck.preview.reviewEventsCount} {tr(locale, 'reviews', '복습 기록', 'Wiederholungen')} ·{' '}
                        {backupCheck.preview.sessionsCount} {tr(locale, 'sessions', '세션', 'Sitzungen')}
                      </p>
                    )}
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={async () => {
                          await importBackup(backupCheck.envelope!, 'merge');
                          setBackupCheck(null);
                          setBackupStatusMsg(
                            tr(
                              locale,
                              'Backup merged.',
                              '병합 복원이 완료되었습니다.',
                              'Backup zusammengeführt.'
                            )
                          );
                        }}
                        className="rounded-xl bg-[#1F7A54] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#186344] dark:bg-[#4FD19B] dark:text-[#0B0F17] dark:hover:bg-[#6ADBAE]"
                      >
                        {t(locale, 'settings.importMerge')}
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          await importBackup(backupCheck.envelope!, 'replace');
                          setBackupCheck(null);
                          setBackupStatusMsg(
                            tr(
                              locale,
                              'Data replaced from backup.',
                              '현재 데이터를 백업 파일로 교체했습니다.',
                              'Daten aus Backup wiederhergestellt.'
                            )
                          );
                        }}
                        className="rounded-xl border border-[#D14334] px-3.5 py-2 text-xs font-semibold text-[#D14334] transition-colors hover:bg-[#FEF2F2] dark:border-[#F27B6D] dark:text-[#F27B6D] dark:hover:bg-[#F27B6D]/15"
                      >
                        {t(locale, 'settings.importReplace')}
                      </button>
                      <button
                        type="button"
                        onClick={() => setBackupCheck(null)}
                        className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                      >
                        {t(locale, 'common.cancel')}
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Selective & Complete Reset */}
            <div className="border-t border-slate-100 pt-4 space-y-3 dark:border-slate-800">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmReset('reviews')}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 transition-colors hover:border-[#D14334] hover:text-[#D14334] dark:border-slate-700 dark:text-slate-300 dark:hover:border-[#F27B6D] dark:hover:text-[#F27B6D]"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  {t(locale, 'settings.resetReviews')}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset('games')}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 transition-colors hover:border-[#D14334] hover:text-[#D14334] dark:border-slate-700 dark:text-slate-300 dark:hover:border-[#F27B6D] dark:hover:text-[#F27B6D]"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  {t(locale, 'settings.resetGames')}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset('all')}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#D14334]/40 px-3 py-2 text-xs font-semibold text-[#D14334] transition-colors hover:bg-[#FEF2F2] dark:border-[#F27B6D]/40 dark:text-[#F27B6D] dark:hover:bg-[#F27B6D]/15"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  {t(locale, 'settings.resetAll')}
                </button>
              </div>

              {confirmReset && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#D14334]/30 bg-[#FEF2F2] p-3.5 text-xs dark:border-[#F27B6D]/30 dark:bg-[#F27B6D]/10">
                  <span className="font-medium text-[#991B1B] dark:text-[#FCA5A5]">
                    {(() => {
                      const scopeLabel =
                        confirmReset === 'reviews'
                          ? tr(locale, 'review schedule', '복습 일정', 'Wiederholungsplan')
                          : confirmReset === 'games'
                            ? tr(locale, 'game history', '게임 기록', 'Spielverlauf')
                            : tr(locale, 'all local data', '모든 로컬 데이터', 'alle lokalen Daten');
                      return tr(
                        locale,
                        `Confirm resetting ${scopeLabel}? Exporting a backup first is recommended.`,
                        `${scopeLabel}을(를) 초기화하시겠습니까? 먼저 백업을 저장하는 것을 권장합니다.`,
                        `Zurücksetzen (${scopeLabel}) bestätigen? Ein vorheriges Backup wird empfohlen.`
                      );
                    })()}
                  </span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={async () => {
                        await resetDataScope(confirmReset);
                        setConfirmReset(null);
                      }}
                      className="rounded-xl bg-[#D14334] px-3 py-1.5 font-semibold text-white transition-colors hover:bg-[#B63527] dark:bg-[#F27B6D] dark:text-[#0B0F17]"
                    >
                      {t(locale, 'common.reset')}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(null)}
                      className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-[#131924] dark:text-slate-200"
                    >
                      {t(locale, 'common.cancel')}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Expandable About & Open-Source Attribution */}
          <section className="app-card px-5 py-4">
            <button
              type="button"
              onClick={() => setShowAboutSources((v) => !v)}
              aria-expanded={showAboutSources}
              className="flex w-full items-center justify-between gap-2 text-left"
            >
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#1F7A54] dark:text-[#4FD19B]" />
                <span className="text-sm font-bold text-slate-900 dark:text-slate-50">
                  {t(locale, 'settings.sourcesTitle')}
                </span>
              </div>
              {showAboutSources ? (
                <ChevronUp className="h-4 w-4 text-slate-400" />
              ) : (
                <ChevronDown className="h-4 w-4 text-slate-400" />
              )}
            </button>

            {showAboutSources && (
              <div className="mt-4 space-y-4 border-t border-slate-100 pt-4 dark:border-slate-800">
                <div className="grid gap-2 text-xs font-mono text-slate-600 sm:grid-cols-3 dark:text-slate-300 tabular-nums">
                  <div>
                    {tr(locale, 'Core Kana', '핵심 가나', 'Kern-Kana')}: {validationReport.inventoryCounts.totalCoreUnits} (46+46+50+66)
                  </div>
                  <div>
                    {tr(locale, 'Extended Katakana', '확장 가타카나', 'Erweiterte Katakana')}: {validationReport.inventoryCounts.totalExtendedKatakana}
                  </div>
                  <div>
                    {tr(locale, 'Stroke Guides', '획순 가이드', 'Strichfolgen')}: {validationReport.inventoryCounts.kanjiVgCovered}/161
                  </div>
                  <div>
                    {tr(locale, 'Hiragana Words', '히라가나 단어', 'Hiragana-Wörter')}: {validationReport.corpusCounts.uniqueHiraganaWords}
                  </div>
                  <div>
                    {tr(locale, 'Katakana Words', '가타카나 단어', 'Katakana-Wörter')}: {validationReport.corpusCounts.uniqueKatakanaWords}
                  </div>
                  <div>
                    {tr(locale, 'Reading Corpus', '읽기 예문', 'Lesekorpus')}:{' '}
                    {validationReport.corpusCounts.pronunciationExamples +
                      validationReport.corpusCounts.shortExpressions +
                      validationReport.corpusCounts.mixedReadings +
                      validationReport.corpusCounts.practicalChallenges}{' '}
                    {tr(locale, 'items', '항목', 'Einträge')}
                  </div>
                </div>

                <div className="divide-y divide-slate-100 border-t border-slate-100 pt-2 dark:divide-slate-800 dark:border-slate-800">
                  {THIRD_PARTY_SOURCES.map((src) => (
                    <div key={src.name} className="py-2.5 text-xs">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <a
                          href={src.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-[#254E8A] hover:underline dark:text-[#6EA3F2]"
                        >
                          {src.name}
                        </a>
                        <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                          {src.license}
                        </span>
                      </div>
                      <p className="mt-1 text-slate-600 dark:text-slate-300">{pickLocalized(locale, src.usage)}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
};
