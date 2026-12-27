# THIEPN Japanese · C05.1 R120

Use Node 24 and run npm ci, npm run build, then npm start. The ZIP includes dist. The Git baseline does not include installed dependencies. Use a disposable browser profile for evaluation. Preserve existing profiles and export backups before changing versions.

## Current continuation

C05.1 R120 continues the published R73 baseline with lesson variety, contextual kanji coverage, sentence production, guided dialogues, active reading, mistake recovery, consistent navigation and checkpoint selection, evidence-backed study history and goals, skill-specific review batches, and focused grammar/sentence review sessions, personalized learning priorities, course-specific diagnostic placement, expanded practical listening dialogues, searchable cross-academy curriculum discovery, shared mobile learning ergonomics/accessibility, evidence-specific remedial recommendations, real-world writing with guided self-review, pronunciation and spoken-response rehearsal, contextual vocabulary discrimination, cross-academy practice recommendations, a consolidated learning workspace, and context-specific lesson feedback spanning A1–C1. Contextual vocabulary now has 150 questions and Active Kanji has 40 context-based recall/discrimination tasks. Grammar transfer adds 30 situations and integrated journeys add 10 five-stage situations. R109 adds evidence-based error diagnosis and exact retries; R110 adds 60 objective questions in ten course checkpoints. R111 expands Read & Retell to 50 passages and 120 evidence questions; R112 adds 10 extended listening rounds with 30 detail, sequence, intention and inference questions. R113 adds 20 guided shadowing tasks plus curated pitch reference. R114 adds 20 extended compositions with outline, self-review and revision. R115 adds 50 sense-linked natural usage questions and corrects malformed collocations. R116 adds 30 conversational pragmatics situations. R117–R118 consolidate Today around a single next action and add an adjustable, evidence-based session agenda. R119 optimizes startup and concurrent pack loading; R120 adds portable progress files and previewed atomic replacement with recovery. See C05.1-R120-REPORT.md and the earlier phase reports. The dependency-free offline launcher is documented in RUN-R73.txt. Independent curriculum certification has not been performed.

## Verification

Run npm run check, npm test and npm run test:isolation. Run node content-check.mjs and python k/audit.py. With the production build and Playwright Chromium installed, set CHROME_PATH to the browser executable if needed. Run npm run test:c05, npm run test:five and npm run smoke:r2. The browser scripts use isolated contexts and local ports. node r2-benchmark.mjs uses the installed offline app. Create verification/R and verification/R2 first on fresh checkouts.

See C05-IMPLEMENTATION-REPORT.md, C05-ACCEPTANCE-REGISTER.md and C05-REMAINING-LIMITATIONS.md for scope. Search and reference disclosure can change review eligibility. Assisted scheduled attempts can count as Again and increment repetitions without earning independent success.


## Run locally

In this directory run `npm start`, then open http://127.0.0.1:42837/ in the same browser profile each time. The built application is in `dist`.  For a fresh source checkout use Node 24, `npm ci`, then `npm run build`. Use `npm run dev` for editing. The dev server has a different storage origin and does not install the production worker.

The app keeps its data on this device. Give the production worker time to install before disconnecting. A browser can evict cached content or storage. Export a backup before clearing site data. Speech and microphone features depend on device voices, permissions and browser support.

## Daily study

Use Today, Learn, Practice, Review and Library or go directly to an activity in the scrollable subject row. Use Ctrl+K, Cmd+K or the search button for mixed results. The settings utility opens the shared profile. The settings tabs contain the specialized options. Use the complete backup action in General for the whole learner profile.

The production build runs prepare.mjs to generate grammar occurrence links and an ordinary search index. After source content edits run npm run build before testing. Recent course and vocabulary views stay in bounded memory caches. Use Inspect beside a search result to explore without replacing the question. Use the result title for a full page. In Review choose Subjects if desired and Start daily review. The daily session follows native grading and undo policies and moves between subject batches automatically. Pause returns to Review. The session summary counts scheduled targets reviewed, including unsuccessful attempts. It does not award mastery.

## Shared workflows

Entering Kotoba or Bunshō makes one local copy of eligible saved texts from the other library and open Foundations captures addressed to it. General captures go to both. Bunshō mined sentences also become Kotoba reading material. Kotoba documents over 20,000 characters stay in Kotoba to prevent truncation. Source changes and deletions do not overwrite local edits in the other library. Backup includes the transfer history. Shared reading material creates no scheduled targets.

## Screens and evidence

See C05.1-R100-REPORT.md for this revision. Earlier verification folders and reports describe earlier builds only. Historical verification files and the editorial authoring archive remain with the separately delivered private source ZIP; they are intentionally not included in the public-source candidate.

## Backups

