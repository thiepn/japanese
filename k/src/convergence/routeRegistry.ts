/**
 * Kotoba Logical Route Registry, Typed Navigation Router & Daily Recommendations
 *
 * Implements Sections 10 & 11 of Common Pre-Convergence Contract V1.0:
 *  - Maps every Kotoba view & specialized lab to the future unified destinations:
 *    `today` | `learn` | `practice` | `review` | `library`.
 *  - Preserves standalone routes and meaningful hash deep links.
 *  - Routes typed NavigationRequest objects to host navigation when present,
 *    degrading cleanly to standalone handlers otherwise.
 */

import type {
  DailyRecommendationCandidate,
  LogicalRouteEntry,
  NavigationPort,
  NavigationRequest,
  NavigationResult,
  UnifiedDestination,
} from '../contracts/unifiedContract';
import type { AdaptiveDailyPlan } from '../engine/planner';
import type { MemoryTarget } from '../types/learner';
import { toReviewTargetEnvelope } from './schedulerAdapter';

export const KOTOBA_LOGICAL_ROUTES: readonly LogicalRouteEntry[] = [
  {
    routeId: 'kotoba.today',
    standaloneTab: 'today',
    standaloneHashPath: '#/today',
    unifiedDestination: 'today',
    titleEn: 'Lexical Dashboard',
    titleKo: '오늘의 어휘·한자 학습',
    titleDe: 'Wortschatz-Übersicht',
    embeddable: true,
    owner: 'kotoba',
    notes: 'Contributes due lexical/kanji counts, leech alerts, and daily recommendations to unified Today.',
  },
  {
    routeId: 'kotoba.review.session',
    standaloneTab: 'study',
    standaloneHashPath: '#/review',
    unifiedDestination: 'review',
    titleEn: 'Vocabulary & Kanji FSRS Review',
    titleKo: '어휘·한자 FSRS 복습 세션',
    titleDe: 'Vokabel- & Kanji-Wiederholung',
    embeddable: true,
    owner: 'kotoba',
    notes: 'Executes Kotoba FSRS-6 scheduled reviews and lesson recall.',
  },
  {
    routeId: 'kotoba.academy.vocab',
    standaloneTab: 'academy',
    standaloneSubTab: 'vocab',
    standaloneHashPath: '#/academy/vocab',
    unifiedDestination: 'learn',
    titleEn: 'A1–C1 Vocabulary Curriculum',
    titleKo: 'A1–C1 어휘 커리큘럼',
    titleDe: 'A1–C1 Wortschatz-Lehrplan',
    embeddable: true,
    owner: 'kotoba',
  },
  {
    routeId: 'kotoba.academy.kanji',
    standaloneTab: 'academy',
    standaloneSubTab: 'kanji',
    standaloneHashPath: '#/academy/kanji',
    unifiedDestination: 'learn',
    titleEn: '2,136 Jōyō Kanji Academy',
    titleKo: '상용한자 2,136자 아카데미',
    titleDe: '2.136 Jōyō-Kanji-Akademie',
    embeddable: true,
    owner: 'kotoba',
  },
  {
    routeId: 'kotoba.academy.keisei',
    standaloneTab: 'academy',
    standaloneSubTab: 'keisei',
    standaloneHashPath: '#/academy/keisei',
    unifiedDestination: 'learn',
    titleEn: 'Keisei Phonetic Families',
    titleKo: '형성자 음독 계열',
    titleDe: 'Keisei-Lautfamilien',
    embeddable: true,
    owner: 'kotoba',
  },
  {
    routeId: 'kotoba.academy.twins',
    standaloneTab: 'academy',
    standaloneSubTab: 'twins',
    standaloneHashPath: '#/academy/twins',
    unifiedDestination: 'practice',
    titleEn: 'Visual Twins Kanji Contrast Lab',
    titleKo: '유사 한자 대조 랩',
    titleDe: 'Ähnliche-Kanji-Kontrastlabor',
    embeddable: true,
    owner: 'kotoba',
  },
  {
    routeId: 'kotoba.academy.stroke-quiz',
    standaloneTab: 'academy',
    standaloneSubTab: 'stroke-quiz',
    standaloneHashPath: '#/academy/stroke-quiz',
    unifiedDestination: 'practice',
    titleEn: 'KanjiVG Stroke-Order Drawing Quiz',
    titleKo: 'KanjiVG 필순 쓰기 퀴즈',
    titleDe: 'KanjiVG-Strichfolge-Quiz',
    embeddable: true,
    owner: 'kotoba',
  },
  {
    routeId: 'kotoba.dictionary.search',
    standaloneTab: 'dictionary',
    standaloneSubTab: 'search',
    standaloneHashPath: '#/dictionary',
    unifiedDestination: 'library',
    titleEn: 'Canonical Lexical Dictionary (71,000 Entries)',
    titleKo: '표준 일본어 어휘 사전 (71,000어)',
    titleDe: 'Kanonisches Wörterbuch (71.000 Einträge)',
    embeddable: true,
    owner: 'kotoba',
  },
  {
    routeId: 'kotoba.dictionary.compare',
    standaloneTab: 'dictionary',
    standaloneSubTab: 'compare',
    standaloneHashPath: '#/dictionary/compare',
    unifiedDestination: 'library',
    titleEn: 'Nuance Comparisons & Hanja Bridges',
    titleKo: '어휘 뉘앙스 비교·한자어 브리지',
    titleDe: 'Nuancenvergleiche & Hanja-Brücke',
    embeddable: true,
    owner: 'kotoba',
  },
  {
    routeId: 'kotoba.dictionary.library',
    standaloneTab: 'dictionary',
    standaloneSubTab: 'library',
    standaloneHashPath: '#/dictionary/library',
    unifiedDestination: 'library',
    titleEn: 'Personal Decks & Lexical Notebook',
    titleKo: '개인 단어장·어휘 노트',
    titleDe: 'Eigene Decks & Notizbuch',
    embeddable: true,
    owner: 'kotoba',
  },
  {
    routeId: 'kotoba.immersion.reader',
    standaloneTab: 'immersion',
    standaloneHashPath: '#/immersion',
    unifiedDestination: 'library',
    titleEn: 'Lexical Immersion, Graded Stories & i+1 Finder',
    titleKo: '어휘 몰입 독해·시리즈·i+1 문장 탐색기',
    titleDe: 'Lese-Immersion & i+1-Satzfinder',
    embeddable: true,
    owner: 'kotoba',
    notes: 'Connected grammar/comprehension passages belong to Bunshō in unified convergence; Kotoba provides lexical tokenization and i+1 mining.',
  },
  {
    routeId: 'kotoba.practice.collocations',
    standaloneTab: 'practice',
    standaloneSubTab: 'collocations',
    standaloneHashPath: '#/practice/collocations',
    unifiedDestination: 'practice',
    titleEn: 'Collocation Studio (3,307)',
    titleKo: '연어 스튜디오 (3,307)',
    titleDe: 'Kollokations-Studio (3.307)',
    embeddable: true,
    owner: 'kotoba',
  },
  {
    routeId: 'kotoba.practice.scramble',
    standaloneTab: 'practice',
    standaloneSubTab: 'scramble',
    standaloneHashPath: '#/practice/scramble',
    unifiedDestination: 'practice',
    titleEn: 'Sentence Scramble Collocation Builder',
    titleKo: '문장 조립 연어 빌더',
    titleDe: 'Satzbau-Kollokationstrainer',
    embeddable: true,
    owner: 'kotoba',
  },
  {
    routeId: 'kotoba.practice.transitivity',
    standaloneTab: 'practice',
    standaloneSubTab: 'transitivity',
    standaloneHashPath: '#/practice/transitivity',
    unifiedDestination: 'practice',
    titleEn: 'Transitivity Verb-Pair Contrast Lab',
    titleKo: '자·타동사 짝 대조 랩',
    titleDe: 'Transitivitäts-Verbpaar-Labor',
    embeddable: true,
    owner: 'kotoba',
  },
  {
    routeId: 'kotoba.practice.leech',
    standaloneTab: 'practice',
    standaloneSubTab: 'leech',
    standaloneHashPath: '#/practice/leech',
    unifiedDestination: 'practice',
    titleEn: 'Active Leech Rescue Workshop',
    titleKo: '취약 항목 구조 워크숍',
    titleDe: 'Leech-Rettungswerkstatt',
    embeddable: true,
    owner: 'kotoba',
  },
  {
    routeId: 'kotoba.practice.hanja',
    standaloneTab: 'practice',
    standaloneSubTab: 'hanja',
    standaloneHashPath: '#/practice/hanja',
    unifiedDestination: 'practice',
    titleEn: 'Hanja Bridge Lab',
    titleKo: '한자어 브리지 랩',
    titleDe: 'Hanja-Brückenlabor',
    embeddable: true,
    owner: 'kotoba',
  },
  {
    routeId: 'kotoba.settings',
    standaloneTab: 'settings',
    standaloneHashPath: '#/settings',
    unifiedDestination: 'today',
    titleEn: 'Standalone Settings & Data Ownership',
    titleKo: '독립 설정 및 데이터 소유권',
    titleDe: 'Einstellungen & Datenverwaltung',
    embeddable: false,
    owner: 'kotoba',
    notes: 'Replaced by unified host settings when embedded; retained for standalone operation.',
  },
] as const;

