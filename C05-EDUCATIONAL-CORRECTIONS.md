# C05 lexical corrections

Run `py -X utf8 k/audit.py` and `node --import tsx k/c05-lexical.mjs` from the repository root. Both passed locally. The first checks manifest hashes, curriculum membership, three A1 lessons, KanjiVG counts and Korean eligibility. The second runs the exercise generator and evaluator. The optional --apply switch is only for the original C04-R2 packs.

## Inventory

| Measure | Before | C05 |
|---|---:|---:|
| A1 / A2 / B1 / B2 | 800 / 1200 / 2000 / 3000 | unchanged |
| C1 | 4000 | 4001 |
| Dictionary union | 60003 | 60003 |
| Curriculum identities | 11000 | 11001 |
| Senses | 18422 | 18423 |
| Korean-gradable senses | 7778 | 1252 |
| Example assignments | 18052 | 18056 |
| Distinct Japanese example texts | 12913 | 12920 |
| Korean example translations | 30 | 38 |
| Senses with examples | 11950 | 11950 |
| Active collocations | 3307 | 560 |
| Quarantined collocations | 0 | 2747 |
| Kanji with Korean meanings | 2130 | 2136 |

## What changed

The reference union already had 1257240. Its independent adjective sense now has a curriculum record. The suffix 2796330 remains separate. Two other ordinary identities moved to A1 with their original IDs. The engine accepted にく, めがね and きらい and rejected the marked alternatives on those prompts. 薬, 地下鉄 and 交番 displaced 自明, 前年 and 同年. See k/public/data/c05-changes.json for eleven moves and one addition. No mastery or aliases transfer across IDs. Lesson membership has changed, so old completion percentages may differ. The complete level structure has not received editorial review.

Korean eligibility is restricted to curated overrides with nonempty glosses. POS matches and Hanja corroboration remain reference material. New edits include どうぞ permission, どうも, っぽい and sense-separated Korean for 肉. The engine no longer automatically accepts arbitrary comma or slash fragments of qualified glosses. Eight new bilingual examples replaced four questionable assignments on marked identities. These are development-time editorial edits, without independent native review. Existing curated overrides are not guaranteed accurate.

The extracted collocations lacked dependable predicate alignment and their generated translations could mislead even when a Japanese span matched. Retained the 557 original curated records and corrected three against their supplied source sentences (公金を悪用する, 学校を早退する, 動議を出す). The other 2747 extracted candidates, including 父親を尊い, remain inspectable by ID in k/docs/c05-quarantine.json. This is a conservative loss of active coverage. The complete extractor, retained catalog, secondary embedded associations and historical links need further validation. No full-catalog naturalness claim.

Kanji displayed counts follow the installed KanjiVG path count. The previous dictionary count is preserved as dictionaryStrokeCount on mismatches. Added six missing Korean meanings. No inferred Korean pronunciation was added to missing entries.

## Provenance and limits

Source records retain JMdict, Tatoeba and KanjiVG provenance and original attribution in the packs and manifest. The new examples and gloss corrections are project edits. Regenerated the identity index with the bundled script. These checks do not certify licensing, learner migration, full form restrictions, all contextual meanings, relations, counters, pitch, advanced progression, or example naturalness.
