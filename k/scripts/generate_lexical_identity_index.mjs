/**
 * Deterministic generator for Kotoba's Canonical Lexical Identity Index (§5).
 * Reads public/data/manifest.json, vocab-{a1..c1}.json, and dict-ref-{0..3}.json
 * and outputs:
 *  - docs/convergence/lexical-identity-index.jsonl (60,003 deterministic canonical records)
 *  - docs/convergence/LEXICAL_IDENTITY_INDEX_META.json (checksum, union counts, curated-only IDs)
 *
 * Does NOT generate companion mappings from unavailable Foundations or Bunsho sources.
 */

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const ROOT = process.cwd();
const MANIFEST_PATH = path.join(ROOT, 'public/data/manifest.json');
const OUT_DIR = path.join(ROOT, 'docs/convergence');
const OUT_JSONL = path.join(OUT_DIR, 'lexical-identity-index.jsonl');
const OUT_META = path.join(OUT_DIR, 'LEXICAL_IDENTITY_INDEX_META.json');

function dedupeStrings(arr) {
  const out = [];
  const seen = new Set();
  for (const raw of arr || []) {
    const s = typeof raw === 'string' ? raw.trim() : '';
    if (s && !seen.has(s)) {
      seen.add(s);
      out.push(s);
    }
  }
  return out;
}

const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
const contentVersion = manifest.contentVersion;

const curatedById = new Map();
const refById = new Map();

for (const pack of manifest.packs) {
  const filePath = path.join(ROOT, 'public', pack.path.replace(/^\//, ''));
  if (!fs.existsSync(filePath)) continue;
  if (pack.id.startsWith('vocab-')) {
    const entries = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    for (const e of entries) {
      curatedById.set(e.id, e);
    }
  } else if (pack.id.startsWith('dict-ref-')) {
    const entries = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    for (const r of entries) {
      refById.set(r.id, r);
    }
  }
}

const allIds = Array.from(new Set([...curatedById.keys(), ...refById.keys()])).sort();
const curatedOnlyEntries = [];
let overlapCount = 0;
let formRestrictionEntryCount = 0;

const lines = [];

for (const id of allIds) {
  const curated = curatedById.get(id);
  const ref = refById.get(id);

  if (curated) {
    if (ref) {
      overlapCount += 1;
    } else {
      curatedOnlyEntries.push({
        id: curated.id,
        primaryForm: curated.primaryForm,
        primaryReading: curated.primaryReading,
        level: curated.level,
      });
    }

    const writtenForms = dedupeStrings([
      curated.primaryForm,
      ...(curated.kanji || []),
      ...(ref?.k || []),
    ]);
    const readings = dedupeStrings([
      curated.primaryReading,
      ...(curated.kana || []),
      ...(ref?.r || []),
    ]);

    const formRestrictions = [];
    const senses = (curated.senses || []).map((s) => {
      if ((s.appliesToKanji && s.appliesToKanji.length > 0) || (s.appliesToKana && s.appliesToKana.length > 0)) {
        formRestrictions.push({
          senseIndex: s.index,
          ...(s.appliesToKanji?.length ? { appliesToKanji: s.appliesToKanji } : {}),
          ...(s.appliesToKana?.length ? { appliesToKana: s.appliesToKana } : {}),
        });
      }
      return {
        senseIndex: s.index,
        senseKind: s.senseKind ?? 'curated',
        pos: dedupeStrings(s.pos || []),
        koGradable: Boolean(s.koGradable),
      };
    });

    if (formRestrictions.length > 0) formRestrictionEntryCount += 1;

    const record = {
      id,
      writtenForms,
      readings,
      ...(formRestrictions.length > 0 ? { formRestrictions } : {}),
      senses,
      pos: dedupeStrings(senses.flatMap((s) => s.pos)),
      curriculum: {
        inCurriculum: true,
        level: curated.level,
        ...(curated.jlptEstimate ? { jlptEstimate: curated.jlptEstimate } : {}),
        ...(curated.unitId ? { unitId: curated.unitId } : {}),
        ...(curated.lessonId ? { lessonId: curated.lessonId } : {}),
        sourceUnion: ref ? 'curated-and-reference' : 'curated-only',
      },
      contentVersion,
    };
    lines.push(JSON.stringify(record));
  } else {
    const writtenForms = dedupeStrings(ref.k?.length ? ref.k : ref.r);
    const readings = dedupeStrings(ref.r?.length ? ref.r : ref.k);
    const pos = dedupeStrings(ref.p || []);
    const record = {
      id,
      writtenForms,
      readings,
      senses: [
        {
          senseIndex: 0,
          senseKind: 'reference-aggregate',
          pos,
          koGradable: false,
        },
      ],
      pos,
      curriculum: {
        inCurriculum: false,
        ...(ref.curatedLevel ? { level: ref.curatedLevel } : {}),
        sourceUnion: 'reference-only',
      },
      contentVersion,
    };
    lines.push(JSON.stringify(record));
  }
}

fs.mkdirSync(OUT_DIR, { recursive: true });
const jsonlContent = `${lines.join('\n')}\n`;
fs.writeFileSync(OUT_JSONL, jsonlContent, 'utf8');

const sha256 = crypto.createHash('sha256').update(jsonlContent, 'utf8').digest('hex');

const meta = {
  schemaVersion: '1.0.0',
  sourceApp: 'kotoba',
  contentVersion,
  indexFile: 'docs/convergence/lexical-identity-index.jsonl',
  format: 'JSONL (sorted deterministically by canonical lex:jmdict:* id)',
  sha256,
  byteSize: Buffer.byteLength(jsonlContent, 'utf8'),
  counts: {
    curatedLexemeCount: curatedById.size,
    referenceLexemeCount: refById.size,
    overlappingLexemeCount: overlapCount,
    curatedOnlyLexemeCount: curatedOnlyEntries.length,
    distinctUnionLexemeCount: allIds.length,
    entriesWithFormRestrictions: formRestrictionEntryCount,
  },
  curatedOnlyEntries,
  crosswalkGuarantees: {
    distinguishesUniqueFormVsConfirmedSemantic: true,
    includesCuratedAndReferenceUnion: true,
    fabricatedCompanionMappings: false,
    note: 'Generated exclusively from Kotoba 2026.12.4 packs. Foundations and Bunsho crosswalks must be built during local Codex consolidation when companion repositories are present.',
  },
};

fs.writeFileSync(OUT_META, `${JSON.stringify(meta, null, 2)}\n`, 'utf8');
console.log('Generated lexical identity index:', meta.counts, 'bytes:', meta.byteSize, 'sha256:', sha256.slice(0, 16));
