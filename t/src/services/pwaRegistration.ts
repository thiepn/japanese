/**
 * Standalone service-worker registration boundary (Contract Section 12).
 *
 * Isolated strictly to the standalone application shell (`PWAControls.tsx`).
 * Portable modules under `src/convergence/*` must NEVER import this file or
 * `virtual:pwa-register`, ensuring the future unified host controls offline
 * registration without conflicting service workers.
 */

import { registerSW } from 'virtual:pwa-register';

export interface StandaloneSwCallbacks {
  onNeedRefresh: (applyUpdate: () => Promise<void>) => void;
  onRegisterError?: (error: unknown) => void;
}

export function registerStandaloneServiceWorker(callbacks: StandaloneSwCallbacks): void {
  try {
    const updateSW = registerSW({
      immediate: false,
      onNeedRefresh() {
        callbacks.onNeedRefresh(() => updateSW(true));
      },
      onRegisterError(err) {
        callbacks.onRegisterError?.(err);
      },
    });
  } catch (err) {
    callbacks.onRegisterError?.(err);
  }
}