export function getRoutesForUnifiedDestination(
  destination: UnifiedDestination
): LogicalRouteEntry[] {
  return KOTOBA_LOGICAL_ROUTES.filter((r) => r.unifiedDestination === destination);
}

export function findLogicalRouteById(routeId: string): LogicalRouteEntry | undefined {
  return KOTOBA_LOGICAL_ROUTES.find((r) => r.routeId === routeId);
}

export interface StandaloneNavigationHandlers {
  openTab: (tab: 'today' | 'academy' | 'dictionary' | 'immersion' | 'practice' | 'settings') => void;
  inspectWord: (lexemeId: string) => void;
  inspectKanji: (literalOrId: string) => void;
  openPracticeLab: (subTab: string, focusLexemeId?: string) => void;
  startDueReview?: (entityIds?: string[], practiceOnly?: boolean) => void;
  onReturnToOrigin?: () => void;
}

/**
 * Resolves a typed NavigationRequest: prefers host navigation when supplied and capable,
 * otherwise executes Kotoba's standalone navigation handlers cleanly.
 */
export async function resolveNavigationRequest(
  request: NavigationRequest,
  standalone: StandaloneNavigationHandlers,
  hostNavigation?: NavigationPort
): Promise<NavigationResult> {
  if (hostNavigation && (!hostNavigation.canHandle || hostNavigation.canHandle(request))) {
    const res = await hostNavigation.navigate(request);
    if (res.handled) return res;
  }

  switch (request.type) {
    case 'open-entity': {
      if (request.entity.domain === 'lexical' && request.entity.kind === 'lexeme') {
        standalone.inspectWord(request.entity.id);
        return { handled: true, handledBy: 'standalone' };
      }
      if (request.entity.domain === 'lexical' && request.entity.kind === 'kanji') {
        const lit = request.entity.id.startsWith('kanji:U+')
          ? String.fromCodePoint(parseInt(request.entity.id.slice('kanji:U+'.length), 16))
          : request.entity.id;
        standalone.inspectKanji(lit);
        return { handled: true, handledBy: 'standalone' };
      }
      return {
        handled: false,
        handledBy: 'fallback',
        reason: `Entity ${request.entity.domain}:${request.entity.kind} belongs to a companion module not mounted in standalone Kotoba.`,
      };
    }

    case 'open-lesson': {
      if (request.sourceApp !== 'kotoba') {
        return {
          handled: false,
          handledBy: 'fallback',
          reason: `Lesson ${request.lessonId} belongs to ${request.sourceApp} (companion module not mounted in standalone Kotoba).`,
        };
      }
      standalone.openTab('academy');
      return { handled: true, handledBy: 'standalone' };
    }

    case 'open-practice': {
      if (request.sourceApp !== 'kotoba') {
        return {
          handled: false,
          handledBy: 'fallback',
          reason: `Practice activity ${request.activityId} belongs to ${request.sourceApp}.`,
        };
      }
      standalone.openPracticeLab(request.activityId, request.focusEntity?.id);
      return { handled: true, handledBy: 'standalone' };
    }

    case 'open-review': {
      if (standalone.startDueReview) {
        const ids =
          request.entityIds ||
          request.targetEnvelopes?.map((e) => e.entity.id);
        standalone.startDueReview(ids, request.practiceOnly);
        return { handled: true, handledBy: 'standalone' };
      }
      standalone.openTab('today');
      return { handled: true, handledBy: 'standalone' };
    }

    case 'open-dictionary-lookup': {
      standalone.openTab('dictionary');
      return { handled: true, handledBy: 'standalone' };
    }

    case 'return-to-origin': {
      if (standalone.onReturnToOrigin) {
        standalone.onReturnToOrigin();
      } else {
        standalone.openTab('today');
      }
      return { handled: true, handledBy: 'standalone' };
    }
  }
}

