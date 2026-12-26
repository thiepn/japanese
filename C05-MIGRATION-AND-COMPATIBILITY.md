# C05 data compatibility

The active IndexedDB database remains thiepn-japanese-unified v1. The learner schema and scheduler state formats are unchanged. Existing revision checks remain on the same per-domain transactions as the associated event writes. Standalone stores are untouched. This update performs no automatic transfer of mastery between identities.

## Export and restore

New exports use thiepn-2 with C05 content metadata and a SHA-256 checksum over the serialized envelope excluding the checksum. This detects accidental edits, including reordered keys, and supplies no authentication. thiepn-1 exports and supported standalone imports remain readable. Preserve a pre-update export when returning to an older app, since the older reader does not support thiepn-2.

Exports read the shared state, evidence ledger, original archives and module revisions within one read transaction after exporting native records. A mismatching revision stops export. Shared review rounds and deduplication keys are included. Archives retain original imported files verbatim and may grow after repeated restore/export cycles. The import size limit is 256 MiB. Missing optional audio stays missing. Included audio requires a distinct recording ID, audio MIME type, valid base64 and matching declared length when given. Data URIs and non-audio attachments are unsupported.

Use host.ingest(text,true) for a validation-only preview. Restore uses one transaction and only inserts absent domains. Existing histories win. Incoming conflicts remain in the originals array of the next export, from which the original JSON string can be recovered into a separate profile. No automatic history merge occurs. Shared profile, collection and round changes are skipped on module conflicts. Reload after import. Take a separate backup before importing. A clean browser profile is the recovery route for comparing histories without modifying the current one. There is no one-click rollback of a completed import.

## Offline

One Workbox worker retains the previous active version until clients close. JSON precache entries now include build-derived integrity digests. A failed installation cannot normally activate as the replacement worker. Keep the existing tab open until study is saved. Close all tabs and reopen to pick up a waiting update. Cache quota recovery, simulated interruption, manual rollback, selective installation, physical devices, attachment codecs and concurrent multi-domain stress remain incompletely verified. Ordinary offline use still requires full initial installation.

## Verification

Run node --import tsx --test backupSafety.test.ts (four checks passed during implementation). Run node backup-browser.mjs after building for disposable-profile two-tab, corruption, dry-run, duplicate and conflict checks. Use mixed-flow.mjs and five-flow.mjs for scheduler-state assertions. Consult the verification logs for actual browser outcomes.

## Disclosure and import boundaries

Disclosure markers use origin-local storage with a target and ability revision or session key. They are outside portable backups. Importing into a different profile does not transfer these in-progress markers. Previously discarded document suffixes cannot be recovered without the original file. The new reader accepts files up to 8 MiB. The saved source text is retained beyond the analysis window. The host backup import uses a confirmation after the validation preview.
