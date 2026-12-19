# Five-subject daily review

Run npm run build followed by npm run test:five with Playwright Chromium installed or CHROME_PATH set. The test starts its own local production preview on port 4276 and uses a fresh browser context with service workers blocked. It seeds overdue targets through the host repository, then uses the real controls and automatic handoffs.

## Fixes

Finished vocabulary batches now release their study context so kanji can start. React Activity reconnects preserve the current question and draft. Kanji meaning targets retain their meaning exercise even after multiple direct successes. Vocabulary and kanji checkpoints include the final event, and rejected commits no longer advance the queue. Sentence regrades after undo use a distinct event identity.

## Verification

The same round progressed from kana through vocabulary, kanji, grammar and sentences. The typed vocabulary answer survived pause and resume. Suspending one grammar target left the second available. Undo of the first sentence reversed progress from five to four and restored the review count. After regrading and completing the last sentence, reload showed six completed, one deferred and zero remaining. Seven distinct audit events include the undone grade. An already suspended sentence remained unchanged.

See verification/R2/five.log and five-summary.png. TypeScript, production build, 87 regression tests, assessment isolation, mixed-flow and review-flow passed. This covers in-tab draft resume and reload of completed results. It does not establish unsent draft recovery after browser termination or exercise every subject's undo and suspension controls.
