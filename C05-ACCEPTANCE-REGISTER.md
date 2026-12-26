# C05 evaluation register
Evidence names refer to verification/C05 logs or workspace reports. Partial indicates limited coverage. Tests use disposable Chromium contexts.

| Gate | Status | Evidence or scope |
|---|---|---|
| EDU01 — Common Japanese reading correctness. | PARTIAL | C05-EDUCATIONAL-CORRECTIONS, C05-READING and quality.json |
| EDU02 — Sense-specific lexical identity. | PARTIAL | C05-EDUCATIONAL-CORRECTIONS, C05-READING and quality.json |
| EDU03 — Japanese-aware grading. | PARTIAL | C05-EDUCATIONAL-CORRECTIONS, C05-READING and quality.json |
| EDU04 — Alternative valid answers. | PARTIAL | C05-EDUCATIONAL-CORRECTIONS, C05-READING and quality.json |
| EDU05 — Assisted evidence handling. | PARTIAL | C05-EDUCATIONAL-CORRECTIONS, C05-READING and quality.json |
| EDU06 — Exposure versus mastery. | PARTIAL | C05-EDUCATIONAL-CORRECTIONS, C05-READING and quality.json |
| EDU07 — A1 curriculum quality. | PARTIAL | C05-EDUCATIONAL-CORRECTIONS, C05-READING and quality.json |
| EDU08 — A2 curriculum quality. | PARTIAL | C05-EDUCATIONAL-CORRECTIONS, C05-READING and quality.json |
| EDU09 — Advanced curriculum progression. | PARTIAL | C05-EDUCATIONAL-CORRECTIONS, C05-READING and quality.json |
| EDU10 — Korean translation integrity. | PARTIAL | C05-EDUCATIONAL-CORRECTIONS, C05-READING and quality.json |
| EDU11 — Example quality. | PARTIAL | C05-EDUCATIONAL-CORRECTIONS, C05-READING and quality.json |
| EDU12 — Collocation extraction integrity. | PARTIAL | C05-EDUCATIONAL-CORRECTIONS, C05-READING and quality.json |
| EDU13 — Linguistic relationships. | NOT TESTED | C05-EDUCATIONAL-CORRECTIONS, C05-READING and quality.json |
| EDU14 — Counters and specialized vocabulary. | NOT TESTED | C05-EDUCATIONAL-CORRECTIONS, C05-READING and quality.json |
| EDU15 — Grammar accuracy. | NOT TESTED | C05-EDUCATIONAL-CORRECTIONS, C05-READING and quality.json |
| EDU16 — Sentence naturalness. | PARTIAL | C05-EDUCATIONAL-CORRECTIONS, C05-READING and quality.json |
| EDU17 — Reading preparation accuracy. | PARTIAL | C05-EDUCATIONAL-CORRECTIONS, C05-READING and quality.json |
| EDU18 — Furigana accuracy. | PARTIAL | C05-EDUCATIONAL-CORRECTIONS, C05-READING and quality.json |
| EDU19 — Kanji and Hanja consistency. | PARTIAL | C05-EDUCATIONAL-CORRECTIONS, C05-READING and quality.json |
| EDU20 — Assessment isolation. | PASS | isolation.log and journeys.log |
| INT01 — Persistent unified shell. | PASS | restored-smoke and knowledge-flow |
| INT02 — Direct cross-subject navigation. | PASS | unified-flow |
| INT03 — Shared settings. | PARTIAL | unified-flow, knowledge-flow and five-flow |
| INT04 — Shared dictionary. | PARTIAL | unified-flow, knowledge-flow and five-flow |
| INT05 — Unified learning experience. | PARTIAL | unified-flow, knowledge-flow and five-flow |
| INT06 — Unified reading library. | PARTIAL | unified-flow, knowledge-flow and five-flow |
| INT07 — Context preservation. | PARTIAL | unified-flow, knowledge-flow and five-flow |
| INT08 — Five-subject daily review. | PASS | five-flow |
| INT09 — Unified daily workload. | PARTIAL | unified-flow, knowledge-flow and five-flow |
| INT10 — Cross-subject evidence consistency. | PARTIAL | unified-flow, knowledge-flow and five-flow |
| DATA01 — Scheduler compatibility. | PARTIAL | C05-MIGRATION-AND-COMPATIBILITY and backup-browser |
| DATA02 — Exact-target preservation. | PARTIAL | C05-MIGRATION-AND-COMPATIBILITY and backup-browser |
| DATA03 — Transactional review persistence. | PARTIAL | C05-MIGRATION-AND-COMPATIBILITY and backup-browser |
| DATA04 — Checkpoint recovery. | PARTIAL | C05-MIGRATION-AND-COMPATIBILITY and backup-browser |
| DATA05 — Backup completeness. | PARTIAL | C05-MIGRATION-AND-COMPATIBILITY and backup-browser |
| DATA06 — Restore correctness. | PARTIAL | C05-MIGRATION-AND-COMPATIBILITY and backup-browser |
| DATA07 — Duplicate import protection. | PASS | backup-browser and mixed-flow |
| DATA08 — Conflict handling. | PASS | backup-browser |
| DATA09 — Cross-tab safety. | PARTIAL | C05-MIGRATION-AND-COMPATIBILITY and backup-browser |
| DATA10 — Content migration integrity. | PARTIAL | C05-MIGRATION-AND-COMPATIBILITY and backup-browser |
| UX01 — Visual consistency. | PARTIAL | viewport-flow, advanced-flow and unified-flow |
| UX02 — Mobile usability. | PARTIAL | viewport-flow, advanced-flow and unified-flow |
| UX03 — Desktop usability. | PARTIAL | viewport-flow, advanced-flow and unified-flow |
| UX04 — Accessibility. | PARTIAL | viewport-flow, advanced-flow and unified-flow |
| UX05 — Keyboard navigation. | PARTIAL | viewport-flow, advanced-flow and unified-flow |
| UX06 — EN/KO/DE consistency. | PARTIAL | viewport-flow, advanced-flow and unified-flow |
| UX07 — Learning feedback. | PARTIAL | viewport-flow, advanced-flow and unified-flow |
| UX08 — Navigation discoverability. | PARTIAL | viewport-flow, advanced-flow and unified-flow |
| UX09 — Reading usability. | PARTIAL | viewport-flow, advanced-flow and unified-flow |
| UX10 — Audio availability behavior. | NOT TESTED | viewport-flow, advanced-flow and unified-flow |
| PERF01 — Startup. | PARTIAL | C05-PERFORMANCE and c04-smoke |
| PERF02 — First navigation. | PARTIAL | C05-PERFORMANCE and c04-smoke |
| PERF03 — Warm navigation. | PASS | r2-benchmark warm navigation p95 72 ms |
| PERF04 — Search responsiveness. | PARTIAL | C05-PERFORMANCE and c04-smoke |
| PERF05 — Memory stability. | NOT TESTED | C05-PERFORMANCE and c04-smoke |
| PERF06 — Selective loading. | PARTIAL | C05-PERFORMANCE and c04-smoke |
| PERF07 — Offline availability. | PARTIAL | C05-PERFORMANCE and c04-smoke |
| PERF08 — Offline recovery. | NOT TESTED | C05-PERFORMANCE and c04-smoke |
| QA01 — Production build. | PASS | build.log |
| QA02 — TypeScript. | PASS | types.log |
| QA03 — Existing regressions. | PASS | tests.log and isolation.log |
| QA04 — New regression tests. | PASS | tests.log, grammar-disclosure and disclosure-flow |
| QA05 — Browser workflows. | PARTIAL | C05-IMPLEMENTATION-REPORT and C05-REMAINING-LIMITATIONS |
| QA06 — Content validation. | PARTIAL | C05-IMPLEMENTATION-REPORT and C05-REMAINING-LIMITATIONS |
| QA07 — Licensing and provenance. | PARTIAL | C05-IMPLEMENTATION-REPORT and C05-REMAINING-LIMITATIONS |
| QA08 — Recovery and rollback. | PARTIAL | C05-IMPLEMENTATION-REPORT and C05-REMAINING-LIMITATIONS |
| QA09 — No unauthorized external dependencies. | PARTIAL | C05-IMPLEMENTATION-REPORT and C05-REMAINING-LIMITATIONS |
| QA10 — Honest final reporting. | PARTIAL | C05-IMPLEMENTATION-REPORT and C05-REMAINING-LIMITATIONS |