/**
 * Generates typed DailyRecommendationCandidate items for the future unified Today hub
 * strictly from Kotoba's real adaptive plan and FSRS memory targets.
 */
export function buildKotobaDailyRecommendations(params: {
  plan: AdaptiveDailyPlan;
  memoryTargets: MemoryTarget[];
  contentVersion?: string;
}): DailyRecommendationCandidate[] {
  const { plan, memoryTargets, contentVersion = '2026.12.4' } = params;
  const candidates: DailyRecommendationCandidate[] = [];

  const allDue = [...plan.dueVocabTargets, ...plan.dueKanjiTargets];
  if (allDue.length > 0) {
    candidates.push({
      id: 'kotoba-rec-due-reviews',
      sourceApp: 'kotoba',
      destination: 'review',
      priority: 100,
      kind: 'due-reviews',
      titleEn: `Review ${allDue.length} due vocabulary & kanji items`,
      titleKo: `복습 시기 어휘·한자 ${allDue.length}개 진행`,
      titleDe: `${allDue.length} fällige Vokabeln & Kanji wiederholen`,
      subtitleEn: `FSRS-6 scheduled recall (${plan.dueVocabTargets.length} vocab · ${plan.dueKanjiTargets.length} kanji)`,
      subtitleKo: `FSRS-6 예약 회상 (어휘 ${plan.dueVocabTargets.length} · 한자 ${plan.dueKanjiTargets.length})`,
      subtitleDe: `FSRS-6 Wiederholung (${plan.dueVocabTargets.length} Vokabeln · ${plan.dueKanjiTargets.length} Kanji)`,
      dueCount: allDue.length,
      estimatedMinutes: Math.max(2, Math.ceil(allDue.length * 0.45)),
      navigationRequest: {
        type: 'open-review',
        sourceApp: 'kotoba',
        targetEnvelopes: allDue.slice(0, 40).map((t) => toReviewTargetEnvelope(t, contentVersion)),
      },
    });
  }

  const activeLeechEntityIds = new Set(
    memoryTargets
      .filter(
        (t) =>
          !t.suspended &&
          (t.card.lapses >= 2 || t.directFailureCount >= 3) &&
          (!t.leechRescuedAt || t.updatedAt > t.leechRescuedAt)
      )
      .map((t) => t.entityId)
  );
  if (activeLeechEntityIds.size > 0) {
    candidates.push({
      id: 'kotoba-rec-leech-rescue',
      sourceApp: 'kotoba',
      destination: 'practice',
      priority: 80,
      kind: 'leech-rescue',
      titleEn: `Rescue ${activeLeechEntityIds.size} stubborn leech item(s)`,
      titleKo: `반복 취약 항목 ${activeLeechEntityIds.size}개 집중 구조`,
      titleDe: `${activeLeechEntityIds.size} hartnäckige Problemkarten retten`,
      subtitleEn: '3-stage contrast micro-drill without inflating FSRS mastery',
      subtitleKo: 'FSRS 숙달도를 왜곡하지 않는 3단계 대조 집중 훈련',
      subtitleDe: '3-stufiges Kontrasttraining ohne FSRS-Verzerrung',
      dueCount: activeLeechEntityIds.size,
      estimatedMinutes: 4,
      navigationRequest: {
        type: 'open-practice',
        sourceApp: 'kotoba',
        activityId: 'leech',
      },
    });
  }

  if (plan.recommendedNextLessonId) {
    candidates.push({
      id: `kotoba-rec-lesson-${plan.recommendedNextLessonId}`,
      sourceApp: 'kotoba',
      destination: 'learn',
      priority: 65,
      kind: 'lesson',
      titleEn: `Continue lesson: ${plan.recommendedNextLessonLabelEn}`,
      titleKo: `다음 레슨 계속: ${plan.recommendedNextLessonLabelKo}`,
      titleDe: `Lektion fortsetzen: ${plan.recommendedNextLessonLabelEn}`,
      subtitleEn: plan.rationaleEn || 'Curated vocabulary and kanji progression',
      subtitleKo: plan.rationaleKo || '엄선 어휘 및 한자 단계별 학습',
      subtitleDe: plan.rationaleEn || 'Kuratierter Wortschatz- und Kanji-Aufbau',
      estimatedMinutes: Math.max(5, Math.min(15, plan.estimatedMinutes || 8)),
      navigationRequest: {
        type: 'open-lesson',
        sourceApp: 'kotoba',
        lessonId: plan.recommendedNextLessonId,
      },
    });
  }

  candidates.push({
    id: 'kotoba-rec-iplusone',
    sourceApp: 'kotoba',
    destination: 'library',
    priority: 40,
    kind: 'immersion',
    titleEn: 'Discover i+1 sentences matched to your vocabulary',
    titleKo: '내 어휘력에 맞춘 i+1 문장 탐색',
    titleDe: 'Passende i+1-Sätze zu deinem Wortschatz entdecken',
    subtitleEn: 'Offline corpus sentences with one unfamiliar target word',
    subtitleKo: '익숙한 문맥 속 새 단어 1개만 포함된 문장 추천',
    subtitleDe: 'Offline-Korpussätze mit genau einem neuen Zielwort',
    estimatedMinutes: 5,
    navigationRequest: {
      type: 'open-dictionary-lookup',
      query: '',
    },
  });

  return candidates.sort((a, b) => b.priority - a.priority);
}
