# THIEPN Japanese · C04-R2

## Run locally

In this directory run `npm start`, then open http://127.0.0.1:42837/ in the same browser profile each time. The built application is in `dist`. The workspace already has the dependencies. For a fresh source checkout use Node 24, `npm ci`, then `npm run build`. Use `npm run dev` for editing. The dev server has a different storage origin and does not install the production worker.

The app keeps its data on this device. Give the production worker time to install before disconnecting. A browser can evict cached content or storage. Export a backup before clearing site data. Speech and microphone features depend on device voices, permissions and browser support.

## Daily study

Use Today, Learn, Practice, Review and Library or go directly to an activity in the scrollable subject row. Use Ctrl+K, Cmd+K or the search button for mixed results. The settings utility opens the shared profile. The settings tabs contain the specialized options. Use the complete backup action in General for the whole learner profile.

The production build runs prepare.mjs to generate grammar occurrence links and an ordinary search index. After source content edits run npm run build before testing. Recent course and vocabulary views stay in bounded memory caches. Use Inspect beside a search result to explore without replacing the question. Use the result title for a full page. In Review choose Subjects if desired and Start daily review. The daily session follows native grading and undo policies and moves between subject batches automatically. Pause returns to Review. The session summary counts scheduled targets reviewed, including unsuccessful attempts. It does not award mastery.

## Shared workflows

Entering Kotoba or Bunshō makes one local copy of eligible saved texts from the other library and open Foundations captures addressed to it. General captures go to both. Bunshō mined sentences also become Kotoba reading material. Kotoba documents over 20,000 characters stay in Kotoba to prevent truncation. Source changes and deletions do not overwrite local edits in the other library. Backup includes the transfer history. Shared reading material creates no scheduled targets.

## Screens and evidence

See verification/R2 and C04-R2-REPORT.md for this revision. Earlier verification folders and reports describe previous builds.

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

