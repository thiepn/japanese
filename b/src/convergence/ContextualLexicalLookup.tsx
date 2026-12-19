/**
 * Contextual Lexical Lookup Hook & Inline Panel (P05 §3, §4, §5)
 *
 * Consumes the host-injected Kotoba `LexicalLookupPort` (`LookupResult<LexicalCandidate[]>`)
 * via `useBunshoHost` inside Bunshō grammar explanations, canonical sentences, reading passages,
 * dialogues, Personal Reader, and sentence-production feedback.
 *
 * §5 Guarantees:
 * - Unconfirmed lexical candidates (`resolution !== "confirmed"`) NEVER generate confirmed lexical evidence.
 * - Deliberate reference lookups (`lookupTrigger === "deliberate-lookup"`) remain distinct from passive exposure.
 * - Stable occurrence/action IDs prevent repeated mounts from duplicating the same event while allowing
 *   separate genuine learner encounters to be recorded independently.
 * - Reference access during an active question immediately invokes `onReferenceAccess` so the host / active
 *   exercise propagates `"reference-lookup"` assistance into grading and evidence policy decisions.
 * - Zero lexical scheduler updates ever occur from Bunshō encounters; Kotoba remains authoritative.
 */

import React, { useEffect, useState } from 'react';
import { BookMarked, ExternalLink } from 'lucide-react';
import { t3 } from '../utils/i18n';
import { useBunshoHost } from './BunshoHostContext';
import type { UiLanguage } from './contract';
import { adaptLexicalEncounterToEvidence } from './evidenceAdapter';
import {
  buildStableEvidenceEventId,
  createSharedLearningEvidenceEvent,
  normalizeSharedLexicalResult,
  type NormalizedSharedLexicalResult,
} from './sharedAdapters';
import type {
  LearningEvidenceEvent as SharedLearningEvidenceEvent,
  LexicalCandidate as SharedLexicalCandidate,
} from './sharedContract';

export type LexicalLookupTrigger = 'passive-exposure' | 'deliberate-lookup';

export interface ReferenceAccessNotice {
  surface: string;
  reading?: string;
  lexemeId?: string;
  trigger: LexicalLookupTrigger;
  reason: 'reference-lookup';
}

// Tracks already-emitted occurrence eventIds so React StrictMode remounts / effect reruns
// never emit duplicate lexical encounter evidence for the exact same occurrence (§5).
const emittedEncounterEventIds = new Set<string>();
const MAX_TRACKED_ENCOUNTER_IDS = 1000;

function recordEmittedEncounterEventId(eventId: string): boolean {
  if (emittedEncounterEventIds.has(eventId)) {
    return false;
  }
  if (emittedEncounterEventIds.size >= MAX_TRACKED_ENCOUNTER_IDS) {
    const first = emittedEncounterEventIds.values().next().value;
    if (first) emittedEncounterEventIds.delete(first);
  }
  emittedEncounterEventIds.add(eventId);
  return true;
}

/**
 * Pure, framework-independent helper that builds a conservative `SharedLearningEvidenceEvent`
 * for a contextual lexical lookup ONLY when a single candidate is explicitly `confirmed`.
 *
 * Returns `null` for unconfirmed (`candidate`), `ambiguous`, `unavailable`, `restricted`,
 * or `not-found` results so unconfirmed candidates never generate confirmed lexical evidence.
 */
