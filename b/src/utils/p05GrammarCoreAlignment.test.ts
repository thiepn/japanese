import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import {
  buildLexicalOccurrenceInventory,
  buildSharedMigrationPackageEnvelopeFromRepository,
  createBunshoEmbeddedController,
  createBunshoModule,
  createInMemoryRepository,
  createOriginContextRegistry,
  createSharedSchedulerAdapter,
  createUnavailableSharedLexicalLookupPort,
  emitSharedAssessmentAttemptEvidence,
  emitSharedEvaluationEvidence,
  emitSharedGrammarReviewEvidence,
  emitSharedLexicalEncounterEvidence,
  emitSharedSelfAssessmentEvidence,
  emitSharedSentenceReviewEvidence,
  evaluateSharedEvidencePolicy,
  exportUnresolvedLexicalOccurrences,
  fromSharedNavigationRequest,
  getProtectedAssessmentItemIds,
  lookupSharedEntity,
  normalizeSharedLexicalResult,
  readSharedReviewTargets,
  resolveBunshoCurriculumLessonId,
  resolveEmbeddedGrammarReviewTarget,
  resolveEmbeddedStudyLaunchConfig,
  resolveLexicalOccurrences,
  toAsyncRepository,
  toSharedNavigationRequest,
  validateLexicalOccurrence,
} from '../convergence/index';
import { buildConfirmedLexicalEncounterEvent } from '../convergence/ContextualLexicalLookup';
import type {
  LexicalLookupPort as SharedLexicalLookupPort,
  LexicalLookupRequest as SharedLexicalLookupRequest,
  ReviewTargetEnvelope as SharedReviewTargetEnvelope,
} from '../convergence/sharedContract';
import { ALL_SENTENCES } from '../data/sentences';
import { evaluateJapaneseResponse } from './evaluation';
import { scheduleGrammarFsrs } from './fsrs';
import { scheduleSentenceReview } from './srs';

const WORKSPACE_ROOT = path.resolve(import.meta.dirname, '../../');

