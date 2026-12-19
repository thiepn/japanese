import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Info, RotateCcw, X } from 'lucide-react';
import { UiLanguage } from '../types/curriculum';
import { t3 } from '../utils/i18n';

export type ToastTone = 'neutral' | 'success' | 'warning';

export interface ToastAction {
  label: string;
  onAction: () => void;
}

export interface ShowToastOptions {
  message: string;
  tone?: ToastTone;
  durationMs?: number;
  undo?: () => void;
  undoLabel?: string;
  action?: ToastAction;
  dedupeKey?: string;
}

interface ActiveToast {
  id: string;
  message: string;
  tone: ToastTone;
  durationMs: number;
  action?: ToastAction;
  dedupeKey?: string;
}

export interface ToastContextValue {
  showToast: (options: ShowToastOptions) => string;
  dismissToast: (id: string) => void;
  clearToasts: () => void;
}

const ToastContext = createContext<ToastContextValue>({
  showToast: () => '',
  dismissToast: () => undefined,
  clearToasts: () => undefined,
});

const MAX_VISIBLE_TOASTS = 2;
const DEFAULT_DURATION_MS = 4500;

interface ToastProviderProps {
  uiLanguage: UiLanguage;
  hasMobileBottomNav?: boolean;
  controllerRef?: React.MutableRefObject<ToastContextValue | null>;
  children: React.ReactNode;
}

