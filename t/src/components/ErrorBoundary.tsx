import React from 'react';
import { Download, RotateCcw, ShieldAlert } from 'lucide-react';
import { createPortableBackup } from '../services/backup';
import { loadLearnerState } from '../services/storage';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
  exportStatus: 'idle' | 'done' | 'failed';
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = {
      hasError: false,
      errorMessage: '',
      exportStatus: 'idle',
    };
  }

  static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
    return {
      hasError: true,
      errorMessage: error?.message || 'Unexpected application error.',
    };
  }

  componentDidCatch(error: Error) {
    // Keep error visible to developer tools without leaking stack traces in the UI
    console.error('[THIEPN Japanese ErrorBoundary]', error);
  }

  private handleEmergencyBackup = async () => {
    try {
      const backup = window.japaneseHost?await window.japaneseHost.backup():createPortableBackup(await loadLearnerState());
      const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `thiepn-japanese-recovery-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      this.setState({ exportStatus: 'done' });
    } catch {
      this.setState({ exportStatus: 'failed' });
    }
  };

  private handleReload = () => {
    window.location.reload();
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const lang = typeof document !== 'undefined' ? document.documentElement.lang : 'en';
    const copy =
      lang === 'ko'
        ? {
            title: '화면을 불러오는 중 문제가 발생했습니다',
            body: '로컬 학습 데이터는 브라우저에 안전하게 보존되어 있습니다. 아래 버튼으로 앱을 다시 불러오거나 JSON 백업을 내려받을 수 있습니다.',
            reload: '앱 다시 불러오기',
            exportBtn: '로컬 백업 내보내기 (JSON)',
            exported: '복구 백업 파일을 내려받았습니다.',
            exportFailed: '백업 내보내기에 실패했습니다.',
          }
        : lang === 'de'
          ? {
              title: 'Beim Laden dieser Ansicht ist ein Fehler aufgetreten',
              body: 'Deine lokalen Lerndaten sind sicher im Browser gespeichert. Lade die App neu oder exportiere zuerst ein JSON-Backup.',
              reload: 'App neu laden',
              exportBtn: 'Lokales Backup exportieren (JSON)',
              exported: 'Wiederherstellungs-Backup heruntergeladen.',
              exportFailed: 'Backup konnte nicht exportiert werden.',
            }
          : {
              title: 'Something went wrong while rendering this view',
              body: 'Your local study progress is still safely stored in this browser. You can reload the app or export a JSON backup right now.',
              reload: 'Reload App',
              exportBtn: 'Export Local Backup (JSON)',
              exported: 'Recovery backup file downloaded.',
              exportFailed: 'Could not export backup.',
            };

    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC] p-6 text-slate-900 dark:bg-[#0B0F17] dark:text-slate-50">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 shadow-lg dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-rose-50 text-rose-600 dark:bg-rose-950/40 dark:text-rose-400">
            <ShieldAlert className="h-6 w-6" />
          </div>
          <h1 className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white">
            {copy.title}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {copy.body}
          </p>

          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
            <button
              type="button"
              onClick={this.handleReload}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#254E8A] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1E3F73]"
            >
              <RotateCcw className="h-4 w-4" />
              {copy.reload}
            </button>
            <button
              type="button"
              onClick={this.handleEmergencyBackup}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <Download className="h-4 w-4" />
              {copy.exportBtn}
            </button>
          </div>

          {this.state.exportStatus === 'done' && (
            <p className="mt-3 text-xs font-medium text-emerald-600 dark:text-emerald-400">
              {copy.exported}
            </p>
          )}
          {this.state.exportStatus === 'failed' && (
            <p className="mt-3 text-xs font-medium text-rose-600 dark:text-rose-400">
              {copy.exportFailed}
            </p>
          )}
        </div>
      </div>
    );
  }
}
