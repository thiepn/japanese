import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ALL_SENTENCES } from '../data/sentences';
import { READING_ACADEMY_PASSAGES } from '../data/readings';
import { PracticeActivityRecord } from '../types/curriculum';
import { buildMixedRetrievalSession } from './activePractice';
import { generateScrambleTiles } from './linguistics';
import { getMilestoneBadges } from './srs';
import { createInitialAppState, validateAndNormalizeStateObject } from './storage';

const readSrc = (relPath: string) =>
  fs.readFileSync(path.resolve(process.cwd(), relPath), 'utf8').replace(/\r\n/g,'\n');

test('Storage preserves position-only reading records (attempts: 0) and does not falsely unlock Story Explorer', () => {
  const base = createInitialAppState();
  const sampleReadingId = READING_ACADEMY_PASSAGES[0].id;
  const completedReadingId = READING_ACADEMY_PASSAGES[1].id;

  const validated = validateAndNormalizeStateObject({
    ...base,
    readingAssessments: {
      [sampleReadingId]: {
        readingId: sampleReadingId,
        completedDate: '',
        score: 0,
        bestScore: 0,
        totalQuestions: 0,
        passed: false,
        perfectScore: false,
        attempts: 0,
        lastBlockIndex: 2,
        lastMode: 'intensive',
      },
      [completedReadingId]: {
        readingId: completedReadingId,
        completedDate: '2026-12-05',
        score: 2,
        bestScore: 3,
        totalQuestions: 3,
        passed: true,
        attempts: 2,
      },
    },
  });

  assert.equal(validated.valid, true);
  const posOnly = validated.state?.readingAssessments?.[sampleReadingId];
  assert.ok(posOnly);
  assert.equal(posOnly.attempts, 0);
  assert.equal(posOnly.totalQuestions, 0);
  assert.equal(posOnly.perfectScore, false);
  assert.equal(posOnly.lastBlockIndex, 2);

  const completed = validated.state?.readingAssessments?.[completedReadingId];
  assert.ok(completed);
  assert.equal(completed.attempts, 2);
  assert.equal(completed.totalQuestions, 3);
  assert.equal(completed.perfectScore, true);

  // Position-only entries alone must NOT count toward reading completion badges
  const posOnlyState = {
    ...base,
    readingAssessments: {
      [sampleReadingId]: posOnly,
    },
  };
  const badges = getMilestoneBadges(posOnlyState, ALL_SENTENCES, '2026-12-05', 'en');
  const storyExplorer = badges.find((b) => b.id === 'dialogue-reader-10');
  assert.ok(storyExplorer);
  assert.equal(storyExplorer.unlocked, false);
  assert.ok(storyExplorer.progressText.startsWith('0 /'), `Expected 0 attempted readings, got ${storyExplorer.progressText}`);
});

test('Storage keeps the NEWEST entries when capping newest-first history arrays', () => {
  const base = createInitialAppState();

  // Arrays are stored newest-first ([newest, ..., oldest])
  const fluencyLogs = Array.from({ length: 320 }, (_, i) => ({
    id: `fl-${i}`,
    readingId: READING_ACADEMY_PASSAGES[0].id,
    completedAt: `2026-12-05T00:${String(Math.floor(i / 60)).padStart(2, '0')}:${String(i % 60).padStart(2, '0')}.000Z`,
    mode: 'extensive' as const,
    elapsedSeconds: 45,
    charCount: 180,
    charsPerMinute: 240,
    assisted: false,
    rereadNumber: 1,
  }));

  const practiceHistory: PracticeActivityRecord[] = Array.from({ length: 1220 }, (_, i) => ({
    id: `pr-${i}`,
    format: 'mixed_retrieval',
    completedAt: `2026-12-05T01:00:00.000Z`,
    level: 'A1.1',
    itemId: `item-${i}`,
    outcomes: { correct: 1 },
    assistedCount: 0,
    totalItems: 1,
  }));

  const dialogueHistory = Array.from({ length: 520 }, (_, i) => ({
    id: `dh-${i}`,
    scenarioId: 'sc-1',
    level: 'A1.1' as const,
    turnId: `t-${i}`,
    turnRole: 'learner_produce' as const,
    learnerInput: `入力${i}`,
    modelAnswerJa: 'はい',
    modelRevealed: false,
    outcome: 'self_assessed' as const,
    timestamp: '2026-12-05T02:00:00.000Z',
  }));

  const validated = validateAndNormalizeStateObject({
    ...base,
    readingFluencyLogs: fluencyLogs,
    practiceHistory,
    dialogueHistory,
  });

  assert.equal(validated.valid, true);
  assert.equal(validated.state?.readingFluencyLogs?.length, 300);
  assert.equal(validated.state?.readingFluencyLogs?.[0]?.id, 'fl-0');
  assert.equal(validated.state?.readingFluencyLogs?.[299]?.id, 'fl-299');

  assert.equal(validated.state?.practiceHistory?.length, 1200);
  assert.equal(validated.state?.practiceHistory?.[0]?.id, 'pr-0');
  assert.equal(validated.state?.practiceHistory?.[1199]?.id, 'pr-1199');

  assert.equal(validated.state?.dialogueHistory?.length, 500);
  assert.equal(validated.state?.dialogueHistory?.[0]?.id, 'dh-0');
  assert.equal(validated.state?.dialogueHistory?.[499]?.id, 'dh-499');
});

