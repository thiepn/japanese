/**
 * Bunshō Pre-Convergence Offline Content Manifest & Pack Bridge (§14)
 *
 * Declares all content-pack dependencies required for full offline operation
 * while keeping service-worker registration strictly isolated in `src/main.tsx`.
 * Portable Bunshō modules NEVER register, unregister, or mutate service workers.
 */

import {
  ALL_LOCALE_PACK_DOMAINS,
  ensureLocalePackLoaded,
  getLocalePackDiagnostic,
  getLocalePackError,
  getLocalePackStatus,
  preloadAllLocalePacks,
  retryLocalePack,
  subscribeLocalePacks,
  validateLocalePackDomain,
} from '../utils/localePacks';
import {
  BUNSHO_CONTENT_VERSION,
  type OfflineContentManifest,
  type OfflinePackDescriptor,
} from './contract';

const PACKS: readonly OfflinePackDescriptor[] = [
  // English canonical baseline (bundled synchronously)
  { packId: 'bunsho:en:sentences', language: 'en', domain: 'sentences', lazyLoaded: false, requiredForFullOffline: true },
  { packId: 'bunsho:en:grammar', language: 'en', domain: 'grammar', lazyLoaded: false, requiredForFullOffline: true },
  { packId: 'bunsho:en:readings', language: 'en', domain: 'readings', lazyLoaded: false, requiredForFullOffline: true },
  { packId: 'bunsho:en:practice', language: 'en', domain: 'practice', lazyLoaded: false, requiredForFullOffline: true },
  { packId: 'bunsho:en:assessments', language: 'en', domain: 'assessments', lazyLoaded: false, requiredForFullOffline: true },
  // Korean lazy Workbox-cached locale packs
  { packId: 'bunsho:ko:sentences', language: 'ko', domain: 'sentences', lazyLoaded: true, requiredForFullOffline: true },
  { packId: 'bunsho:ko:grammar', language: 'ko', domain: 'grammar', lazyLoaded: true, requiredForFullOffline: true },
  { packId: 'bunsho:ko:readings', language: 'ko', domain: 'readings', lazyLoaded: true, requiredForFullOffline: true },
  { packId: 'bunsho:ko:practice', language: 'ko', domain: 'practice', lazyLoaded: true, requiredForFullOffline: true },
  { packId: 'bunsho:ko:assessments', language: 'ko', domain: 'assessments', lazyLoaded: true, requiredForFullOffline: true },
  // German lazy Workbox-cached locale packs
  { packId: 'bunsho:de:sentences', language: 'de', domain: 'sentences', lazyLoaded: true, requiredForFullOffline: true },
  { packId: 'bunsho:de:grammar', language: 'de', domain: 'grammar', lazyLoaded: true, requiredForFullOffline: true },
  { packId: 'bunsho:de:readings', language: 'de', domain: 'readings', lazyLoaded: true, requiredForFullOffline: true },
  {
    packId: 'bunsho:de:practice',
    language: 'de',
    domain: 'practice',
    lazyLoaded: true,
    requiredForFullOffline: true,
    dependsOn: ['bunsho:de:grammar'],
  },
  { packId: 'bunsho:de:assessments', language: 'de', domain: 'assessments', lazyLoaded: true, requiredForFullOffline: true },
] as const;

export const BUNSHO_OFFLINE_MANIFEST: OfflineContentManifest = {
  sourceApp: 'bunsho',
  contentVersion: BUNSHO_CONTENT_VERSION,
  standaloneServiceWorkerEntry: 'src/main.tsx',
  autoRegistersServiceWorkerOnModuleImport: false,
  packs: PACKS,
  staticAssetPrefixes: ['/assets/', '/icons/', '/manifest.webmanifest'],
};

export function createBunshoOfflineService() {
  return {
    manifest: BUNSHO_OFFLINE_MANIFEST,
    domains: ALL_LOCALE_PACK_DOMAINS,
    ensureLocalePackLoaded,
    preloadAllLocalePacks,
    retryLocalePack,
    getLocalePackStatus,
    getLocalePackError,
    getLocalePackDiagnostic,
    validateLocalePackDomain,
    subscribeLocalePacks,
  };
}
