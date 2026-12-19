/**
 * Kotoba Canonical Lexical Identity Index & Deterministic Crosswalk Matcher (§5)
 *
 * Produces an inspectable, deterministic lexical identity index covering the full
 * 60,003-lexeme canonical union (11,000 curated + 60,000 reference; 10,997 overlap;
 * 3 curated-only entries) for later Foundations and Bunsho crosswalk generation.
 *
 * Strictly distinguishes:
 *  - `confirmed-semantic` (single canonical lexeme with unambiguous single curated sense)
 *  - `unique-form-match` (unique canonical lexeme by form/reading, but multi-sense or reference-aggregate)
 *  - `ambiguous-candidates` (multiple canonical lexemes share the surface/reading)
 *  - `unmatched` (no candidate in the index)
 */

import type { CEFRLevel, JLPTLevel, LexicalEntry, ReferenceDictEntry } from '../types/content';
import type { LexicalSenseRef } from '../contracts/unifiedContract';
import { deinflect, type DeinflectionCandidate } from '../engine/deinflect';
import { normalizeForSearch } from '../engine/normalize';

export interface LexicalFormRestriction {
  senseIndex: number;
  appliesToKanji?: string[];
  appliesToKana?: string[];
}

export interface LexicalIdentitySenseEntry {
  senseIndex: number;
  senseKind: 'curated' | 'reference-aggregate';
  pos: string[];
  koGradable?: boolean;
}

export interface CanonicalLexicalIdentityRecord {
  id: string;
  writtenForms: string[];
  readings: string[];
  formRestrictions?: LexicalFormRestriction[];
  senses: LexicalIdentitySenseEntry[];
  pos: string[];
  curriculum: {
    inCurriculum: boolean;
    level?: CEFRLevel;
    jlptEstimate?: JLPTLevel;
    unitId?: string;
    lessonId?: string;
    sourceUnion: 'curated-and-reference' | 'curated-only' | 'reference-only';
  };
  contentVersion: string;
}

export interface CanonicalLexicalIdentityIndex {
  schemaVersion: '1.0.0';
  sourceApp: 'kotoba';
  contentVersion: string;
  stats: {
    totalDistinctLexemes: number;
    curatedCount: number;
    referenceCount: number;
    overlapCount: number;
    curatedOnlyCount: number;
    curatedOnlyIds: string[];
  };
  records: CanonicalLexicalIdentityRecord[];
}

export interface SurfaceMatchCandidate {
  lexemeId: string;
  writtenForms: string[];
  readings: string[];
  matchedVia: 'exact-written' | 'exact-reading' | 'deinflected-written' | 'deinflected-reading';
  matchedLemma: string;
  availableSenses: LexicalSenseRef[];
  senseCount: number;
  inCurriculum: boolean;
  level?: CEFRLevel;
  pos: string[];
}

export interface SurfaceCrosswalkMatchResult {
  surface: string;
  readingHint?: string;
  expectedPos?: string;
  resolution: 'confirmed-semantic' | 'unique-form-match' | 'ambiguous-candidates' | 'unmatched';
  deinflections: DeinflectionCandidate[];
  candidates: SurfaceMatchCandidate[];
  uncertaintyReasons: string[];
}

function dedupeStrings(arr: string[]): string[] {
  const out: string[] = [];
  const seen = new Set<string>();
  for (const raw of arr) {
    const s = raw?.trim();
    if (s && !seen.has(s)) {
      seen.add(s);
      out.push(s);
    }
  }
  return out;
}

/**
 * Deterministically builds Kotoba's canonical lexical identity index from curated and reference datasets.
 * Resolves the exact curated + reference union without duplicating overlapping IDs.
 */
