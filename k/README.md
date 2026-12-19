# Kotoba — 言葉 (V4 Lexical Depth & Fluency Edition)

**Comprehensive Local-First Japanese Vocabulary & Kanji Academy**  
Intended future production path: `https://japanese.thiepn.dev/kotoba/`

Kotoba is the canonical lexical and kanji acquisition environment of the three-app THIEPN Japanese ecosystem (alongside **THIEPN Japanese** `/` for Kana foundations and **Bunshō** `/bunshou/` for Grammar & Connected Comprehension). It runs completely offline with zero runtime AI, zero paid APIs, zero user accounts, and strict on-device learner data ownership.

---

## Verified V4 Content & Lexical Depth Architecture (`contentVersion: 2026.12.4`)

- **Curated A1–C1 Vocabulary Curriculum**: **11,000** canonical bilingual entries across 5 CEFR levels (A1: 800, A2: 1,200, B1: 2,000, B2: 3,000, C1: 4,000), **18,422** senses, and **1,026** structured micro-lessons.
- **Expanded Verified Korean Coverage (Strict Provenance Preserved)**:
  - **Entry-level (Sense 0) Recall-Gradable**: **7,258 / 11,000 (66.0%)** — **A1 800/800 (100.0%)**, **A2 1,200/1,200 (100.0%)**, **B1 2,000/2,000 (100.0%)**, B2 1,710/3,000 (57.0%), C1 1,548/4,000 (38.7%).
  - **Provenance breakdown**: `curated-override: 1,124`, `direct-wiktionary-pos-matched: 4,878`, `hanja-corroborated: 1,256`, and `english-mediated-unverified: 3,742` (strictly reference-only; never promoted to automatic Korean grading).
  - **Sense-level Recall-Gradable**: **4,492** entries with all senses verified gradable (`7,778 / 18,422` total senses gradable).
- **Multi-Context Authentic Examples**: **18,052** authentic sentences across **10,293** curriculum entries (**7,316** entries with 2+ distinct contexts, **17,920** cloze-eligible with exact `targetSpans`, `0` synthetic templates, `0` fabricated Korean examples).
- **Collocations & Nuance Architecture**:
  - **3,307** collocations in `v4-collocations.json` (**557** curated + **2,750** Tatoeba-attested with authentic `exampleJa`/`exampleEn`), attached across **2,186** entries.
  - **370** searchable nuance comparison groups and **26,110** typed lexical relation edges across **7,489** entries.
- **Situational Scenarios & Deterministic Branching (`v4-scenarios.json`)**:
  - **127** practical situational expressions, **60** structured situational scenarios across 5 domains, and **15** deterministic 3-turn branching dialogues (zero runtime AI) with register appropriateness feedback.
- **Specialized Japanese Lexical Systems (`v4-specialized.json`)**:
  - **30** Japanese counters (full 1–10 + `何` forms highlighting irregular, rendaku, and gemination sound changes + interactive Sound-Change Quiz).
  - **130** mimetics & onomatopoeia, **100** idioms (literal vs figurative + Korean parallel), **18** productive prefixes/suffixes dynamically linked to canonical `lex:jmdict:*` entries, **100** verified Standard Tokyo pitch-accent contrast groups, and **40** mora contrast drills.
- **Connected Multi-Episode Immersion (`v4-immersion-series.json`)**:
  - **155** coherent passages including **10** connected 5-episode story series (**50** episodes spanning A1–C1) with Before/During/After reading flow and episode progress tracking.
- **Active Fluency Studio, Pathways & Personal Correction Workspace**:
  - **Active Fluency Studio** (Contextual Production, Controlled Paraphrasing, Deterministic Lexical Error Correction, and Delayed Transfer >24h).
  - **Actionable 12-Pathway Learning Blueprints** with live milestone tracking and Next Depth Action recommendations on Today.
  - **Personal Correction & Alias Workspace** (learner-owned accepted-answer aliases & editorial flags strictly isolated from canonical dictionary packs, exported in backups).
- **Jōyō Kanji & Reference Dictionary**: Exact **2,136** Jōyō kanji (`100%` KanjiVG strokes) and **60,000** promotable JMdict reference entries.

---

## Development, Testing & Subpath Build

```bash
# Install dependencies
npm install

# Run development server (port 3000)
npm run dev

# Run pure-logic engine unit tests (27 tests via node:test + tsx)
npx --yes tsx --test src/engine/engine.test.ts

# Re-validate all 19 generated runtime content packs (0 errors, 0 warnings)
node scripts/validate-content.mjs

# Build production bundle for subdirectory deployment
VITE_BASE_PATH=/kotoba/ npm run build
```

---

## Known Limitations & Honest Disclosures

- **Audio**: No human studio audio recordings are bundled. Spoken playback and Hands-Free mode rely on an installed Japanese (`ja` / `ja-JP`) Web Speech API voice on the learner's device; if none is installed, Japanese audio features disable gracefully rather than speaking Japanese with a non-Japanese voice.
- **Korean Verification Scope**: 7,258 / 11,000 curated entries (100% of A1, A2, and B1) have verified gradable Korean meanings on primary sense; 3,742 B2/C1 English-mediated entries remain reference-only and excluded from Korean recall grading.
- **Pitch Accent Scope**: Standard Tokyo pitch accent contours are shown exclusively for 100 curated verified contrast groups; Kotoba never synthesizes unverified pitch markings for the rest of the lexicon.
- **Scope Boundaries**: Strictly local-first; zero paid APIs, zero runtime generative AI, zero user accounts/cloud sync, zero standalone Kana Academy, and zero full independent grammar curriculum.
