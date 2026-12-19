# THIEPN Japanese C04-R · Local product revision

Open http://127.0.0.1:42837/ with npm start. C04 remains available in the separate verified THIEPN-Japanese-C04-MAX.zip snapshot. No standalone database, original archive or external repository was modified.

## Architecture and preservation

- ProductShell stays mounted. One primary navigation, activity row, search dialog, progress indicator and shared stylesheet replace three runtime header paths, application selectors and CSS text swapping. Legacy query links remain accepted. The vocabulary and kanji pages share the same provider. The course module is cached. Route imports overlap the repository flush.
- Search indexes ordinary sentences, grammar, readings and curated words and expressions. It also checks kanji, lexical candidates, vocabulary notes and saved reader documents. Exact forms remain candidates. Lexical detail retains the original examples, kanji, usage and study actions. The index is requested on demand. The 60,003 identity locator is separate from dictionary record packs.
- General settings cover interface language, appearance, motion, Japanese voice and speed, offline verification and full backup. Subject tabs retain specialized assistance, study and retention preferences. Existing host storage, import provenance and conflicting-history safeguards remain. Changing a setting does not convert scheduler records.
- Today and Review coordinate the daily plan and subject counts. Due work can continue directly in another subject using the queue controls. Each subject still owns the current exercise batch, evaluation and undo. The guided sentence workout is available under Practice for 5, 10 or 20 minutes.
- The build checks the 19 pack digests and 60,003 identities. The content sources retain 11,000 curated words and 2,136 Jōyō kanji. The ordinary index build checks 420 grammar targets, 5,420 sentences and 260 readings. Foundations kana, both FSRS-6 configurations, grammar FSRS-4.5 and sentence SM-2 remain intact. No scheduler math, grading, alias policy or assessment dataset was rewritten.

## Measurements

Chromium on the same local machine, two alternating fresh profiles per build using speed.mjs. The original C04 build was extracted from the recovery archive. Service workers were blocked for timing. The clock runs from host navigation until a representative visible element and one additional animation frame. These are rendering proxies, not guarantees of input latency. The first visit is per destination in the sequence below. Kanji shares material already initialized by Vocabulary.

| Destination | C04 first visits ms | C04-R first visits ms | C04-R repeat range ms |
| --- | --- | --- | --- |
| Kana | 291, 426 | 315, 272 | 16–35 |
| Vocabulary | 256, 243 | 185, 194 | 32–34 |
| Grammar | 1880, 1881 | 359, 337 | 31–49 |
| Kanji | 79, 265 | 64, 235 | 23–34 |
| Library | 35, 28 | 15, 13 | 6–15 |

The baseline CPU profile identified synchronous grammar regex matching and sorting across the entire sentence corpus. prepare.mjs runs the original matcher under Node and writes the linked IDs, verification metadata and reading references for browser use. The initial independent grammar measurement was 1,895 ms. In a separate post-build run, kana took 851 ms and repeat visits peaked at 138 ms. Universal search from Today took 837 ms to the first visible 食べる match and 200 ms on repeat. 図書館 took 225 ms. The latter timings include input debounce and search indexing. Cold-start targets remain variable.

## Verification

TypeScript and production build succeeded. All 84 automated tests passed and the separate held-out assessment isolation check passed. All eight Chromium workflows exited successfully. See verification/R for logs, statuses and 32 desktop and mobile captures. The pre-existing browser scripts were updated to use the replacement navigation and search controls.

- unified-flow checked DOM identity of the persistent header, vocabulary to grammar, reading to grammar and back to the same passage at scroll 420, global search to 食べる detail, contextual return, sentence practice and German dark-mode navigation at 390 px.
- c04-smoke checked the five destinations and an offline reload with all 19 cached pack hashes verified before opening kana.
- journeys and restored-smoke checked kana checkpoints, Hanja, an assessment with exposure history, no ordinary review credit and repeated import handling.
- review-flow and shared-smoke checked grammar and sentence grades, persisted event IDs, unchanged suspension, three restored domains and text sharing without new reviews. reader-flow and entity-smoke checked mining, opt-in targets, transformation input, host downloads and dictionary return without document reload.

## Remaining work

The shell is persistent but domain views retain local histories and some specialized toolbars, layouts and English fallback labels. Some in-progress subviews depend on native checkpoints and can reset on a new deep link in the same subject. Review transitions remain learner-selected. Search returns limited groups and does not index every private annotation or every reference gloss. The 602 held-out items are isolated by application policy. The production worker precaches about 108 MiB. Physical device audio, storage eviction, every advanced exercise, all review combinations and interrupted installs remain unqualified. No deployment or release qualification was performed.
