/**
 * Bunshō Authoritative External Compatibility Entry Point (P05 V1.0.1)
 *
 * Re-exports the frozen `sharedContract.ts` types/constants alongside Bunshō's
 * executable external adapters (`sharedAdapters.ts`) for direct consumption by
 * the future Unified THIEPN Japanese host and Codex migration runner.
 *
 * Framework-independent: zero React, DOM, Vite, service worker, or localStorage
 * side effects on import.
 */

export * from './sharedContract';
export * from './sharedAdapters';