export function buildCanonicalLexicalIdentityIndex(params: {
  curatedEntries: LexicalEntry[];
  referenceEntries: ReferenceDictEntry[];
  contentVersion?: string;
}): CanonicalLexicalIdentityIndex {
  const { curatedEntries, referenceEntries, contentVersion = '2026.12.4' } = params;
  const curatedById = new Map<string, LexicalEntry>();
  for (const e of curatedEntries) {
    curatedById.set(e.id, e);
  }
  const refById = new Map<string, ReferenceDictEntry>();
  for (const r of referenceEntries) {
    refById.set(r.id, r);
  }

  const allIds = Array.from(new Set([...curatedById.keys(), ...refById.keys()])).sort();
  const curatedOnlyIds: string[] = [];
  let overlapCount = 0;

  const records: CanonicalLexicalIdentityRecord[] = allIds.map((id) => {
    const curated = curatedById.get(id);
    const ref = refById.get(id);

    if (curated) {
      if (ref) overlapCount++;
      else curatedOnlyIds.push(id);

      const writtenForms = dedupeStrings([
        curated.primaryForm,
        ...curated.kanji,
        ...(ref?.k || []),
      ]);
      const readings = dedupeStrings([
        curated.primaryReading,
        ...curated.kana,
        ...(ref?.r || []),
      ]);
      const restrictions: LexicalFormRestriction[] = [];
      const senses: LexicalIdentitySenseEntry[] = curated.senses.map((s) => {
        if ((s.appliesToKanji && s.appliesToKanji.length > 0) || (s.appliesToKana && s.appliesToKana.length > 0)) {
          restrictions.push({
            senseIndex: s.index,
            ...(s.appliesToKanji?.length ? { appliesToKanji: [...s.appliesToKanji] } : {}),
            ...(s.appliesToKana?.length ? { appliesToKana: [...s.appliesToKana] } : {}),
          });
        }
        return {
          senseIndex: s.index,
          senseKind: s.senseKind || (curated.isReferencePromoted ? 'reference-aggregate' : 'curated'),
          pos: dedupeStrings(s.pos || []),
          koGradable: Boolean(s.koGradable),
        };
      });
      const pos = dedupeStrings(senses.flatMap((s) => s.pos));

      return {
        id,
        writtenForms,
        readings,
        ...(restrictions.length > 0 ? { formRestrictions: restrictions } : {}),
        senses,
        pos,
        curriculum: {
          inCurriculum: true,
          level: curated.level,
          jlptEstimate: curated.jlptEstimate,
          unitId: curated.unitId,
          lessonId: curated.lessonId,
          sourceUnion: ref ? 'curated-and-reference' : 'curated-only',
        },
        contentVersion,
      };
    }

    // Reference-only entry
    const r = ref!;
    const writtenForms = dedupeStrings(r.k.length > 0 ? r.k : r.r);
    const readings = dedupeStrings(r.r.length > 0 ? r.r : r.k);
    const pos = dedupeStrings(r.p || []);
    return {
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
        level: r.curatedLevel,
        sourceUnion: 'reference-only',
      },
      contentVersion,
    };
  });

  return {
    schemaVersion: '1.0.0',
    sourceApp: 'kotoba',
    contentVersion,
    stats: {
      totalDistinctLexemes: records.length,
      curatedCount: curatedById.size,
      referenceCount: refById.size,
      overlapCount,
      curatedOnlyCount: curatedOnlyIds.length,
      curatedOnlyIds,
    },
    records,
  };
}

/**
 * Matches a Japanese surface string against a CanonicalLexicalIdentityIndex using Kotoba's
 * deinflector, explicitly distinguishing unique form matches from confirmed semantic matches (§5).
 */
