# THIEPN Japanese Ecosystem — Kotoba Canonical Lexical Core Integration Contract

**Standalone Ecosystem Contract Version:** `2.0.0` (`ECOSYSTEM_CONTRACT_VERSION` in `src/contracts/ecosystemContract.ts`)  
**Common Unified Integration Contract Version:** `2.0.0` (`UNIFIED_CONTRACT_VERSION` in `src/contracts/unifiedContract.ts`)  
**Pre-Convergence Compatibility Profile Version:** `1.0.0` (`PREMERGE_PROFILE_VERSION` in `src/contracts/unifiedContract.ts`)  
**Source Application Identity:** `kotoba` (legacy standalone ID: `kotoba`)  
**Content Pack Version:** `2026.12.4`  
**Machine-Readable Manifest:** `docs/convergence/PREMERGE_MANIFEST.json`

> **Version Reconciliation Note (§6):** Earlier documentation informally referred to a `4.0.0` product-generation label, whereas runtime code exported `ECOSYSTEM_CONTRACT_VERSION = "2.0.0"`. Runtime declarations, exported manifests, and this document are now strictly synchronized: standalone compatibility remains `2.0.0`, shared unified integration uses `UNIFIED_CONTRACT_VERSION = "2.0.0"`, and the pre-merge compatibility profile uses `PREMERGE_PROFILE_VERSION = "1.0.0"`.

---

## 1. Three-App Architectural Boundaries & Identity Mapping

| Unified `SourceApp` | Legacy `EcosystemAppId` | Standalone Path | Educational Ownership |
|---|---|---|---|
| `foundations` | `thiepn-kana` / `thiepn-japanese` | `/` | Kana inventory, script acquisition, foundational pronunciation, kana handwriting |
| `kotoba` | `kotoba` | `/kotoba/` | Canonical lexemes (60,003 union: 11,000 curated + 60,000 JMdict reference, 10,997 overlap, 3 curated-only), 18,422 curated senses, 2,136 Jōyō kanji, lexical dictionary & morphology, collocations, nuance, Hanja Bridge, FSRS-6 lexical/kanji learning evidence |
| `bunsho` | `bunshou` | `/bunshou/` | Grammar targets, sentence corpus, grammatical transformations, connected production/comprehension, protected grammar assessments |

The future unified host owns shared navigation, persistence orchestration, cross-app review coordination, global settings, audio, and offline caching.

---

## 2. Legacy Standalone vs Common Pre-Convergence Interface Mapping

| Standalone Interface (`src/contracts/ecosystemContract.ts`) | Common Pre-Convergence Interface (`src/contracts/unifiedContract.ts` & `src/convergence/*`) | Relationship |
|---|---|---|
| `ECOSYSTEM_CONTRACT_VERSION = "2.0.0"` | `UNIFIED_CONTRACT_VERSION = "2.0.0"`, `PREMERGE_PROFILE_VERSION = "1.0.0"` | Preserved verbatim; reconciled across runtime, manifest, and docs |
| `EcosystemAppId` (`thiepn-kana \| kotoba \| bunshou`) | `SourceApp` (`foundations \| kotoba \| bunsho`) | Mapped deterministically via `mapLegacyAppIdToSourceApp()` |
| `LexicalKnowledgeLookupService` | `KotobaCanonicalLexicalService` + `LexicalLookupPort` | `createKotobaCanonicalLexicalService()` implements **both** headlessly without mounting `App.tsx` or `KotobaContext` |
| `CanonicalLexemeRef` / `VocabSense` | `EntityRef`, `LexicalSenseRef`, `LookupResult<T>`, `LexicalCandidate` | Explicitly distinguishes `senseKind: "curated"` vs `"reference-aggregate"` and content-versioned sense compatibility |
| `MemoryTarget` (`mt:<entityId>:s<N>:<ability>`, `mt:<kanjiId>:<ability>`) | `ReviewTargetEnvelope` (`schedulerKind: "fsrs6-kotoba"`) | Lossless bidirectional adapter in `src/convergence/schedulerAdapter.ts` |
| `CompanionModuleEvent` & `ingestCompanionModuleEvent` | `LearningEvidenceEvent` & `ingestUnifiedCompanionSignal` + `applyCompanionIngestionToLedger` | Hardened with stable `eventId` deduplication, entity/sense/target validation, standalone exposure ledger, and separate bookmark queue |
| `exportCompleteBackup` (Backup v2) | `buildCompleteMigrationExport` (`CompleteMigrationExport`) | Preserves standalone Backup v2 while adding all 15 stores, `localStorage`, recording inventory + optional base64 blobs, and explicit exclusions |

