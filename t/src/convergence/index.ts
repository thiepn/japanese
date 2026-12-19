/**
 * THIEPN Japanese Foundations — Pre-Convergence Integration Entry Point (V1.0.1).
 *
 * Framework-independent headless exports (safe in Node.js, web workers, and
 * future Unified THIEPN Japanese host orchestration without React/DOM/SW).
 *
 * For React UI mounting inside a unified host, import `FoundationsEmbeddedRoot`,
 * `KanaAcademyPortal`, or portable Kana Academy views from `./embeddedRoot`.
 */

export * from './sharedContract';
export * from './contracts';
export * from './phonetics';
export * from './contentService';
export * from './lexicalInterop';
export * from './evidenceAdapter';
export * from './schedulerAdapter';
export * from './planningAdapter';
export * from './repository';
export * from './migrationExport';
export * from './navigation';
export * from './hostPorts';
export * from './hostBindings';
export * from './foundationsModule';
