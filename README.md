# THIEPN Japanese · C05.1 R142-FQ1.1 (0.5.1)

[Open the learning app](https://japanese.thiepn.dev/)

An offline-first Japanese learning workspace combining Foundations (kana), Kotoba (vocabulary and kanji), and Bunshō (grammar, sentences, reading, listening and production). Shared English, Korean and German interface; no account required.

## Start learning

- **Today:** select available time, continue saved sessions, complete due reviews, repair specific mistakes, then learn or practice. Personalize your learning goal and course levels.
- **Learn:** browse the seven academies and the ten A1.1–C1.2 course bands. Vocabulary and kanji have independently selectable A1–C1 levels.
- **Practice:** 44 searchable activity routes across seven skill groups, including contextual vocabulary, kanji, sentence construction, extended writing, conversation, shadowing, retelling, listening and diagnostic checkpoints.
- **Review:** native scheduled reviews and exact mistake recovery. Corrected, assisted and self-reviewed evidence are distinguished; completion is not proficiency certification.
- **Library:** search the course/reference material, personal texts, favorites and saved words. Use Ctrl/Cmd+K to search.
- **Settings:** light/dark/system and AMOLED presets, custom accents/layout, voice settings, progress reports, offline status and device transfer.

## Current release inventory

| Learning material | Count |
|---|---:|
| Curriculum vocabulary entries | 11,057 |
| Korean-gradable vocabulary senses | 15,769 |
| Grammar targets / lessons | 420 / 112 |
| Jōyō kanji | 2,136 |
| Canonical course sentences | 5,420 |
| Reading passages / comprehension questions | 260 / 649 |
| Contextual vocabulary / active kanji exercises | 150 / 40 |
| Active retelling passages / evidence questions | 50 / 120 |
| Extended listening scenarios / questions | 10 / 30 |
| Proficiency checkpoint questions | 60 |
| Conversational pragmatics questions | 30 |
| Guided and extended writing tasks | 70 |
| Shadowing rounds | 20 |
| Searchable practice routes | 44 |

These are catalogue counts, not independently certified educational coverage. The selected course vocabulary has 11,052 of 11,057 primary meanings available to Korean grading; five documented entries remain reference-only. Earlier phase reports provide source history. See [current limitations](C05.1-REMAINING-LIMITATIONS.md) and [R126 release notes](C05.1-R126-REPORT.md).

## Offline study and progress transfer

Study records stay in the current browser profile and origin. In Settings download/resume offline content, then verify all 1,110 files before relying on offline access. Text assets are losslessly compressed in browser storage where supported; the full logical content remains available. Optional licensed vocabulary recordings are downloaded separately. Browser storage may be evicted; requesting persistent storage can reduce that risk but is not guaranteed. Japanese speech and microphone availability depend on the device, installed voices and permissions.

To move to a different device, use **Settings → Progress transfer → Export progress file**. The file preserves all three academies, native review schedules, learner-created content, settings and available recordings; older archived imports are excluded. On the other device choose the file and inspect the preview. Import without replacing preserves existing academy data; explicit replacement uses the incoming state instead and makes the prior device state recoverable. Histories are not merged and this is not automatic synchronization. Complete backup export remains available separately.

Do not clear site data when updating. Use Settings → Check for app update and Apply update after saving your session. If other Japanese tabs or installed windows are open, close them and reopen the app to activate the waiting service worker. A preexisting tab can retain the previous release until closed. Native progress saves use revision checks, so reload if another tab has modified the data.

## Development and local use

Node 24 is the supported build environment.

```sh
npm ci
npm run check
npm run check:release
npm run build
npm start
```

Open http://127.0.0.1:42837/ and keep the origin and browser profile stable. The development server uses a separate storage origin and does not install the production worker. For a built directory, `node serve-r73.mjs` serves dist on the same loopback port without npm dependencies; the historical START-R73 scripts remain compatible. See RUN-R73.txt for launcher details; its R73 release status is historical.

The production site is the existing Vercel project, serving the GitHub main branch. No paid services or external learner-data synchronization are required. The minimal shell installs automatically; the full content catalogue is available as a resumable offline download; R119 reduced the initial JavaScript entry substantially but did not remove the offline curriculum.

### Verification

`npm run check:release` checks current catalogue identities, counts, answer/model assembly, localized fields, canonical sense links and the sentence directory. `npm run build` regenerates search/occurrence links, validates source content integrity and produces the service worker. `npm test` includes the current lexical grader and reliability checks. Seven source-ledger comparisons are explicitly skipped when their historical private authoring files are unavailable. Other historical tests remain available with `npm run test:isolation`, `npm run smoke` and `npm run smoke:r2`. Browser scripts need a compatible Chromium executable and disposable profile. Do not interpret historical verification as a fresh physical-device or real-user test.

### Architecture and provenance

- `main.tsx` joins original workspaces; `repository.ts` owns the shared IndexedDB store and revision-safe progress transfer. `lookup.ts` loads matching source packs.
- `t`, `k`, `b` are Foundations, Kotoba, Bunshō. The shared contract remains `t/src/convergence/sharedContract.ts` (SHA-256 c51b91c8cfc1aa4a07161fabcfb32185c1cae73d5ab55e10088e7434f919bcb0). No schedule conversion or change to persistent native IDs.
- FSRS-6, Bunshō FSRS-4.5 grammar, and SM-2-style sentence records retain their existing policies. `crosswalk.mjs` verifies all 19 Kotoba pack digests and source identity relationships; a candidate link is not automatically a contextual sense assignment. Ordinary search excludes the protected assessment inventory.
- See C05-IMPLEMENTATION-REPORT.md, C05.1-ATTRIBUTION.md, k/public/credits.json, k/public/font-licenses and t/THIRD_PARTY_NOTICES.md for source and font attribution. Foundations and Bunshō were integrated from the named P05 archives. The available Kotoba upstream source was the verified earlier production archive. Historical source archives and private editorial ledgers are retained separately; they are not present in this public checkout.
- For the current release, build from the checked-in frozen content packs. Do not run older editorial regeneration commands without the separate authoring archive. Use exact-sense edits for future lexical corrections and preserve the existing source IDs.