---

## 3. Canonical Identifiers & Dictionary Union

- **Lexeme ID:** `lex:jmdict:<ent_seq>` (60,003 distinct canonical IDs in `2026.12.4`: 11,000 curated + 60,000 reference, 10,997 overlap, and 3 curated-only A1 entries absent from `dict-ref-0..3`: `lex:jmdict:2849347` 肉/しし, `lex:jmdict:2862467` 眼鏡/がんきょう, `lex:jmdict:2796330` 嫌い/ぎらい).
- **Sense Reference:** `LexicalSenseRef` pairs `lexemeId`, `senseIndex`, `contentVersion`, and `senseKind: "curated" | "reference-aggregate"`. Flattened reference-aggregate senses at index `0` are never silently bound into multi-sense curated entries.
- **Kanji ID:** `kanji:U+<HEX>` (exact 2,136 Jōyō kanji).
- **Memory Target IDs:**
  - Lexeme targets: `mt:<entityId>:s<senseIndex>:<ability>` (per-sense, per-ability).
  - Kanji targets: `mt:<kanjiId>:<ability>` (non-sense-specific, per-ability).
- **Crosswalk Resource:** Deterministic 60,003-entry index exported to `docs/convergence/lexical-identity-index.jsonl` with metadata/SHA-256 in `docs/convergence/LEXICAL_IDENTITY_INDEX_META.json`.

---

## 4. Storage, Persistence & Reset Isolation

- **IndexedDB Database:** `kotoba-academy-db` (version `1`, 15 object stores, `LEARNER_SCHEMA_VERSION = 2`, backup format `2`).
- **Repository Abstraction:** `src/storage/repository.ts` decouples learner persistence behind `KotobaLearnerRepository` with standalone IndexedDB and in-memory adapters so the unified host can substitute storage without rewriting learning engines.
- **LocalStorage Prefix:** `kotoba-*` (`kotoba-content-version-v2`, `kotoba-explicit-packs-v2`).
- **Cache API Prefix:** `kotoba-content-packs-<contentVersion>` (disabled automatically when embedded with `disableCacheManagement: true`).

---

## 5. Evidence Integrity, Companion Ingestion & Personal Alias Scope

1. **Companion Exposure Invariant (`mutatedFSRSSchedule: false`):** External passive encounters from `foundations` or `bunsho` are deduplicated by `eventId`, validated for canonical entity/sense/target consistency, and persisted to a standalone exposure ledger (even without an existing `MemoryTarget`). Bookmark requests (`user-bookmark-request`) are queued separately without incrementing exposure. FSRS schedules are never mutated.
2. **Personal Alias 5-Dimensional Scope:** Learner-owned accepted-answer aliases (`preferences.personalCorrections`) apply only when all 5 dimensions match: canonical lexeme, sense index/kind, answer language, target ability, and evaluation mode (`bilingual-meaning`). Legacy unscoped records are preserved without arbitrary inference. Creating an alias during an incorrect or assisted attempt never retroactively awards independent recall evidence and never bypasses Korean reference-only restrictions.
3. **Localization (`en | ko | de`):** UI chrome supports English, Korean, and German natively (`src/i18n/translations.ts`). Educational glosses and recall grading remain honestly authored in English and Korean with explicit English fallback when German is selected.
