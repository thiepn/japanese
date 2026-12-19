# Kotoba V4 — Standalone Handover Inventory for THIEPN Japanese Ecosystem Convergence

**Version:** Kotoba V4 — Lexical Depth & Fluency Edition  
**Content Pack Version:** `2026.12.4`  
**Contract Version:** `4.0.0` (`src/contracts/ecosystemContract.ts`)  
**Target Production Base Path:** `https://japanese.thiepn.dev/kotoba/`

---

## 1. Canonical Entity & Storage Ownership

| Boundary | Exact Identifier / Namespace | Owner | Notes |
|---|---|---|---|
| Lexemes | `lex:jmdict:<ent_seq>` | Kotoba | 11,000 curated A1–C1 + 60,000 promotable JMdict reference entries |
| Jōyō Kanji | `kanji:U+<HEX>` | Kotoba | Exact 2,136 official Jōyō kanji with 100% KanjiVG SVG stroke data |
| Memory Targets | `mt:<entityId>:<ability>` | Kotoba | Exact-target FSRS-6 (`ts-fsrs`) scheduling across meaning, reading, listening, production, handwriting |
| IndexedDB | `kotoba-academy-db` (v1) | Kotoba | Isolated from `/` (THIEPN Japanese) and `/bunshou/` (Bunshō) |
| LocalStorage | `kotoba-*` | Kotoba | Reset action deletes strictly `kotoba-*` keys only |
| Offline Cache API | `kotoba-content-packs-2026.12.4` | Kotoba | SHA-256 checksum verified; previous versions auto-purged on upgrade |
| Personal Corrections | `preferences.personalCorrections` | Kotoba (Learner) | Strictly learner-owned aliases/flags; never mutates canonical JSON packs |

---

## 2. Runtime Content Pack Inventory (`public/data/`, 19 SHA-256 Verified Files)

| Pack File | Contents & Verified Count |
|---|---|
| `manifest.json` | Content version `2026.12.4`, SHA-256 checksums, full V4 counts & quality stats |
| `curriculum.json` | 5 CEFR levels (A1–C1), 1,026 micro-lessons, JLPT estimates, topics |
| `vocab-a1.json` .. `vocab-c1.json` | 11,000 curated entries (A1: 800, A2: 1,200, B1: 2,000, B2: 3,000, C1: 4,000), 18,422 senses, 18,052 authentic examples |
| `kanji-joyo.json` | 2,136 Jōyō kanji (2,136 KanjiVG strokes, 2,134 Korean Hangul, 2,130 Korean meanings) |
| `relations.json` | 370 nuance comparison groups + typed lexical relations across 7,489 entries (26,110 links) |
| `immersion.json` | 155 coherent passages (105 standalone + 50 connected series episodes) |
| `intelligence.json` | 127 practical expressions, 100 verified Standard Tokyo pitch contrasts, 19 semantic domains, 557 curated collocations |
| `v4-collocations.json` | 3,307 collocations (557 curated + 2,750 Tatoeba-attested with real examples) |
| `v4-scenarios.json` | 60 situational scenarios (5 domains) + 15 deterministic 3-turn branching dialogues |
| `v4-specialized.json` | 30 counters (1–10 + `?`), 130 mimetics, 100 idioms, 18 productive affixes, 40 mora drills |
| `v4-immersion-series.json` | 10 connected multi-episode story series (5 episodes each, A1–C1) |
| `reference-dict-0..3.json` | 60,000 promotable JMdict entries (49,099 with Korean) |

---

## 3. Reusable Shared Modules for Unified THIEPN Convergence

1. **Ecosystem Contract (`src/contracts/ecosystemContract.ts`)**:
   - `LexicalKnowledgeLookupService`: framework-independent read-only lookup for lexemes, senses, kanji, relations, learner mastery, and deinflection.
   - `ingestCompanionModuleEvent`: strict exposure-only ingestion (`mutatedFSRSSchedule: false`) for Bunshō / THIEPN Japanese reading & grammar events.
   - `KOTOBA_SHARED_CAPABILITIES`: machine-readable capability declarations.
2. **Deterministic Japanese NLP (`src/engine/deinflect.ts`)**:
   - `deinflect`, `conjugateLexeme`, `segmentMorae`, `tokenizeJapaneseText`, `calculateVocabularyCoverage`, `parseSubtitleFile` (SRT/WebVTT).
3. **Genuine Spaced-Repetition & Evidence Engine (`src/engine/fsrsEngine.ts`, `src/engine/evidence.ts`, `src/engine/evaluator.ts`, `src/engine/planner.ts`)**:
   - Pure TypeScript FSRS-6 scheduler, strict evidence classification separating exposure/recognition/self-report from independent recall, unified daily review cap, and learner-owned personal accepted aliases.
4. **Content Migration & Backup (`src/engine/migration.ts`, `src/engine/backup.ts`)**:
   - Idempotent version migrations (`2026.11.1` → `2026.12.2` → `2026.12.3` → `2026.12.4`) and V1–V4 granular JSON backup validation/restore.

---

## 4. Reproducible Content Build Pipeline (`scripts/`)

- `scripts/build-content.py` + `scripts/data_curated/*.py`: deterministic offline generator reading open-licensed raw sources in `scripts/raw/` (JMdict, KANJIDIC2, KanjiVG, Tatoeba, Wiktionary, Unihan).
- `scripts/validate-content.mjs`: strict automated quality gate verifying zero synthetic examples, zero Latin leaks in gradable Korean, zero duplicate IDs, balanced comprehension quiz answers, and SHA-256 pack integrity.

---

## 5. Remaining Boundaries & Convergence Notes

- **Zero Runtime AI / Zero Paid APIs / Zero Accounts**: Authentication, cloud sync, and unified navigation shell are deliberately deferred to the future three-app convergence phase.
- **Audio Architecture**: Uses local browser/OS `ja-JP` Web Speech API voices with graceful degradation. Future unified audio hosting (e.g., static CDN recordings) can plug into `src/services/audioService.ts` without changing UI components.
- **Korean Verification Roadmap**: A1, A2, and B1 are 100% recall-gradable (4,000/4,000 entries); B2 (57.0%) and C1 (38.7%) still contain 3,742 English-mediated reference-only entries that can be progressively curated in future content releases without breaking any learner IDs or FSRS state.