export const ToastProvider: React.FC<ToastProviderProps> = ({
  uiLanguage,
  hasMobileBottomNav = true,
  controllerRef,
  children,
}) => {
  const [toasts, setToasts] = useState<ActiveToast[]>([]);
  const timersRef = useRef<Map<string, number>>(new Map());
  const pausedRef = useRef<Set<string>>(new Set());

  const clearTimer = useCallback((id: string) => {
    const existing = timersRef.current.get(id);
    if (existing !== undefined) {
      window.clearTimeout(existing);
      timersRef.current.delete(id);
    }
  }, []);

  const dismissToast = useCallback(
    (id: string) => {
      clearTimer(id);
      pausedRef.current.delete(id);
      setToasts((prev) => prev.filter((item) => item.id !== id));
    },
    [clearTimer]
  );

  const scheduleDismiss = useCallback(
    (id: string, durationMs: number) => {
      if (typeof window === 'undefined' || durationMs <= 0) return;
      clearTimer(id);
      const timerId = window.setTimeout(() => {
        if (!pausedRef.current.has(id)) {
          dismissToast(id);
        }
      }, durationMs);
      timersRef.current.set(id, timerId);
    },
    [clearTimer, dismissToast]
  );

  const clearToasts = useCallback(() => {
    for (const id of Array.from(timersRef.current.keys())) {
      clearTimer(id);
    }
    pausedRef.current.clear();
    setToasts([]);
  }, [clearTimer]);

  const showToast = useCallback(
    (options: ShowToastOptions): string => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      const durationMs = options.durationMs ?? DEFAULT_DURATION_MS;
      const tone: ToastTone = options.tone ?? 'neutral';

      const action: ToastAction | undefined = options.action
        ? options.action
        : options.undo
          ? {
              label:
                options.undoLabel ??
                t3(uiLanguage, 'Undo', '실행 취소', 'Rückgängig'),
              onAction: options.undo,
            }
          : undefined;

      const nextToast: ActiveToast = {
        id,
        message: options.message,
        tone,
        durationMs,
        action,
        dedupeKey: options.dedupeKey,
      };

      setToasts((prev) => {
        const filtered = options.dedupeKey
          ? prev.filter((item) => {
              if (item.dedupeKey === options.dedupeKey) {
                clearTimer(item.id);
                pausedRef.current.delete(item.id);
                return false;
              }
              return true;
            })
          : prev;

        const trimmed =
          filtered.length >= MAX_VISIBLE_TOASTS
            ? filtered.slice(filtered.length - (MAX_VISIBLE_TOASTS - 1))
            : filtered;

        // Clear timers and pause flags for evicted items
        for (const item of filtered) {
          if (!trimmed.some((kept) => kept.id === item.id)) {
            clearTimer(item.id);
            pausedRef.current.delete(item.id);
          }
        }

        return [...trimmed, nextToast];
      });

      scheduleDismiss(id, durationMs);
      return id;
    },
    [clearTimer, scheduleDismiss, uiLanguage]
  );

  useEffect(() => {
    return () => {
      for (const timerId of timersRef.current.values()) {
        window.clearTimeout(timerId);
      }
      timersRef.current.clear();
    };
  }, []);

  const value = useMemo<ToastContextValue>(
    () => ({
      showToast,
      dismissToast,
      clearToasts,
    }),
    [showToast, dismissToast, clearToasts]
  );

  if (controllerRef) {
    controllerRef.current = value;
  }

  return (
    <ToastContext.Provider value={value}>
      {children}

      {/* Accessible Global Toast & Inline Undo Viewport */}
      {toasts.length > 0 && (
        <div
          aria-live="polite"
          aria-atomic="false"
          data-testid="global-toast-region"
          className={`fixed z-50 right-4 left-4 sm:left-auto sm:w-[360px] flex flex-col gap-2 pointer-events-none ${
            hasMobileBottomNav ? 'bottom-20 md:bottom-5' : 'bottom-5'
          }`}
        >
          {toasts.map((toast) => {
            const Icon =
              toast.tone === 'success'
                ? CheckCircle2
                : toast.tone === 'warning'
                  ? AlertCircle
                  : Info;
            const iconColor =
              toast.tone === 'success'
                ? 'text-emerald-600 dark:text-emerald-400'
                : toast.tone === 'warning'
                  ? 'text-amber-600 dark:text-amber-400'
                  : 'text-[#C83E2B] dark:text-rose-400';

            return (
              <div
                key={toast.id}
                role="status"
                data-testid="global-toast-item"
                onMouseEnter={() => {
                  pausedRef.current.add(toast.id);
                  clearTimer(toast.id);
                }}
                onMouseLeave={() => {
                  pausedRef.current.delete(toast.id);
                  scheduleDismiss(toast.id, 2200);
                }}
                onFocusCapture={() => {
                  pausedRef.current.add(toast.id);
                  clearTimer(toast.id);
                }}
                onBlurCapture={() => {
                  pausedRef.current.delete(toast.id);
                  scheduleDismiss(toast.id, 2200);
                }}
                className="pointer-events-auto flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl border border-[#DFD6C7] dark:border-slate-700 bg-[#FCFBF7]/98 dark:bg-[#141923]/98 text-stone-900 dark:text-slate-100 shadow-lg backdrop-blur-sm transition-all duration-150"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Icon className={`w-4 h-4 shrink-0 ${iconColor}`} aria-hidden="true" />
                  <span className="text-xs sm:text-[13px] font-medium leading-snug break-words">
                    {toast.message}
                  </span>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  {toast.action && (
                    <button
                      type="button"
                      data-testid="global-toast-undo"
                      onClick={() => {
                        toast.action?.onAction();
                        dismissToast(toast.id);
                      }}
                      className="inline-flex items-center gap-1 min-h-[32px] px-2.5 py-1 rounded-lg bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-900 text-[#C83E2B] dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-900/60 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <RotateCcw className="w-3 h-3" aria-hidden="true" />
                      <span>{toast.action.label}</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => dismissToast(toast.id)}
                    aria-label={t3(uiLanguage, 'Dismiss notification', '알림 닫기', 'Hinweis schließen')}
                    className="inline-flex items-center justify-center min-h-[32px] min-w-[32px] p-1 rounded-lg text-stone-500 dark:text-slate-400 hover:text-stone-900 dark:hover:text-white hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </ToastContext.Provider>
  );
};

export function useToast(): ToastContextValue {
  return useContext(ToastContext);
}