export function buildConfirmedLexicalEncounterEvent(params: {
  normalized: NormalizedSharedLexicalResult;
  surface: string;
  reading?: string;
  contextSentence?: string;
  lookupTrigger: LexicalLookupTrigger;
  assistedDuringExercise?: boolean;
  unitId?: string;
  readingId?: string;
  sessionId?: string;
  occurrenceKey?: string;
  occurrenceIndex?: number;
  occurredAt?: string;
  localDate?: string;
  timezone?: string;
}): SharedLearningEvidenceEvent | null {
  if (params.normalized.status !== 'found' || params.normalized.candidates.length !== 1) {
    return null;
  }

  const cand = params.normalized.candidates[0];
  // §5: Unconfirmed lexical candidates MUST NOT generate confirmed lexical evidence.
  if (cand.resolution !== 'confirmed') {
    return null;
  }

  const assisted = Boolean(params.assistedDuringExercise);
  const isDeliberate = params.lookupTrigger === 'deliberate-lookup';
  const sessionId =
    params.sessionId ||
    (params.readingId
      ? `reading:${params.readingId}`
      : params.unitId
      ? `unit:${params.unitId}`
      : 'contextual-lookup');
  const exerciseId =
    params.occurrenceKey ||
    `${params.surface}|${params.reading || ''}|${params.contextSentence || ''}`;

  const actionKey = assisted
    ? 'assisted-reference-lookup'
    : isDeliberate
    ? 'deliberate-reference-lookup'
    : 'passive-lexical-exposure';

  const evaluationMethod = assisted
    ? 'assisted-reference-lookup'
    : isDeliberate
    ? 'deliberate-reference-lookup'
    : 'passive-lexical-exposure';

  const stableEventId = buildStableEvidenceEventId({
    sourceApp: 'bunsho',
    sourceModule: 'contextual-lexical-lookup',
    sessionId,
    exerciseId,
    entityId: cand.lexemeId,
    actionKey,
    occurrenceIndex: params.occurrenceIndex,
  });

  return createSharedLearningEvidenceEvent({
    eventId: stableEventId,
    sourceModule: 'contextual-lexical-lookup',
    sessionId,
    exerciseId,
    occurredAt: params.occurredAt,
    localDate: params.localDate,
    timezone: params.timezone,
    entity: { domain: 'lexical', kind: 'lexeme', id: cand.lexemeId },
    sourceTargetId: cand.lexemeId,
    senseRef: cand.senseRef,
    ability: 'lexical-encounter',
    evidenceClass: assisted ? 'assisted-practice' : 'exposure',
    evaluationMethod,
    outcome: 'observed',
    assistance: assisted
      ? { assisted: true, reasons: ['reference-lookup'] }
      : { assisted: false, reasons: [] },
    // §5: No lexical scheduler updates ever occur from Bunshō encounters; Kotoba is authoritative.
    eligibleForScheduling: false,
    appliedToSchedule: false,
    metadata: {
      writtenForm: cand.writtenForm,
      reading: cand.reading,
      resolution: cand.resolution,
      lookupTrigger: params.lookupTrigger,
      unitId: params.unitId,
      readingId: params.readingId,
    },
  });
}

export interface ContextualLexicalLookupState {
  loading: boolean;
  result: NormalizedSharedLexicalResult | null;
}

