# THIEPN Japanese — Kana Academy & Central Japanese Learning Hub

Intended production address: `https://japanese.thiepn.dev`

**THIEPN Japanese** is an offline-first, standalone Kana Academy and permanent central entry point into the wider THIEPN Japanese learning ecosystem alongside companion applications **Kotoba (言葉)** (`/kotoba`) and **Bunshō (文章)** (`/bunshou`).

## Core Capabilities

- **Exact Canonical Modern Kana Inventory**:
  - **208 Core Learning Units**: 46 Basic Hiragana + 46 Basic Katakana (92 basic written forms) + 25 Modified Hiragana + 25 Modified Katakana (50 dakuten/handakuten forms) + 33 Hiragana Yōon + 33 Katakana Yōon (66 contracted combinations).
  - **Small Kana & Orthographic Marks**: `っ ッ ゃ ゅ ょ ャ ュ ョ ァ ィ ゥ ェ ォ ー`.
  - **Explicit Extended Katakana Curriculum**: 28 modern combinations classified into 14 Essential, 10 Common, and 4 Specialized forms.
  - **Clearly Separated Supplementary Forms**: Obsolete historical kana (`ゐ ゑ ヰ ヱ`) and Japanese punctuation (`。 、 「 」 々 〆 ・ 〜`).
- **Substantial Practice Corpus**:
  - 205 unique Hiragana words, 205 unique Katakana words (with non-English origin notes), 104 pronunciation & spelling examples, 102 short expressions, 62 mixed-script readings, and 32 practical street sign/menu challenges.
- **3 Flexible Shared-Progress Paths**:
  - Hiragana-First (25 lessons), Katakana-First (25 lessons), and Parallel (16 lessons) sharing canonical IDs and FSRS-6 review history with zero locks or duplicated progress.
- **Genuine FSRS-6 Spaced Repetition (`ts-fsrs` v6.0.0)**:
  - Separate memory targets by skill (`recognition`, `character_to_sound`, `sound_to_script`, `audio_discrimination`, and optional `handwriting`).
  - Strict review & evidence contract: discovery exposure never grants recall, multiple-choice recognition is never conflated with independent production, skipped prompts never assign `Again`, hints cap scheduling, incorrect/revealed answers never grade above `Again`, and **True Undo** restores exact prior FSRS card snapshots.
- **Authentic Offline KanjiVG Stroke Order & Optional Handwriting**:
  - 161/161 individual kana and orthographic marks covered with real KanjiVG (CC BY-SA 3.0) SVG stroke paths and stroke-number coordinates.
  - Optional pointer-capture HTML5 canvas (`Guided Trace`, `Partial Outline`, `Freehand Recall`) with side-by-side self-comparison—never gates reading readiness.
- **Pronunciation Academy, Reading Academy, Katakana Lab & 12 Playable Games**:
  - 6 structured pronunciation modules with EN & KO guidance, mora visualizers, optional local-only `MediaRecorder` speech shadowing, Unseen Katakana Decoding, Multi-Font generalization (`Noto Sans JP`, `Shippori Mincho`, `Klee One`), Confusion Trainer, and 12 games with Relaxed/Timed modes.
- **13 Diagnostic Assessments & 3-Tier Objective Kana Readiness**:
  - Placement Check + 12 focused assessments with Weak-Item Retest and transparent 3-tier Objective Kana Readiness.
- **Complete English & Korean Localization**:
  - Full EN/KO interface parity plus independent Example Meaning Display (`English`, `Korean`, `Both`, `Hidden`) and optional introductory Hangul approximation cues.
- **Offline-First PWA & Local Data Ownership**:
  - IndexedDB (`thiepn_japanese_db_v1`) with atomic review transactions, duplicate `eventId` protection, `BroadcastChannel` multi-tab sync, versioned portable JSON export/import (replace & safe deduplicated merge), and a versioned `ProgressSummaryContractV1` for future Codex / THIEPN Account integration.
  - Service Worker (`vite-plugin-pwa`, cache namespace `thiepn-japanese-v1`) explicitly excludes `/kotoba`, `/bunshou`, and `/api` from `navigateFallbackDenylist` so companion apps are never hijacked.

## Local Development & Verification

```bash
npm install
npm run dev          # Starts Vite dev server on port 3000
npm run lint         # TypeScript strict type-check (tsc --noEmit)
npm run build        # Production build + PWA service worker generation
npx tsx --test src/engine/core.test.ts  # Pure engine, FSRS-6, evaluator, planner, backup & inventory tests
```

## Architecture & Key Modules

- `src/domain/types.ts` — Canonical TypeScript domain types and `ProgressSummaryContractV1`.
- `src/data/` — Canonical kana inventory (`kanaInventory.ts`), verified KanjiVG stroke paths (`kanjivgStrokes.ts`), practice corpus (`corpusWords.ts`, `corpusReading.ts`, `corpus.ts`), 3-path curriculum (`curriculum.ts`), and ecosystem config (`ecosystem.ts`).
- `src/engine/` — Pure deterministic logic: Japanese mora segmenter (`mora.ts`), Unicode NFC & orthographic evaluator (`evaluator.ts`), `ts-fsrs` v6.0.0 FSRS-6 scheduler (`fsrsEngine.ts`), seeded exercise generator (`exerciseEngine.ts`), adaptive planner (`planner.ts`), assessments & 3-tier readiness (`assessments.ts`), and automated structural validator (`validator.ts`).
- `src/services/` — Atomic IndexedDB persistence (`storage.ts`), portable JSON backup/merge (`backup.ts`), device Web Speech API audio (`audio.ts`), and local-only `MediaRecorder` shadowing (`recorder.ts`).
- `src/views/` & `src/components/` — Modular React UI across Hub, Academy, Charts, Games, Progress, CharacterModal, ExerciseRunner, HandwritingCanvas, StrokeOrderViewer, ToriMascot, and PWAControls.

## Known Honest Limitations

- **Audio Playback**: Relies on the user's browser/OS Web Speech API (`ja-JP` voices) rather than bundled studio human MP3 recordings. Availability and offline voice quality depend on installed OS voices; listening drills automatically disable when no `ja-JP` voice is present while all reading, visual, and written study features continue unaffected.
- **Companion Ecosystem Routes**: Kotoba (`/kotoba`) and Bunshō (`/bunshou`) are independent companion destinations under `https://japanese.thiepn.dev` and are not implemented inside this application. Cross-app account sync is intentionally omitted until future THIEPN Account / Codex authorization.
- **No Cloud Auth or AI Runtime**: Strictly offline-first and local-only with zero accounts, databases, or runtime LLM calls.