test('Mixed retrieval penalizes the 30 MOST RECENT practiceHistory items rather than oldest', () => {
  const baseline = buildMixedRetrievalSession({
    level: 'A1.1',
    sessionSize: 8,
    sessionSeed: 'recency-check',
  });
  const baselineIds = baseline.map((i) => i.id);

  // Put baseline IDs as the NEWEST items (index 0..7 with newest timestamps), followed by 40 older dummy items
  const newestFirstHistory: PracticeActivityRecord[] = [
    ...baselineIds.map((id, idx) => ({
      id: `recent-${idx}`,
      format: 'mixed_retrieval' as const,
      completedAt: `2026-12-05T12:${String(59 - idx).padStart(2, '0')}:00.000Z`,
      level: 'A1.1' as const,
      itemId: id,
      outcomes: { correct: 1 },
      assistedCount: 0,
      totalItems: 1,
    })),
    ...Array.from({ length: 40 }, (_, i) => ({
      id: `old-${i}`,
      format: 'mixed_retrieval' as const,
      completedAt: `2026-11-01T00:${String(i).padStart(2, '0')}:00.000Z`,
      level: 'A1.1' as const,
      itemId: `old-dummy-${i}`,
      outcomes: { correct: 1 },
      assistedCount: 0,
      totalItems: 1,
    })),
  ];

  const afterRecent = buildMixedRetrievalSession({
    level: 'A1.1',
    sessionSize: 8,
    sessionSeed: 'recency-check',
    practiceHistory: newestFirstHistory,
  });

  // Because baseline items were just practiced, the new session must rotate away from them
  assert.notDeepEqual(
    afterRecent.map((i) => i.id),
    baselineIds
  );

  // Also verify chronological (oldest-first) input still picks newest by completedAt
  const afterChronological = buildMixedRetrievalSession({
    level: 'A1.1',
    sessionSize: 8,
    sessionSeed: 'recency-check',
    practiceHistory: [...newestFirstHistory].reverse(),
  });
  assert.deepEqual(
    afterChronological.map((i) => i.id),
    afterRecent.map((i) => i.id)
  );
});

test('generateScrambleTiles splits comma greetings cleanly without stray artifacts', () => {
  const greetingSentence = ALL_SENTENCES.find(
    (s) => s.japanese.startsWith('すみません') && s.japanese.includes('、')
  );
  assert.ok(greetingSentence);
  const { correctTiles } = generateScrambleTiles(greetingSentence);
  assert.ok(correctTiles.length >= 2);
  for (const tile of correctTiles) {
    assert.equal(tile.text.includes('View'), false);
  }
});