The Foundations export backup action under Progress → Settings produces a JSON file with three P05 migration envelopes, the shared collection, profile, events and archived inputs. The corresponding import action accepts this file, complete source exports and recognized earlier JSON backups. Import before studying when possible. The original file is archived by SHA-256. A repeated file is skipped. Existing module snapshots take precedence. An incoming snapshot for a populated module remains in the archive and is not merged into active progress. The archive is included in future exports, which can increase backup size.

This does not read or modify learner stores on other origins. Missing or excluded recording bytes and other absent data cannot be recovered. The source exporters preserve native histories and raw scheduler fields. Some legacy auxiliary storage is archival only. Cross-tab writes use revision checks. Use one active study tab. The synchronous Bunshō controller queues writes to IndexedDB, so allow a save to finish before closing. A conflict requires reload.

## Source and build

- `main.tsx` connects the original workspaces to the shared repository, localization, audio and dictionary adapters. `repository.ts` owns the host IndexedDB database, review workload, commit tracking and migration. `lookup.ts` searches a compact identity locator and loads matching packs.
- `t` is Foundations, `k` is Kotoba and `b` is Bunshō. The only authoritative contract is `t/src/convergence/sharedContract.ts` with SHA-256 `c51b91c8cfc1aa4a07161fabcfb32185c1cae73d5ab55e10088e7434f919bcb0`. Bunshō re-exports it. Kotoba exposes it at the module boundary and keeps internal adapters in `k/src/convergence/p05.ts`.
- Both FSRS-6 engines use ts-fsrs 6.0.0 with their own policies. Bunshō keeps FSRS-4.5 grammar and SM-2-style sentence records. No schedule conversion is performed.
- `node crosswalk.mjs` verifies all 19 Kotoba SHA-256 digests, 60,003 identity rows and the Bunshō occurrence offsets. It emits `k/public/crosswalk.json`, `locator.json`, `examples.json` and `context.json`. Matching uses normalized written forms and readings. A single ID is a candidate only. No contextual sense is inferred. The ordinary Bunshō artifact excludes 602 assessment items.
- The production worker caches the application, imagery and educational packs. The production precache includes local WOFF2 fonts. Source credit information is in the manifest, k/public/credits.json, k/public/font-licenses and t/THIRD_PARTY_NOTICES.md.

| Source | Occurrences | Single candidate | Ambiguous | Unresolved |
|---|---:|---:|---:|---:|
| Foundations | 710 | 522 | 12 | 176 |
| Bunshō, 6,929 texts | 46,479 | 31,530 | 253 | 14,696 |

## Verification

Run `npm run check`, `npm test`, `npm run build` and `npm run smoke`. The last command needs a Chromium browser. Set CHROME_PATH to a compatible executable if needed. The smoke tests use temporary profiles and local preview ports 4233, 4234 and 4235.

Also run `npm run test:isolation` and `npm run smoke:r2` for the protected inventory and integrated journeys. See verification/R2 and C04-R2-REPORT.md. Use port 42837 consistently for learner storage.

## Provenance

Foundations and Bunshō were extracted from the two named P05 archives. The available 195-file Kotoba source was kotoba-—-言葉(2).zip. The requested (2)(1) copy was unavailable, so the supplied equivalence finding was used. Integration Specification V2 was not located. The implementation follows the C03 instructions and the exported interfaces. All source archives are unchanged. The separate Kotoba-V4-upstream.zip is a hash-verified copy of the earlier 2026.12.4 production archive.

## C05.1 local content continuation

See C05.1-IMPLEMENTATION-REPORT.md, C05.1-ACCEPTANCE-REGISTER.md and C05.1-ATTRIBUTION.md. The complete compiled course and dictionary ship locally. Source batches live under editorial. Use Python 3.10+ and the local Node toolchain. From this directory in PowerShell, with dependencies installed, run

~~~powershell
py -X utf8 editorial/compile.py
Push-Location k
node scripts/generate_lexical_identity_index.mjs
Pop-Location
py -X utf8 k/audit.py
node content-check.mjs
npm.cmd run check
npm.cmd test
npm.cmd run test:isolation
npm.cmd run build
node --import tsx curriculum-flow.mjs
node --import tsx korean-flow.mjs
node --import tsx offline51.mjs
npm.cmd run test:five
npm.cmd start
~~~

Set CHROME_PATH to a local Chromium executable if needed. The comparison command py -X utf8 editorial/verify.py ../C05.1-before.zip uses the separate snapshot. Historical editorial regeneration uses editorial/source-c05.zip from the separately retained authoring archive. Run the ordinary npm build against the frozen R73 packs for publication. Edit the tagged sources instead of generated packs. Keep answer-keys.json as the base lesson-order check. Add separate exact-sense corrections and validate each new context before assigning it. The C05 audit script is a verification command here. Its older write mode is not the C05.1 compiler.
