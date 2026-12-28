# THIEPN Japanese R142-FQ2 — deep interaction and reliability audit

**Baseline:** R142-FQ1.1, `36af8166321f6712549c7fc94c4a3c264b9c41fc`.
**Candidate offline release:** `25ef7017dddca4079f5f0d3c4b2da382697a829b61811d7366a37c15ccf2b7c7`.

The installation-popup failure exposed a weakness in the previous route-entry audit: a route whose default view fits can still have clipped controls, broken focus, or incorrect persistence when a nested control actually opens. This audit therefore opens real controls, performs learner actions, checks state and storage, and injects write/cache failures using disposable browser profiles. It changes no production learner data. There is no feature expansion or paid infrastructure.

## Reproduced defects and repairs

| ID | Observed defect | Evidence before | Fix/retest |
|---|---|---|---|
| D01 | Word detail modal leaves focus on background; Tab escapes; Escape fails | reference-baseline.json | Native top-layer modal; reference-candidate2.json |
| D02 | Kanji modal same | reference-baseline.json | Same reusable top layer; exact native semantics |
| D03 | Save Alias extends beyond 320px panel; 350px scroll vs 286px client | reference-baseline.json | Wrapping input/actions, long alias; persisted alias and zero overflow |
| D04 | Returning to a previously viewed cached dictionary entity shows no modal; same URL also needs deliberate reopen | repeat-baseline.log | Visit identity, explicit same-URL reopen signal; repeat-candidate2.log |
| D05 | Conjugation Dojo sub-mode switch spills 54px EN / 61px DE at 320px | interactive-en.jsonl, interactive-de-ko.jsonl, overflow-probe.log | Responsive wrapping controls |
| D06 | Dictionary import/export grid overflows 13px EN / 6px DE on opened tab | same sweep, overflow-probe.log | One zero-minimum grid track and responsive card padding |
| D07 | Keyboard shortcut guide has no initial focus, Tab hits background | shortcut-overlay-first.log | Native dialog, focus and Escape tested |
| D08 | Question mark and Ctrl+K open hidden competing overlays while native reference dialog active; Escape intercepted | shortcut-overlay-first.log | Guard global shortcuts while native dialog open |
| D09 | Rapid duplicate import creates two custom records and only one deck membership | import-valid-first.log | Immediate lock and atomic repository transaction for custom entries + deck membership + opted-in new targets |
| D10 | Exported quoted CSV containing comma, quote, newline does not roundtrip | import-parser-baseline.log | Shared quote-aware parser and exported header handling |
| D11 | JSON advertised by import screen isn't parsed by mapping handler | import-parser-baseline.log | Explicit array/entries parser and sanitized fields |
| D12 | Invalid first row suppresses later valid same-form row | import-parser-baseline.log | Only valid rows enter duplicate detection |
| D13 | Malformed JSON/quoted field treated as potential CSV valid row | import-parser-baseline.log | Error row and disabled invalid import |
| D14 | Imported custom note/tags silently omitted when exporting (CSV shows empty note, Personal Inbox tag) | import-valid-first.log | Fall back to stored custom metadata; actual export and reload tested |
| D15 | Kana detail panel offscreen bookmark/close: 342px scroll vs 286px panel | kana-modal-first.log | Responsive header wraps, viewport-capped scroll panel |
| D16 | Mixed Kana practice selects word's first associated kana, losing the actual retry identity; random Date.now invalidates seeded replay | candidate3-gates/kana-engine.log, kana-retry-baseline.log | Exact mora association, no unrelated-word fallback, stable seed counter, unlocked learn pool; 100 seeded positive retries and engine tests |
| D17 | Reading inline token clickable only by pointer; span role null/tabIndex -1 | reading-inspector-first.log | Semantic role/tabIndex, Enter/Space with IME/repeat/shortcut protection |
| D18 | Reading character inspector 334px scroll vs 286px panel at 320px, including brush drawer | reading-inspector-first.log | Responsive header and scroll layout; test actual inspector and brush |
| D19 | Delayed Transfer could present example of wrong sense (本 book vs 本店 main branch) then reveal first-sense gloss | transfer-sense-baseline.log | Exact target sense only; skip missing contexts; matched translation/gloss. Actual corrected exercise shows 机の上に本があります。 and book, unchanged reviews. |
| D20 | Compound Builder card advertised constituent-kanji inference but ran generic recall | actual candidate5 games-probe.log first prompt 問題, source buildGameQuestions | Uses existing five curated transparent/non-compositional compound items, constituent clues and proper scoring. |
| D21 | Homophone challenge selected near-synonym groups and unrelated distractor readings | candidate5 games-probe.log prompt Natural or observed shift/transformation; source group logic | Only homophone groups and same normalized reading alternatives. |
| D22 | Practical Travel Sprint sampled academic graph/data trends | candidate5 games-probe.log "From the graph, a trend of ... can be observed" | Existing verified travel/dining/directions/etc situation pool exclusively. |
| D23 | Kotoba game falsely displays Completed even when result persistence fails | fq2-final/verification/deep-audit/game-fault-baseline.log GAME_FALSE_SUCCESS true, no durable record | Await commit, explicit error, guard repeated answer/next/launch, no duplicate labels. Candidate7 game-fault-final7.log confirms no false result. |
| D24 | Kana quiz displayed Game Complete and swallowed failed persistence | kana-game-fault-baseline.log true, no durable record | Commit before updating history; saving/saved/failed display; successful and injected failure candidate7 tests pass. |
| D25 | Launching Context Puzzle internally left URL as games, making mobile picker return to games a same-URL no-op | context-return-baseline.log CONTEXT_ROUTE tab=games, PICKER_RETURN false | Use unified navigation for context link; handle same URL with local tab mismatch. |