## Browser journeys

| Journey | Status | Evidence |
|---|---|---|
| J01 — Fresh learner onboarding. | PARTIAL | journeys |
| J02 — Complete beginner starting hiragana. | PASS | journeys |
| J03 — Kana lesson pause, reload and resume. | PARTIAL | journeys |
| J04 — Hiragana, katakana and extended kana navigation. | PARTIAL | unified-flow |
| J05 — Handwriting guidance and independent handwriting distinction. | NOT TESTED | — |
| J06 — Vocabulary A1 lesson. | PARTIAL | knowledge-flow |
| J07 — Correct everyday readings for 肉, 眼鏡 and 嫌い. | PASS | reading-flow and lexical.log |
| J08 — Wrong reading and legitimate alternative reading. | PASS | reading-flow, separate marked identity |
| J09 — Kanji detail, stroke order and related vocabulary. | PARTIAL | c04-smoke |
| J10 — Korean Hanja lookup. | PARTIAL | journeys |
| J11 — Grammar explanation and related sentences. | PARTIAL | knowledge-flow |
| J12 — Sentence production and transformation. | PARTIAL | journeys |
| J13 — Global vocabulary search. | PASS | viewport-flow |
| J14 — Inflected Japanese search. | PASS | viewport-flow |
| J15 — Ambiguous Japanese reading search. | PARTIAL | viewport-flow |
| J16 — Korean search. | PASS | viewport-flow |
| J17 — English search. | PASS | viewport-flow |
| J18 — German search and honest fallback. | PARTIAL | viewport-flow |
| J19 — Vocabulary question to dictionary inspection and return. | PASS | knowledge-flow |
| J20 — Exact-answer disclosure during vocabulary review. | PASS | disclosure-flow |
| J21 — Exact-answer disclosure followed by pause and resume. | PASS | disclosure-flow |
| J22 — Exact-answer disclosure followed by reload. | PASS | disclosure-flow |
| J23 — Unrelated lookup during a graded attempt. | PASS | disclosure-flow |
| J24 — Kanji answer disclosure. | PASS | disclosure-flow |
| J25 — Grammar answer disclosure. | PASS | grammar-disclosure |
| J26 — Reading with contextual lookup. | PASS | knowledge-flow |
| J27 — Save a vocabulary item without scheduling it. | PASS | knowledge-flow |
| J28 — Explicitly enroll a saved item. | PASS | reader-flow |
| J29 — Reading preparation with inflected verbs. | NOT TESTED | — |
| J30 — Connected story progression. | NOT TESTED | — |
| J31 — Personal text import. | PASS | subtitle-flow |
| J32 — Subtitle import and cue navigation. | PASS | subtitle-flow (SRT) |
| J33 — Personal token override. | NOT TESTED | — |
| J34 — Vocabulary mining and duplicate prevention. | PARTIAL | reader-flow |
| J35 — Personal notes and personal aliases. | NOT TESTED | — |
| J36 — Counter exercises. | NOT TESTED | — |
| J37 — Collocation exercises. | NOT TESTED | — |
| J38 — Nuance comparisons. | NOT TESTED | — |
| J39 — Practical conversation scenarios. | PARTIAL | advanced-flow |
| J40 — Branching dialogues. | PASS | advanced-flow |
| J41 — Listening with an available Japanese voice. | NOT TESTED | — |
| J42 — Listening without an available Japanese voice. | NOT TESTED | — |
| J43 — Daily review across all five subjects. | PASS | five-flow |
| J44 — Suspension and deferral during mixed review. | PASS | five-flow |
| J45 — Native undo and regrading. | PASS | five-flow |
| J46 — Interrupted review recovery. | PARTIAL | disclosure-flow |
| J47 — Multiple-tab progress conflict. | PASS | backup-browser |
| J48 — Protected assessment isolation. | PARTIAL | journeys |
| J49 — Assessment retake and exposure history. | PARTIAL | journeys |
| J50 — Unified backup export. | PARTIAL | reader-flow |
| J51 — Clean-profile restoration. | PARTIAL | backup-browser |
| J52 — Duplicate import. | PASS | backup-browser |
| J53 — Conflicting populated-profile import. | PASS | backup-browser |
| J54 — Corrupted backup recovery. | PASS | backup-browser |
| J55 — Offline installation. | PASS | c04-smoke |
| J56 — Offline reload and navigation. | PASS | c04-smoke |
| J57 — Interrupted offline installation recovery. | NOT TESTED | — |
| J58 — Offline content update and rollback. | NOT TESTED | — |
| J59 — English, Korean and German switching. | PARTIAL | reader-flow |
| J60 — Light and dark themes. | NOT TESTED | — |
| J61 — Keyboard-only learning. | PARTIAL | viewport-flow |
| J62 — Mobile navigation and exercise completion. | PARTIAL | advanced-flow |
| J63 — Browser Back and Forward. | PARTIAL | entity-smoke |
| J64 — Same-subject deep links. | PARTIAL | unified-flow |
| J65 — Long cross-subject navigation chain. | PARTIAL | knowledge-flow |
| J66 — Recovery after cached-view eviction. | NOT TESTED | — |
| J67 — Daily recommendation changes after completed study. | PARTIAL | journeys |
| J68 — Session progress and due-count consistency. | PASS | five-flow |
| J69 — Unsupported or missing content pack. | PASS | reading-flow, B2 HTTP 503 then retry |
| J70 — Full integrated learning journey from discovery to delayed review. | NOT TESTED | — |
