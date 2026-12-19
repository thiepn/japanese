/**
 * Bunshō Portable Pre-Convergence Entry Point (Framework-Independent Core)
 *
 * Safe to import from any unified host, migration tool, or Node.js test harness
 * without importing React, `src/App.tsx`, `src/main.tsx`, or `src/index.css`.
 *
 * For the frozen P05 V1.0.1 external contract directly, import from `./shared` or `./sharedContract`.
 * For portable React UI host bindings, import from `./react`.
 */

export * from './contract';
export * as SharedContract from './sharedContract';
export * from './sharedAdapters';
export * from './contentService';
export * from './protectedAssessmentService';
export * from './lexicalOccurrences';
export * from './schedulerAdapter';
export * from './evidenceAdapter';
export * from './exerciseAdapter';
export * from './repository';
export * from './migrationExport';
export * from './routeRegistry';
export * from './audioPort';
export * from './offlineManifest';
export * from './embeddedController';
export * from './createBunshoModule';
