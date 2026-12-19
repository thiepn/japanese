# THIEPN Japanese C04-R2 · Personal evaluation

Open http://127.0.0.1:42837/ with npm start. Keep the same browser profile and port for local data. The verified C04-R archive has SHA-256 8f0d0e4f2049d2ada865ef444bbd7aa1d6242db39a6d8e7bf79ded7fdabed5b1. C04 and the original source archives remain separate. The R report and all 32 earlier screenshots remain in the workspace.

## Changes

- Search starts loading the ordinary index when opened. Curated vocabulary, kanji, texts and personal results can render before slower reference pack resolution. Inspect opens a navigable detail panel over the current question. Related grammar, character information, examples, collocations and readings come from the source records and ordinary corpus. Text overlap is a suggestion, never a confirmed contextual sense. Saving a word adds its ID once to THIEPN · 栞 without scheduling it.
- Recent course, reference and word views can survive same-subject navigation. A bounded cache and native checkpoints limit memory use. Vocabulary study remains mounted during reference visits. Reading, vocabulary and practice selectors now use common button states. Kana, word and sentence sessions share an accessible question position meter. Subject exercise formats and scoring remain specialized.
- The general profile adds explanation language and translation visibility for supported views. Answer language remains separate. Reference explanations fall back to labeled English where necessary. The shared theme, voice, motion, budget, backup and offline controls remain available. Native assistance and scheduling preferences remain specialized.
- Start daily review creates an IndexedDB session identity and an exact list of currently eligible scheduled targets, with optional subject filters. Round progress compares original and current native review counters by application, target, type, ability and sense. Suspended or unavailable items are deferred. Undo that restores native counters also restores outstanding work. Progress does not indicate correctness. The host checks pending writes before automatic transitions and keeps native grading, event deduplication and revision checks. The summary is separate from the durable native review histories.

## Performance

Headless Chromium 153.0.8010.12 on Windows 10.0.22631, AMD Ryzen 7 5800H. The production worker was installed, the browser context taken offline and five new pages opened in sequence. Each page visited kana, vocabulary, kanji, grammar, sentences and Library, then repeated the sequence twice. Search used five additional pages with one initial and one repeat query each. The app cache and browser process were shared. These are first visits in a fresh document with installed assets. They exclude installation time.

| Test | n | Visible median / p95 ms | Keyboard median / p95 ms |
| --- | ---: | ---: | ---: |
| First navigation | 30 | 118 / 275 | 149 / 315 |
| Repeat navigation | 60 | 21 / 53 | 38 / 84 |
| First search | 5 | 236 / 268 | 286 / 323 |
| Repeat search | 5 | 236 / 376 | 260 / 403 |

Visibility uses the first animation frame with a laid-out destination marker. Readiness requires a visible enabled control to take focus and Tab to move focus. Search times include filling the input, finding the Inspect control and using Enter to display the detail heading. The latter does not wait for every related example. The samples are small, particularly for search. See verification/R2/measurements.json and r2-benchmark.log for observations and per-route results.

Separately, lookup-speed.mjs with the worker disabled measured 835 ms on C04-R before editing and 351 ms on R2 for the first 食べる result. The previous report measured 837 ms. A separate cold kana timeline reached the heading and completed storage by 84 ms, scrolled from 91 to 155 ms and returned the next measured animation frame at 847 ms. CPU profiling was predominantly idle. Additional runs took 160, 145 and 186 ms. The outlier remains unresolved. It should not be attributed solely to IndexedDB, fonts or scrolling.

## Verification

The production build and TypeScript check passed. All 84 prior tests and three round tests passed, plus the separate held-out assessment isolation check. All eleven browser workflows passed. See verification/R2 for logs, statuses and 40 screenshots. Compare kana.png, vocabulary.png, grammar.png, practice.png, reader.png and mobile-grammar.png with verification/R. Run npm run smoke:r2 for the user journeys and node r2-benchmark.mjs for the installed-content measurements with CHROME_PATH set.

- knowledge-flow retained the mounted vocabulary question and furigana control across grammar and kanji inspection. Saving 食べる left passage a11-u03 at scroll position 480, with one saved word and zero review events.
- mixed-flow paused and resumed one session and graded grammar and sentence work without manually switching subjects. Two distinct event IDs persisted, the suspended sentence stayed unchanged, and the final summary showed 2/2. Unit checks also covered identity, assistance without scheduler progress, filters, undo and deferral.
- advanced-flow completed restaurant and station branching conversations at widths 1280 and 390. Both completion IDs persisted without review credit. The other workflows exercised the global shell, German dark mode, Korean Hanja, protected assessment exposure, kana checkpoint recovery, transformations, personal notes, host exports, import conflicts and offline access. All 19 cached pack hashes matched.
- No new curriculum was generated. The same canonical inventory, 60,003 lexical identities, 11,000 curated words, 2,136 Jōyō kanji, 420 grammar targets, 5,420 sentences, 260 ordinary readings and protected inventory remain. No changes were made to grading restrictions, alias scope or the four scheduling algorithms.

## Limits for evaluation

The tested automatic round used grammar and sentence work. A continuous five-subject round was not verified. Native caps, unfinished checkpoints or an unavailable activity can require manual intervention. The daily coordinator tracks changes to the planned targets while paused too. New due items can wait for another round. Its current-day plan is local, separate from the migration bundles. Native undo remains scoped to the current renderer. It is not a cross-subject undo stack.

Temporary Inspect preserves context best. Opening many full routes can evict older subviews. Reload recovery depends on native checkpoints and does not restore every in-memory draft. Related material is based on available authored metadata and text matches, without a complete learner-specific prerequisite model. Some advanced screens retain specialized controls and English fallbacks. The verification covered representative activities, not every screen, audio device, scheduler combination or browser. No release qualification or deployment was performed.