export function useContextualLexicalLookup(params: {
  surface: string | null | undefined;
  reading?: string;
  contextSentence?: string;
  preferredLanguage?: UiLanguage;
  lookupTrigger?: LexicalLookupTrigger;
  assistedDuringExercise?: boolean;
  unitId?: string;
  readingId?: string;
  /** Optional stable caller-supplied occurrence/session discriminator (§5) */
  sessionId?: string;
  occurrenceKey?: string;
  occurrenceIndex?: number;
  /** Fired whenever a reference lookup occurs during an active exercise so assistance propagates to grading. */
  onReferenceAccess?: (notice: ReferenceAccessNotice) => void;
}): ContextualLexicalLookupState {
  const host = useBunshoHost();
  const [state, setState] = useState<ContextualLexicalLookupState>({
    loading: false,
    result: null,
  });

  const lookupTrigger: LexicalLookupTrigger = params.lookupTrigger ?? 'passive-exposure';

  useEffect(() => {
    const surface = params.surface?.trim();
    if (!surface) {
      setState({ loading: false, result: null });
      return;
    }

    let cancelled = false;
    setState({ loading: true, result: null });

    // §5: Immediately propagate assistance when a deliberate reference lookup occurs during an
    // active question — even if Kotoba is unavailable or returns unconfirmed candidates.
    if (params.assistedDuringExercise && lookupTrigger === 'deliberate-lookup') {
      params.onReferenceAccess?.({
        surface,
        reading: params.reading,
        trigger: lookupTrigger,
        reason: 'reference-lookup',
      });
    }

    host.sharedLexicalLookup
      .lookupSurface({
        surface,
        reading: params.reading,
        contextJa: params.contextSentence,
        sourceRef: params.readingId
          ? { domain: 'immersion', kind: 'reading', id: params.readingId }
          : params.unitId
          ? { domain: 'grammar', kind: 'grammar-target', id: params.unitId }
          : undefined,
        preferredLanguage: params.preferredLanguage || host.localizationProfile.uiLanguage,
        limit: 4,
      })
      .then((rawRes) => {
        if (cancelled) return;
        const normalized = normalizeSharedLexicalResult(rawRes);
        setState({ loading: false, result: normalized });

        const sharedEvent = buildConfirmedLexicalEncounterEvent({
          normalized,
          surface,
          reading: params.reading,
          contextSentence: params.contextSentence,
          lookupTrigger,
          assistedDuringExercise: params.assistedDuringExercise,
          unitId: params.unitId,
          readingId: params.readingId,
          sessionId: params.sessionId,
          occurrenceKey: params.occurrenceKey,
          occurrenceIndex: params.occurrenceIndex,
        });

        if (sharedEvent && recordEmittedEncounterEventId(sharedEvent.eventId)) {
          host.emitSharedEvidence(sharedEvent);

          const cand = normalized.candidates[0];
          host.emitEvidence(
            adaptLexicalEncounterToEvidence({
              lexicalRef: { domain: 'lexeme', kind: 'lexeme', id: cand.lexemeId },
              surface: cand.writtenForm,
              assistedDuringExercise: params.assistedDuringExercise,
              unitId: params.unitId,
              readingId: params.readingId,
              sessionId: sharedEvent.sessionId,
              timestamp: sharedEvent.occurredAt,
            })
          );
        }
      })
      .catch(() => {
        if (!cancelled) {
          setState({
            loading: false,
            result: {
              status: 'unavailable',
              requiredPack: 'kotoba-lexical',
              groups: [],
              candidates: [],
            },
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [
    params.surface,
    params.reading,
    params.contextSentence,
    params.preferredLanguage,
    lookupTrigger,
    params.assistedDuringExercise,
    params.unitId,
    params.readingId,
    params.sessionId,
    params.occurrenceKey,
    params.occurrenceIndex,
    params.onReferenceAccess,
    host,
  ]);

  return state;
}

export interface ContextualLexicalPanelProps {
  surface: string;
  reading?: string;
  contextSentence?: string;
  uiLanguage?: UiLanguage;
  lookupTrigger?: LexicalLookupTrigger;
  assistedDuringExercise?: boolean;
  unitId?: string;
  readingId?: string;
  sessionId?: string;
  occurrenceKey?: string;
  occurrenceIndex?: number;
  onReferenceAccess?: (notice: ReferenceAccessNotice) => void;
  compact?: boolean;
}

/**
 * Renders canonical Kotoba lexical entries when supplied by a unified host.
 * Returns `null` when running standalone (`unavailable`, `restricted`, or `not-found`) so local
 * Bunshō explanations remain clean and uncluttered.
 */
export const ContextualLexicalPanel: React.FC<ContextualLexicalPanelProps> = ({
  surface,
  reading,
  contextSentence,
  uiLanguage = 'en',
  lookupTrigger = 'passive-exposure',
  assistedDuringExercise = false,
  unitId,
  readingId,
  sessionId,
  occurrenceKey,
  occurrenceIndex,
  onReferenceAccess,
  compact = false,
}) => {
  const host = useBunshoHost();
  const { result } = useContextualLexicalLookup({
    surface,
    reading,
    contextSentence,
    preferredLanguage: uiLanguage,
    lookupTrigger,
    assistedDuringExercise,
    unitId,
    readingId,
    sessionId,
    occurrenceKey,
    occurrenceIndex,
    onReferenceAccess,
  });

  if (
    !result ||
    (result.status !== 'found' && result.status !== 'ambiguous') ||
    result.candidates.length === 0
  ) {
    return null;
  }

  const displayed: SharedLexicalCandidate[] = result.candidates.slice(0, 3);

  const handleOpenDictionary = (cand: SharedLexicalCandidate) => {
    if (assistedDuringExercise) {
      onReferenceAccess?.({
        surface: cand.writtenForm,
        reading: cand.reading || undefined,
        lexemeId: cand.lexemeId,
        trigger: 'deliberate-lookup',
        reason: 'reference-lookup',
      });
    }

    void host.sharedNavigation.dispatch({
      type: 'open-dictionary',
      query: cand.writtenForm,
      reading: cand.reading || undefined,
      contextJa: contextSentence,
      sourceRef: readingId
        ? { domain: 'immersion', kind: 'reading', id: readingId }
        : unitId
        ? { domain: 'grammar', kind: 'grammar-target', id: unitId }
        : undefined,
      origin: readingId
        ? `bunsho:reading:${readingId}`
        : unitId
        ? `bunsho:unit:${unitId}`
        : 'bunsho:contextual-lookup',
    });
  };

  return (
    <div
      data-testid="kotoba-contextual-lexical-panel"
      className={
        compact
          ? 'mt-2 p-2.5 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200/80 dark:border-indigo-800/70 text-xs space-y-1.5'
          : 'mt-4 p-3.5 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200/80 dark:border-indigo-800/70 space-y-2'
      }
    >
      <div className="flex items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-indigo-800 dark:text-indigo-300">
          <BookMarked className="w-3.5 h-3.5" />
          <span>
            {t3(
              uiLanguage,
              'Lexical Reference (Kotoba)',
              '어휘 사전 연동 (Kotoba)',
              'Lexikalischer Eintrag (Kotoba)'
            )}
          </span>
        </div>
        {(result.status === 'ambiguous' || result.candidates.length > 1) && (
          <span className="text-[10px] font-medium text-indigo-700/80 dark:text-indigo-300/80">
            {t3(uiLanguage, 'Multiple candidates', '복수 후보', 'Mehrere Kandidaten')}
          </span>
        )}
      </div>

      <div className="space-y-1.5">
        {displayed.map((cand, i) => (
          <div
            key={`${cand.lexemeId}-${cand.senseRef?.senseIndex ?? i}`}
            className="flex items-start justify-between gap-2 bg-white/80 dark:bg-slate-900/70 rounded-lg px-2.5 py-2 border border-indigo-100 dark:border-indigo-900/60"
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-baseline gap-2">
                <span lang="ja" className="font-jp font-bold text-sm text-stone-900 dark:text-white">
                  {cand.writtenForm}
                </span>
                {cand.reading && (
                  <span lang="ja" className="font-jp text-xs text-indigo-700 dark:text-indigo-300">
                    {cand.reading}
                  </span>
                )}
                {cand.partOfSpeech && (
                  <span className="text-[10px] text-stone-500 dark:text-slate-400">
                    {cand.partOfSpeech}
                  </span>
                )}
                {cand.senseRef?.senseKind === 'reference-aggregate' && (
                  <span className="text-[10px] text-stone-400 dark:text-slate-500">
                    {t3(uiLanguage, 'Reference', '참고 사전', 'Referenz')}
                  </span>
                )}
              </div>
              {cand.gloss && (
                <div
                  lang={cand.glossLanguage}
                  className="text-xs text-stone-700 dark:text-slate-300 mt-0.5"
                >
                  {cand.gloss}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleOpenDictionary(cand)}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-semibold bg-indigo-100/80 dark:bg-indigo-900/50 text-indigo-800 dark:text-indigo-200 hover:bg-indigo-200/80 dark:hover:bg-indigo-800/70 shrink-0 cursor-pointer"
            >
              <span>{t3(uiLanguage, 'Dictionary', '사전', 'Wörterbuch')}</span>
              <ExternalLink className="w-3 h-3" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
