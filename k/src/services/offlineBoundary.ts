/**
 * Kotoba Offline & Service Worker Isolation Boundary
 *
 * Implements Section 14 of Common Pre-Convergence Contract V1.0:
 *  - Separates standalone Service Worker management from portable educational modules.
 *  - Importing Kotoba's portable module NEVER registers a service worker or purges
 *    shared Cache API buckets owned by the unified host.
 *  - Exposes static pack requirements, asset paths, content version, and offline status.
 */

import { KOTOBA_STORAGE_NAMESPACE } from '../contracts/ecosystemContract';
import { getKotobaOfflineRequirements } from '../convergence/contentServiceAdapter';
import type { OfflineModuleRequirements } from '../contracts/unifiedContract';

export const KOTOBA_OFFLINE_BOUNDARY = {
  sourceApp: 'kotoba' as const,
  standaloneWorkboxCacheId: 'kotoba-academy-v2',
  contentPackCachePrefix: KOTOBA_STORAGE_NAMESPACE.cachePrefix,
  explicitPackRegistryKey: 'kotoba-explicit-packs-v2',
  contentVersionStorageKey: 'kotoba-content-version-v2',
  swRegisteredByPortableModule: false,
} as const;

/**
 * Checks whether standalone Kotoba currently has an active browser service worker
 * controlling the page (read-only; never registers or unregisters any SW).
 */
export function isStandaloneServiceWorkerActive(): boolean {
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return false;
  return Boolean(navigator.serviceWorker.controller);
}

/**
 * Returns Kotoba's declarative offline pack manifest for host pre-caching orchestration.
 */
export function describeKotobaOfflineRequirements(
  assetBasePath = '/kotoba/'
): OfflineModuleRequirements {
  return getKotobaOfflineRequirements(undefined, assetBasePath);
}
