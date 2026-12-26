# Content quality

Run node content-check.mjs after npm run build. It checks every curriculum ID, core reading presence, sense references, target substring boundaries, conditional Korean grading flags, and generated grammar membership. The 11,001 entries yielded 76 written forms with multiple curriculum readings. These are review candidates, not errors. See verification/C05/quality.json. Zero findings on structural assertions do not establish naturalness, meaning, level, accent or translation equivalence.

The lexical counts, decreases and scope are recorded in C05-EDUCATIONAL-CORRECTIONS.md. C05-READING.md covers 35 contextual corrections. No new corpus was imported. The build asserts 420 grammar targets, 112 lessons, 5,420 canonical sentences and 260 readings. The existing isolation test checks the protected pool separately. The existing kana corpus was retained without exhaustive revalidation.

## Provenance

verification/C05/quality.json includes the packaged attribution entries for JMdict, KANJIDIC2 and KRADFILE, KanjiVG, Unihan and Wiktionary extracts. See k/public/data/manifest.json, k/public/font-licenses and the upstream notices. The Japanese examples retain source metadata including Tatoeba references. The edited examples, glosses and links are application edits. Check k/public/data/c05-changes.json, k/docs/c05-quarantine.json and reading-corrections.json. Source terms and attribution completeness were not independently cleared for publication.