## A01–A12 scope

- A01: source interaction inventory and actual reachable route/control ledgers.
- A02: native/custom dialog focus, Escape, nested controls, responsive clipping, install guide.
- A03: navigation, tab/disclosure transitions, repeated references and game-picker return.
- A04: responsive viewport, EN/DE/KO, contrast, keyboard interaction and appearance.
- A05: vocabulary, kana, kanji and real games/review flows.
- A06: grammar, sentences, reading, listening, integrated learning and delayed transfer.
- A07: grading/scheduling invariants, placement and session recovery.
- A08: transactional import/export, backup, interrupted sessions and injected failures.
- A09: offline package hashes, interrupted download, cache corruption and quota-constrained upgrade.
- A10: loading indicators and local performance comparison.
- A11: protected curriculum invariants and editorial samples.
- A12: production build, type checking and exact-source release qualification.

## Reproduction

Run `npm ci` and `npm run build`. Use `CHROME_PATH=/path/to/chromium PREBUILT=1 PREVIOUS_DIST=/path/to/previous/dist npm run qualify:deep`. The qualification runner records individual gate results and fails on failed or unverified mandatory gates. Run `node scripts/coverage-summary.mjs` against the output for the conservative interaction ledger. Synthetic test profiles contain no user data. Baseline and intermediate test results are not interchangeable with final-candidate results.

## Verified behavior and coverage boundaries