test('UI audit fixes are preserved across App, PracticeView, TopNav, StudyView, ProgressView, Reading, Grammar, Library, and Modals', () => {
  const appSrc = readSrc('src/App.tsx');
  assert.ok(
    appSrc.includes('setReadingInitialId(top.readingId);'),
    'handlePopReturnTarget must clear stale readingInitialId unconditionally'
  );
  assert.ok(
    appSrc.includes('handleOpenUnitGrammar(unitId, undefined, undefined, true)'),
    'GlobalSearchModal must avoid double return-stack push'
  );
  assert.ok(
    appSrc.includes('onOpenPractice={(tab) => {\n              if (tab) setPracticeTab(tab);\n              setAssessmentInitTab(undefined);'),
    'HomeView onOpenPractice must clear stale assessment init props'
  );

  const practiceSrc = readSrc('src/components/PracticeView.tsx');
  assert.ok(
    practiceSrc.includes('const handleCheckMixedItem = (overrideInput?: string)'),
    'handleCheckMixedItem must accept overrideInput for Enter-key Romaji flush safety'
  );
  assert.ok(
    practiceSrc.includes('handleCheckMixedItem(e.currentTarget.value)'),
    'Mixed Retrieval Enter handler must pass e.currentTarget.value'
  );
  assert.ok(
    practiceSrc.includes('const currentVal = e.currentTarget.value;'),
    'Interactive dialogue Enter handler must read e.currentTarget.value'
  );
  assert.ok(
    practiceSrc.includes("format: 'grammar_cloze'") &&
      practiceSrc.includes("format: 'grammar_contrast'"),
    'Grammar Cloze and Contrastive Drills must record practice activity'
  );
  assert.ok(
    practiceSrc.includes('setTransformIdx(0);') && practiceSrc.includes('setVariationIdx(0);'),
    'Changing PracticeView scope must reset Transformations and Variations state'
  );

  const topNavSrc = readSrc('src/components/TopNav.tsx');
  assert.ok(
    topNavSrc.includes('fixed right-3 top-[58px] sm:absolute'),
    'Quick Controls popover must use viewport-safe positioning on mobile'
  );
  assert.ok(
    topNavSrc.includes('setQuickControlsOpen(false);\n  }, [activeScreen]);'),
    'TopNav must close popovers when navigating to another screen'
  );

  const studySrc = readSrc('src/components/StudyView.tsx');
  assert.ok(
    studySrc.includes('[data-testid="quick-controls-popover"]'),
    'StudyView shortcuts must pause while Quick Controls popover is open'
  );

  const progressSrc = readSrc('src/components/ProgressView.tsx');
  assert.ok(
    progressSrc.includes('r.attempts > 0 && r.totalQuestions > 0'),
    'ProgressView readingQuizAvgPct must exclude position-only entries'
  );

  const readingSrc = readSrc('src/components/ReadingAcademyView.tsx');
  assert.ok(
    readingSrc.includes('existingAssessment && existingAssessment.attempts > 0'),
    'ReadingAcademyView must hide Best score badge for position-only entries'
  );

  const grammarSrc = readSrc('src/components/GrammarHandbookView.tsx');
  assert.ok(
    grammarSrc.includes('disabled={Boolean(grammarRecord)}'),
    'GrammarHandbookView In SRS button must not re-grade already-scheduled grammar'
  );

  const profSrc = readSrc('src/components/ProficiencyAssessmentsTab.tsx');
  assert.ok(
    profSrc.includes('submittedAttemptSeedsRef') &&
      profSrc.includes('activeConstrained.some((i) => exposedSet.has(i.id))'),
    'ProficiencyAssessmentsTab must guard double submission and detect constrained retakes'
  );

  const libSrc = readSrc('src/components/LibraryView.tsx');
  assert.ok(
    libSrc.includes('!m.resolved && !m.dismissed'),
    'LibraryView must exclude dismissed mistakes from open count and default list'
  );

  const toastSrc = readSrc('src/contexts/ToastContext.tsx');
  assert.ok(
    toastSrc.includes('pausedRef.current.delete(item.id)'),
    'ToastContext must clean up pausedRef on dedupe and eviction'
  );

  const clipSrc = readSrc('src/utils/clipboard.ts');
  assert.ok(
    clipSrc.includes('finally {') && clipSrc.includes('previousActiveElement?.focus?.()'),
    'Clipboard fallback must clean up DOM node in finally and restore focus'
  );

  const pwaSrc = readSrc('src/components/PWAInstallPrompt.tsx');
  assert.ok(
    pwaSrc.includes('dialog.showModal()') && pwaSrc.includes('onClose={() => setShowGuideModal(false)}') && pwaSrc.includes('e.target === e.currentTarget'),
    'PWA install guide modal must support Escape and backdrop click to close'
  );
});