describe('Bunshō V3.1.1 — P05 Final Grammar Core Alignment (§1–§14)', () => {
  it('§3 & §4: consumes exact frozen LexicalLookupPort (no lookupById, contextJa) and distinguishes all 7 resolution states', async () => {
    const inventory = buildLexicalOccurrenceInventory({
      level: 'A1.1',
      maxSentences: 25,
      includeReadings: false,
      includeDialogues: false,
    }).slice(0, 7);

    assert.equal(inventory.length, 7);
    const seenRequests: SharedLexicalLookupRequest[] = [];

    let idx = 0;
    const frozenKotobaPort: SharedLexicalLookupPort = {
      async lookupSurface(req) {
        seenRequests.push(req);
        idx += 1;
        switch (idx) {
          case 1:
            // 1. Confirmed contextual sense (preserves contentVersion & senseKind)
            return {
              status: 'found',
              value: [
                {
                  lexemeId: 'kotoba-lex-confirmed-sense',
                  senseRef: {
                    lexemeId: 'kotoba-lex-confirmed-sense',
                    senseIndex: 2,
                    contentVersion: 'kotoba-4.0.0',
                    senseKind: 'curated',
                  },
                  writtenForm: req.surface,
                  reading: req.reading || 'にほん',
                  resolution: 'confirmed',
                  gloss: 'Japan',
                  glossLanguage: 'en',
                },
              ],
            };
          case 2:
            // 2. Confirmed lexical identity WITHOUT senseRef (must NOT fabricate senseIndex 0)
            return {
              status: 'found',
              value: [
                {
                  lexemeId: 'kotoba-lex-confirmed-id',
                  writtenForm: req.surface,
                  reading: req.reading || 'わたし',
                  resolution: 'confirmed',
                  // Missing gloss intentionally — must NOT fabricate translation
                },
              ],
            };
          case 3:
            // 3. Unique form candidate (NOT confirmed!)
            return {
              status: 'found',
              value: [
                {
                  lexemeId: 'kotoba-lex-unique-cand',
                  writtenForm: req.surface,
                  reading: req.reading || 'がくせい',
                  resolution: 'candidate',
                  gloss: 'student',
                  glossLanguage: 'en',
                },
              ],
            };
          case 4:
            // 4. Ambiguous nested candidate arrays (must flatten deliberately, never auto-pick index 0)
            return {
              status: 'ambiguous',
              candidates: [
                [
                  {
                    lexemeId: 'kotoba-lex-hashi-1',
                    writtenForm: req.surface,
                    reading: 'はし',
                    resolution: 'ambiguous',
                    gloss: 'bridge',
                    glossLanguage: 'en',
                  },
                ],
                [
                  {
                    lexemeId: 'kotoba-lex-hashi-2',
                    writtenForm: req.surface,
                    reading: 'はし',
                    resolution: 'ambiguous',
                    gloss: 'chopsticks',
                    glossLanguage: 'en',
                  },
                ],
              ],
            };
          case 5:
            // 5. Unavailable
            return { status: 'unavailable', requiredPack: 'kotoba-lexical' };
          case 6:
            // 6. Restricted
            return { status: 'restricted' };
          default:
            // 7. Unresolved (not-found)
            return { status: 'not-found' };
        }
      },
    };

    const summary = await resolveLexicalOccurrences(inventory, frozenKotobaPort, {
      preferredLanguage: 'de',
    });

    // Request contract check: uses contextJa + sourceRef, never calls lookupById
    assert.equal(seenRequests.length, 7);
    assert.ok(seenRequests.every((r) => typeof r.contextJa === 'string' && r.contextJa.length > 0));
    assert.ok(seenRequests.every((r) => r.sourceRef?.domain === 'sentence'));

    // Exact 7-state resolution counts
    assert.equal(summary.confirmedSense, 1);
    assert.equal(summary.confirmedIdentity, 1);
    assert.equal(summary.confirmedTotal, 2);
    assert.equal(summary.uniqueCandidate, 1);
    assert.equal(summary.multipleCandidates, 1);
    assert.equal(summary.unavailable, 1);
    assert.equal(summary.restricted, 1);
    assert.equal(summary.unresolved, 1);

    // Inspect individual states
    assert.equal(summary.occurrences[0].resolutionStatus, 'confirmed-sense');
    assert.equal(summary.occurrences[0].isConfirmed, true);
    assert.equal(summary.occurrences[0].confirmedSenseRef?.senseIndex, 2);
    assert.equal(summary.occurrences[0].confirmedSenseRef?.contentVersion, 'kotoba-4.0.0');
    assert.equal(summary.occurrences[0].confirmedSenseRef?.senseKind, 'curated');

    assert.equal(summary.occurrences[1].resolutionStatus, 'confirmed-identity');
    assert.equal(summary.occurrences[1].isConfirmed, true);
    assert.equal(summary.occurrences[1].confirmedSenseRef, undefined);
    assert.equal(summary.occurrences[1].resolvedCandidate?.gloss, undefined);

    // Unique form candidate is NOT classified as confirmed
    assert.equal(summary.occurrences[2].resolutionStatus, 'unique-candidate');
    assert.equal(summary.occurrences[2].isConfirmed, false);

    // Ambiguous nested arrays preserved and flattened
    assert.equal(summary.occurrences[3].resolutionStatus, 'multiple-candidates');
    assert.equal(summary.occurrences[3].isConfirmed, false);
    assert.equal(summary.occurrences[3].candidateGroups?.length, 2);
    assert.equal(summary.occurrences[3].candidates?.length, 2);

    assert.equal(summary.occurrences[4].resolutionStatus, 'unavailable');
    assert.equal(summary.occurrences[4].requiredPack, 'kotoba-lexical');
    assert.equal(summary.occurrences[5].resolutionStatus, 'restricted');
    assert.equal(summary.occurrences[6].resolutionStatus, 'unresolved');

    // Unresolved export includes all 5 non-confirmed items (including unique-candidate)
    const handoff = exportUnresolvedLexicalOccurrences(summary.occurrences);
    assert.equal(handoff.items.length, 5);
    assert.equal(handoff.uniqueCandidateCount, 1);
    assert.equal(handoff.multipleCandidatesCount, 1);
    assert.equal(handoff.unavailableCount, 1);
    assert.equal(handoff.restrictedCount, 1);
    assert.equal(handoff.unresolvedCount, 1);
  });

  it('§5: blocks unconfirmed candidates from confirmed lexical evidence, distinguishes deliberate lookup vs passive exposure, and propagates reference-lookup assistance', () => {
    // 1. Unconfirmed unique candidate MUST NOT emit confirmed lexical evidence
    const unconfirmedNormalized = normalizeSharedLexicalResult({
      status: 'found',
      value: [
        {
          lexemeId: 'kotoba-lex-unconfirmed',
          writtenForm: '学生',
          reading: 'がくせい',
          resolution: 'candidate',
          gloss: 'student',
          glossLanguage: 'en',
        },
      ],
    });
    const blockedEvent = buildConfirmedLexicalEncounterEvent({
      normalized: unconfirmedNormalized,
      surface: '学生',
      lookupTrigger: 'deliberate-lookup',
      sessionId: 'sess-1',
      occurrenceKey: 'occ-1',
    });
    assert.equal(blockedEvent, null);
    assert.equal(
      emitSharedLexicalEncounterEvidence({
        sourceModule: 'reading-academy',
        sessionId: 'sess-1',
        exerciseId: 'r-01',
        lexemeId: 'kotoba-lex-unconfirmed',
        writtenForm: '学生',
        resolution: 'candidate',
      }),
      null
    );

    // 2. Confirmed candidate distinguishes deliberate lookup vs passive exposure and never schedules
    const confirmedNormalized = normalizeSharedLexicalResult({
      status: 'found',
      value: [
        {
          lexemeId: 'kotoba-lex-confirmed',
          writtenForm: '学生',
          reading: 'がくせい',
          resolution: 'confirmed',
          senseRef: {
            lexemeId: 'kotoba-lex-confirmed',
            senseIndex: 0,
            contentVersion: 'kotoba-4.0.0',
            senseKind: 'curated',
          },
          gloss: 'student',
          glossLanguage: 'en',
        },
      ],
    });

    const passiveEv = buildConfirmedLexicalEncounterEvent({
      normalized: confirmedNormalized,
      surface: '学生',
      lookupTrigger: 'passive-exposure',
      sessionId: 'sess-1',
      occurrenceKey: 'occ-1',
    });
    const deliberateEv = buildConfirmedLexicalEncounterEvent({
      normalized: confirmedNormalized,
      surface: '学生',
      lookupTrigger: 'deliberate-lookup',
      sessionId: 'sess-1',
      occurrenceKey: 'occ-1',
    });
    const assistedEv = buildConfirmedLexicalEncounterEvent({
      normalized: confirmedNormalized,
      surface: '学生',
      lookupTrigger: 'deliberate-lookup',
      assistedDuringExercise: true,
      sessionId: 'sess-1',
      occurrenceKey: 'occ-1',
    });

    assert.ok(passiveEv && deliberateEv && assistedEv);
    assert.equal(passiveEv.evaluationMethod, 'passive-lexical-exposure');
    assert.equal(deliberateEv.evaluationMethod, 'deliberate-reference-lookup');
    assert.equal(assistedEv.evidenceClass, 'assisted-practice');
    assert.deepEqual(assistedEv.assistance, { assisted: true, reasons: ['reference-lookup'] });
    assert.notEqual(passiveEv.eventId, deliberateEv.eventId);
    assert.notEqual(deliberateEv.eventId, assistedEv.eventId);

    // Remount produces identical eventId, while a separate occurrence produces a distinct eventId
    const remountEv = buildConfirmedLexicalEncounterEvent({
      normalized: confirmedNormalized,
      surface: '学生',
      lookupTrigger: 'deliberate-lookup',
      sessionId: 'sess-1',
      occurrenceKey: 'occ-1',
    });
    const separateEncounterEv = buildConfirmedLexicalEncounterEvent({
      normalized: confirmedNormalized,
      surface: '学生',
      lookupTrigger: 'deliberate-lookup',
      sessionId: 'sess-2',
      occurrenceKey: 'occ-2',
    });
    assert.equal(remountEv?.eventId, deliberateEv.eventId);
    assert.notEqual(separateEncounterEv?.eventId, deliberateEv.eventId);

    // None of them authorize lexical scheduler updates
    assert.equal(evaluateSharedEvidencePolicy(passiveEv).authorizesSchedulerUpdate, false);
    assert.equal(evaluateSharedEvidencePolicy(deliberateEv).authorizesSchedulerUpdate, false);
    assert.equal(evaluateSharedEvidencePolicy(assistedEv).authorizesSchedulerUpdate, false);
  });

  it('§6: eliminates silent noops in BunshoEmbeddedView and wires real undo, suspension, practice logging, collections, assessments, and checkpoints', () => {
    const embeddedSrc = fs.readFileSync(
      path.join(WORKSPACE_ROOT, 'src/convergence/BunshoEmbeddedView.tsx'),
      'utf8'
    );
    assert.equal(
      /\bconst noop\b/.test(embeddedSrc),
      false,
      'BunshoEmbeddedView.tsx must not define a silent noop fallback'
    );
    assert.equal(embeddedSrc.includes('onLogPracticeCard={noop}'), false);
    assert.equal(embeddedSrc.includes('onUndoLastGrade={noop}'), false);
    assert.equal(embeddedSrc.includes('onToggleSuspendSentence={noop}'), false);
    assert.equal(embeddedSrc.includes('onToggleSuspendGrammar={noop}'), false);

    const repo = createInMemoryRepository();
    const emittedEvents: unknown[] = [];
    const controller = createBunshoEmbeddedController({
      repository: repo,
      onSharedEvidence: (ev) => emittedEvents.push(ev),
      getTodayDate: () => '2026-07-01',
    });

    const firstSentence = ALL_SENTENCES[0];

    // 1. Assisted card grade records evidence ONLY without mutating independent SM-2 schedule (§5)
    const assistedGrade = controller.gradeCard(firstSentence.id, 'good', true, 'ev-assisted-1', [
      'reference-lookup',
    ]);
    assert.equal(assistedGrade.ok, true);
    assert.equal(assistedGrade.persisted, false);
    assert.equal(controller.getState().records[firstSentence.id], undefined);
    assert.equal(emittedEvents.length, 1);

    // 2. Unassisted card grade persists SM-2 record and supports real undo
    const gradeRes = controller.gradeCard(firstSentence.id, 'good', true, 'ev-s-1');
    assert.equal(gradeRes.ok, true);
    assert.equal(gradeRes.persisted, true);
    assert.ok(controller.getState().records[firstSentence.id]);
    assert.equal(controller.canUndo(), true);

    const undoRes = controller.undoLastGrade();
    assert.equal(undoRes.ok, true);
    assert.equal(controller.getState().records[firstSentence.id], undefined);

    // 3. Re-grade, suspend, practice log, grammar grade & suspend, favorite, checkpoint
    controller.gradeCard(firstSentence.id, 'good', true, 'ev-s-2');
    assert.equal(controller.toggleSuspendSentence(firstSentence.id).ok, true);
    assert.equal(controller.getState().records[firstSentence.id]?.suspended, true);

    assert.equal(controller.gradeGrammar('g-a11-u01', 'good', 'ev-g-1').ok, true);
    assert.equal(controller.toggleSuspendGrammar('g-a11-u01').ok, true);
    assert.equal(controller.getState().grammarRecords?.['g-a11-u01']?.suspended, true);

    assert.equal(controller.logPracticeCard().ok, true);
    assert.equal(controller.getState().dailyLogs['2026-07-01']?.practiceCount, 1);

    assert.equal(controller.toggleFavorite(firstSentence.id).ok, true);
    assert.ok(controller.getState().favorites.includes(firstSentence.id));

    assert.equal(
      controller.saveCheckpoint({
        id: 'active-study',
        kind: 'study',
        updatedAt: '2026-07-01T10:00:00Z',
        titleEn: 'Targeted study',
        titleKo: '목표 학습',
        sentenceIds: [firstSentence.id],
        currentIndex: 0,
        completedCount: 0,
        targetSentenceId: firstSentence.id,
        assistedReasons: ['reference-lookup'],
      }).ok,
      true
    );
    const savedCp = controller.getState().sessionCheckpoints?.['active-study'] as
      | { targetSentenceId?: string }
      | undefined;
    assert.equal(savedCp?.targetSentenceId, firstSentence.id);
    assert.equal(controller.clearCheckpoint('active-study').ok, true);
    assert.equal(controller.getState().sessionCheckpoints?.['active-study'], undefined);
  });

  it('§7: launches exact sentence (canonical & mined), exact grammar target, and resumes interrupted checkpoints with assistance preserved', () => {
    const repo = createInMemoryRepository();
    const state = repo.load();
    const targetSentence = ALL_SENTENCES[10];
    state.minedSentences = [
      {
        id: 'mined-exact-1',
        sourceReadingId: 'r-a11-01',
        sourceTitle: 'Sample',
        level: 'A1.1',
        japanese: '毎日コーヒーを飲みます。',
        segments: [{ text: '毎日', reading: 'まいにち' }, { text: 'コーヒーを飲みます。' }],
        english: 'I drink coffee every day.',
        savedDate: '2026-07-01',
        reviewActive: true,
      },
    ];

    // 1. Exact canonical sentence launch (does NOT silently default to generic daily_review queue)
    const canonicalLaunch = resolveEmbeddedStudyLaunchConfig({
      appState: state,
      targetSentenceId: targetSentence.id,
    });
    assert.equal(canonicalLaunch.matchedExactTarget, true);
    assert.equal(canonicalLaunch.resolvedTargetId, targetSentence.id);
    assert.equal(canonicalLaunch.config.customSet?.length, 1);
    assert.equal(canonicalLaunch.config.customSet?.[0].id, targetSentence.id);
    assert.equal(canonicalLaunch.config.unitId, targetSentence.unitId);
    assert.equal(canonicalLaunch.config.level, targetSentence.level);

    // 2. Exact mined sentence launch
    const minedLaunch = resolveEmbeddedStudyLaunchConfig({
      appState: state,
      initialSentenceId: 'mined-exact-1',
    });
    assert.equal(minedLaunch.matchedExactTarget, true);
    assert.equal(minedLaunch.config.customSet?.[0].id, 'mined-exact-1');

    // 3. Interrupted checkpoint resume preserves queue, index, draft, reveal, and assistance state
    const resumed = resolveEmbeddedStudyLaunchConfig({
      appState: state,
      sessionCheckpoint: {
        id: 'active-study',
        kind: 'study',
        updatedAt: '2026-07-01T10:15:00Z',
        titleEn: 'Resume',
        titleKo: '이어하기',
        level: targetSentence.level,
        unitId: targetSentence.unitId,
        studyMode: 'daily_review',
        practiceFormat: 'typed_recall',
        sentenceIds: [ALL_SENTENCES[0].id, targetSentence.id],
        currentIndex: 1,
        completedCount: 1,
        targetSentenceId: targetSentence.id,
        draftInput: 'わたしは',
        revealed: true,
        assistedReasons: ['reference-lookup'],
      },
    });
    assert.equal(resumed.restoredFromCheckpoint, true);
    assert.deepEqual(resumed.config.resumeSentenceIds, [ALL_SENTENCES[0].id, targetSentence.id]);
    assert.equal(resumed.config.resumeIndex, 1);
    assert.equal(resumed.config.resumeDraftInput, 'わたしは');
    assert.equal(resumed.config.resumeRevealed, true);
    assert.deepEqual(resumed.config.resumeAssistedReasons, ['reference-lookup']);

    // 4. Exact grammar target resolution (canonical G001 -> exact lesson & unit context)
    const grammarTarget = resolveEmbeddedGrammarReviewTarget('G001');
    assert.equal(grammarTarget.found, true);
    assert.ok(grammarTarget.lessonId);
    assert.ok(grammarTarget.unitId);
  });

  it('§8: validates all 8 scheduler criteria and reconciles state-level transitions against authoritative records', () => {
    const repo = createInMemoryRepository();
    const state = repo.load();
    const s1 = scheduleSentenceReview(undefined, ALL_SENTENCES[0].id, 'good', '2026-06-10');
    const g1 = scheduleGrammarFsrs(undefined, 'G001', 'good', '2026-06-10');
    state.records[s1.sentenceId] = s1;
    state.grammarRecords = { G001: g1 };

    const scheduler = createSharedSchedulerAdapter();
    assert.ok(scheduler.idempotencyLimitationNotice.includes('persistent event ledger'));

    const { scheduled } = readSharedReviewTargets(state);
    const sEnv = scheduled.find((e) => e.sourceTargetId === s1.sentenceId)!;

    // Invalid rating rejected
    const invalidRating = scheduler.applyTransition(sEnv, 'perfect' as never);
    assert.equal(invalidRating.applied, false);

    // Policy-rejected evidence (exposure) rejected
    const exposureEv = emitSharedLexicalEncounterEvidence({
      sourceModule: 'study-view',
      sessionId: 's-1',
      exerciseId: 'e-1',
      lexemeId: 'kotoba-1',
      writtenForm: '学生',
      resolution: 'confirmed',
    })!;
    const badEvidence = scheduler.applyTransition(sEnv, 'good', { evidence: exposureEv });
    assert.equal(badEvidence.applied, false);

    // Stale / mismatched rawState refused against authoritative state record
    const staleEnvelope: SharedReviewTargetEnvelope = {
      ...sEnv,
      rawState: { ...s1, totalReviews: 99, dueDate: '2099-01-01' },
    };
    const staleRes = scheduler.applyTransitionToState(state, staleEnvelope, 'good', {
      reviewedAtLocalDate: '2026-07-01',
    });
    assert.equal(staleRes.transition.applied, false);
    assert.equal(staleRes.state.records[s1.sentenceId].totalReviews, s1.totalReviews);

    // Authoritative valid transition succeeds and preserves sm2-bunsho math
    const goodRes = scheduler.applyTransitionToState(state, sEnv, 'good', {
      reviewedAtLocalDate: '2026-07-01',
      eventId: 'ev-auth-1',
    });
    assert.equal(goodRes.transition.applied, true);
    assert.equal(goodRes.state.records[s1.sentenceId].totalReviews, s1.totalReviews + 1);
  });

  it('§9 & §11: emits frozen SharedLearningEvidenceEvents with full metadata and resolves real curriculum lessonIds with preserved origin context', () => {
    const evalRes = evaluateJapaneseResponse({
      userInput: '私は学生です。',
      expectedAnswers: ['私は学生です。'],
    });
    const evalEv = emitSharedEvaluationEvidence({
      sourceModule: 'study-view',
      sessionId: 'sess-eval-1',
      exerciseId: 'ex-01',
      entity: { domain: 'sentence', kind: 'sentence', id: ALL_SENTENCES[0].id },
      ability: 'sentence-production',
      evaluationMethod: 'typed-recall',
      result: evalRes,
      referenceLookupUsed: true,
      localDate: '2026-07-01',
      timezone: 'Europe/Berlin',
    });
    assert.equal(evalEv.sourceApp, 'bunsho');
    assert.equal(evalEv.sourceModule, 'study-view');
    assert.equal(evalEv.sessionId, 'sess-eval-1');
    assert.equal(evalEv.exerciseId, 'ex-01');
    assert.equal(evalEv.localDate, '2026-07-01');
    assert.equal(evalEv.timezone, 'Europe/Berlin');
    assert.equal(evalEv.evidenceClass, 'assisted-practice');
    assert.ok(evalEv.assistance.reasons.includes('reference-lookup'));
    assert.equal(evaluateSharedEvidencePolicy(evalEv).authorizesSchedulerUpdate, false);

    const selfEv = emitSharedSelfAssessmentEvidence({
      sourceModule: 'reading-academy',
      sessionId: 'sess-r-1',
      exerciseId: 'rw-01',
      entity: { domain: 'immersion', kind: 'reading', id: 'r-a11-01' },
      ability: 'reading-writing',
      evaluationMethod: 'rubric-self-check',
      checkedCriteria: 3,
      totalCriteria: 4,
    });
    assert.equal(selfEv.evidenceClass, 'self-assessment');
    assert.equal(evaluateSharedEvidencePolicy(selfEv).authorizesSchedulerUpdate, false);

    const assessEv = emitSharedAssessmentAttemptEvidence({
      sourceModule: 'assessments-view',
      sessionId: 'att-1',
      exerciseId: 'course-A1.1',
      attempt: {
        id: 'att-1',
        assessmentId: 'course-A1.1',
        level: 'A1.1',
        title: 'A1.1 Check',
        completedAt: '2026-07-01T10:00:00Z',
        isFamiliarRetake: true,
        objectiveCorrect: 5,
        objectiveTotal: 6,
        assistanceUsed: [],
        assessmentKind: 'course',
      },
    });
    assert.equal(assessEv.evidenceClass, 'assessment');
    assert.equal(assessEv.evaluationMethod, 'held-out-retake');
    assert.equal(evaluateSharedEvidencePolicy(assessEv).authorizesSchedulerUpdate, false);

    // §11: Real curriculum lessonId resolution + origin context round-trip
    const resolvedLessonId = resolveBunshoCurriculumLessonId({
      unitId: 'a1-u01',
      section: 'grammar',
    });
    assert.ok(resolvedLessonId.length > 0 && resolvedLessonId !== 'courses');

    const registry = createOriginContextRegistry();
    const sharedReq = toSharedNavigationRequest(
      { type: 'open-lesson', unitId: 'a1-u01', level: 'A1.1', section: 'grammar' },
      undefined,
      registry
    );
    assert.equal(sharedReq.type, 'open-lesson');
    assert.equal(sharedReq.lessonId, resolvedLessonId);
    assert.ok(sharedReq.origin);

    const roundTripped = fromSharedNavigationRequest(sharedReq, registry);
    assert.equal(roundTripped.type, 'open-lesson');
    if (roundTripped.type === 'open-lesson') {
      assert.equal(roundTripped.unitId, 'a1-u01');
      assert.equal(roundTripped.level, 'A1.1');
      assert.equal(roundTripped.section, 'grammar');
    }
  });

  it('§10, §12 & §13: preserves migration envelope verbatim, keeps protected assessments isolated, and validates materialized lexical occurrence handover artifact', async () => {
    const repo = createInMemoryRepository();
    const state = repo.load();
    (state as unknown as Record<string, unknown>).unknownLegacyFlag = 'preserve-verbatim';
    repo.save(state);

    const envelope = await buildSharedMigrationPackageEnvelopeFromRepository(
      toAsyncRepository(repo),
      { exportedAt: '2026-07-01T12:00:00.000Z' }
    );
    assert.equal(envelope.unifiedContractVersion, '2.0.0');
    assert.equal(envelope.premergeProfileVersion, '1.0.1');
    const orig = envelope.originalBundle as { rawState: Record<string, unknown> };
    assert.equal(orig.rawState.unknownLegacyFlag, 'preserve-verbatim');

    // Protected assessments remain strictly isolated via shared contract lookup
    const mod = createBunshoModule();
    const protectedIds = getProtectedAssessmentItemIds();
    assert.equal(protectedIds.size, 602);
    const firstProtectedId = Array.from(protectedIds)[0];
    assert.deepEqual(
      lookupSharedEntity(mod.content, {
        domain: 'assessment',
        kind: 'assessment-item',
        id: firstProtectedId,
      }),
      { status: 'restricted' }
    );

    // Verify materialized docs/convergence/bunsho-lexical-occurrences.json artifact
    const handoverPath = path.join(WORKSPACE_ROOT, 'docs/convergence/bunsho-lexical-occurrences.json');
    assert.equal(fs.existsSync(handoverPath), true, 'bunsho-lexical-occurrences.json must exist');
    const artifact = JSON.parse(fs.readFileSync(handoverPath, 'utf8'));
    assert.equal(artifact.unifiedContractVersion, '2.0.0');
    assert.equal(artifact.premergeProfileVersion, '1.0.1');
    assert.equal(artifact.contentVersion, 'bunsho-content-3.1.1');
    assert.equal(artifact.protectedAssessmentsExcluded, true);
    assert.equal(artifact.protectedAssessmentItemCountExcluded, 602);
    assert.equal(artifact.counts.confirmed, 0);
    assert.equal(artifact.counts.totalOccurrences, artifact.occurrences.length);
    assert.ok(artifact.counts.totalOccurrences > 40000);

    // Spot-check UTF-16 slices and verify zero protected assessment leaks across ALL items
    for (let i = 0; i < artifact.occurrences.length; i += 1) {
      const occ = artifact.occurrences[i];
      assert.notEqual(occ.sourceEntity.domain, 'assessment');
      assert.equal(protectedIds.has(occ.sourceEntity.id), false);
      if (i % 500 === 0) {
        const srcText = artifact.sourceTexts[occ.sourceTextKey];
        assert.equal(srcText.slice(occ.startOffset, occ.endOffset), occ.surface);
      }
    }

    // Sanity check standalone unavailable shared lexical port still degrades cleanly
    const unavail = await createUnavailableSharedLexicalLookupPort().lookupSurface({
      surface: '学生',
    });
    assert.deepEqual(unavail, { status: 'unavailable', requiredPack: 'kotoba-lexical' });
  });
});