- Exact build and typecheck passed. Automated test executions: root 172 passed (7 historical fixtures unavailable and skipped), Bunshō 156 passed, Kana 23 passed, targeted import/transfer 6 passed. These are suite execution counts; do not sum them as unique test definitions.
- Actual 320×450 interaction sweep across 72 route variants in three locales: 216 entry inventories and 270 opened tab/disclosure actions; 270 passed, none failed or unverified within this sweep. Source analysis inventoried 1,975 JSX interaction sites, 1,905 import-reachable. Runtime inventory observed 38,675 control instances (17,944 route/locale/state signature combinations); repeated controls are not separate functionality.
- Conservative literal-ID reconciliation cannot link most conditional, dynamic or non-ID sites to independently exercised controls. The source ledger explicitly marks 1,931 sites unverified and 44 observed but not independently mapped to a particular action; representative end-to-end fixtures independently supply additional behavioral evidence. The test suite does not establish 100% reachable action or branch coverage.
- Exact browser fixtures test real dialog open, keyboard focus, Escape, long alias persistence, repeated reference reopening, CSV/JSON parsing, duplicate import, atomic failure/retry, reading inspector, corrected delayed transfer, all 11 scored vocabulary games, context picker navigation, Kana game completion and injected write failure. No production learning profiles were touched.
- Protected counts: 11,057 vocabulary entries, 15,769 Korean-gradable senses, 2,136 kanji (all have eligible contextual coverage), 420 grammar targets and 1,260 contextual feedback explanations, 5,420 sentences, 260 readings. Structural audit reports no problems or warnings. Editorial samples (25 vocabulary and 10 grammar targets) are not independent native-speaker certification.
- Remaining limits: physical-device iOS and Android native app installation, device-specific speech/microphone permission and voice availability, screen-reader hardware, all user-data/history combinations, all possible concurrent/multi-tab states, and independent Japanese linguistic review were not exhaustively certified. Four moderate build-chain dependency advisories were recorded; no high/critical vulnerabilities were reported in the audit snapshot. No compatible automatic dependency update was imposed on the already-qualified build.
- Build awareness: the exact final release is not the earlier candidate4; that candidate passed its own 46/46 gates, but subsequent game/transfer changes were separately reprobed and the final candidate qualification was resumed from recorded exact-build results after the cloud computer suspended. One shortcut overlay test's initial timeout occurred before the dictionary workspace was ready; the corrected readiness fixture subsequently passed all six interaction assertions on the same exact build. The failed first attempt remains recorded.

- Exact final responsive matrix: 432 route/locale/viewport observations, zero failures, unnamed controls or page errors. Contrast sweep: 114 route/theme observations, zero detected low-contrast text, horizontal overflow, unnamed controls or browser errors. The size heuristic flagged three observations of 16px-high inline attribution/license links, not primary action controls; these remain a bounded accessibility observation rather than a full physical touch-target certification.
- Offline: interrupted download resumed and verified all 1,110 files by integrity check; all eleven core routes opened completely offline without page errors. Corrupt cache recovery and separate optional pack recovery passed.
- A two-release upgrade from the retained production predecessor R142-FQ1.1 passed under a strict 55 MiB Chromium quota (57,671,680 bytes), preserving the synthetic learner state, verifying the updated cache and preventing unbounded old-cache accumulation.
- All 36 theme buttons, responsive customization, saved appearance creation/deletion, export/import, system reload/reset and actual learning-screen typography passed on the exact final build.

## Exact-final qualification decision

**GO within the explicitly tested scope.** The exact R142-FQ2 build passed **54/54 mandatory gates**, with no remaining failed or unverified gate. The build itself also passed. This is not a claim that every possible user action or physical-device behavior has been certified. The source-action ledger remains conservative and the limitations above are part of the result.

Measured local navigation performance (ms; median / descriptive p95, n=3 direct launches and n=9 warm routes per version and route):

| Route and state | Baseline | Candidate |
|---|---:|---:|
| today, page-launch | 1214 / 1461 | 1112 / 2406 |
| context, page-launch | 1484 / 2652 | 1448 / 1936 |
| dictionary, page-launch | 1135 / 1182 | 1108 / 1119 |
| today, warm-route | 152 / 299 | 104 / 216 |
| context, warm-route | 88 / 238 | 80 / 545 |
| dictionary, warm-route | 84 / 307 | 81 / 208 |

All six measured medians improved modestly, but cold Today and warm context had larger observed p95 values. The small local Chromium sample does not support a universal latency or tail-regression claim. The full result records 72 measurements.

The accompanying [machine-readable evidence](R142-FQ2-EVIDENCE.json) lists all gates, their final status, runtime scope, previous shortcut timeout and evidence log hashes. Reproduce from the exact source rather than treating this report as a proof of perfection.