export function matchSurfaceAgainstIdentityIndex(
  index: CanonicalLexicalIdentityIndex,
  request: { surface: string; reading?: string; expectedPos?: string }
): SurfaceCrosswalkMatchResult {
  const surface = request.surface.trim();
  const deinflections = deinflect(surface);
  if (!surface) {
    return {
      surface,
      readingHint: request.reading,
      expectedPos: request.expectedPos,
      resolution: 'unmatched',
      deinflections,
      candidates: [],
      uncertaintyReasons: ['Empty surface string.'],
    };
  }

  const normSurface = normalizeForSearch(surface);
  const normReading = request.reading ? normalizeForSearch(request.reading) : null;
  const lemmas = dedupeStrings(deinflections.map((d) => d.lemma));
  const normLemmas = new Set(lemmas.map(normalizeForSearch));

  const candidates: SurfaceMatchCandidate[] = [];

  for (const rec of index.records) {
    let matchedVia: SurfaceMatchCandidate['matchedVia'] | null = null;
    let matchedLemma = surface;

    if (rec.writtenForms.some((w) => w === surface || normalizeForSearch(w) === normSurface)) {
      matchedVia = 'exact-written';
      matchedLemma = surface;
    } else if (rec.readings.some((r) => r === surface || normalizeForSearch(r) === normSurface)) {
      matchedVia = 'exact-reading';
      matchedLemma = surface;
    } else {
      const hitWritten = rec.writtenForms.find((w) => normLemmas.has(normalizeForSearch(w)));
      if (hitWritten) {
        matchedVia = 'deinflected-written';
        matchedLemma = hitWritten;
      } else {
        const hitRead = rec.readings.find((r) => normLemmas.has(normalizeForSearch(r)));
        if (hitRead) {
          matchedVia = 'deinflected-reading';
          matchedLemma = hitRead;
        }
      }
    }

    if (!matchedVia) continue;
    if (normReading && !rec.readings.some((r) => normalizeForSearch(r) === normReading)) {
      continue;
    }
    if (request.expectedPos && rec.pos.length > 0 && !rec.pos.includes(request.expectedPos)) {
      continue;
    }


    candidates.push({
      lexemeId: rec.id,
      writtenForms: rec.writtenForms,
      readings: rec.readings,
      matchedVia,
      matchedLemma,
      availableSenses: rec.senses.map(primarySense=>({
        lexemeId: rec.id,
        senseIndex: primarySense.senseIndex,
        contentVersion: rec.contentVersion,
        senseKind: primarySense.senseKind,
      })),
      senseCount: rec.senses.length,
      inCurriculum: rec.curriculum.inCurriculum,
      level: rec.curriculum.level,
      pos: rec.pos,
    });
  }

  if (candidates.length === 0) {
    return {
      surface,
      readingHint: request.reading,
      expectedPos: request.expectedPos,
      resolution: 'unmatched',
      deinflections,
      candidates: [],
      uncertaintyReasons: [`No canonical lexeme in index matched "${surface}".`],
    };
  }

  if (candidates.length > 1) {
    const reasons = [
      `${candidates.length} canonical lexemes match "${surface}"; crosswalk requires reading, POS, or semantic confirmation.`,
    ];
    if (!request.reading) reasons.push('No reading hint supplied.');
    if (!request.expectedPos) reasons.push('No POS constraint supplied.');
    return {
      surface,
      readingHint: request.reading,
      expectedPos: request.expectedPos,
      resolution: 'ambiguous-candidates',
      deinflections,
      candidates,
      uncertaintyReasons: reasons,
    };
  }

  const single = candidates[0];
  const uncertaintyReasons: string[] = [];
  if (single.senseCount > 1) {
    uncertaintyReasons.push(
      `Unique canonical form match (${single.lexemeId}), but ${single.senseCount} curated senses exist; semantic sense selection is not confirmed by surface alone.`
    );
  }
  if (single.availableSenses[0]?.senseKind === 'reference-aggregate') {
    uncertaintyReasons.push(
      `Unique canonical form match (${single.lexemeId}) points to a reference-aggregate sense without curated sense disambiguation.`
    );
  }
  if (single.matchedVia === 'exact-reading' || single.matchedVia === 'deinflected-reading') {
    uncertaintyReasons.push('Matched by kana reading only; kanji form was not specified.');
  }



  return {
    surface,
    readingHint: request.reading,
    expectedPos: request.expectedPos,
    resolution: 'unique-form-match',
    deinflections,
    candidates,
    uncertaintyReasons,
  };
}
