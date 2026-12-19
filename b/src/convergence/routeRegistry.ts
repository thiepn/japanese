/**
 * Bunshō Pre-Convergence Logical Route Registry & Navigation Adapter (§11)
 *
 * Maps every Bunshō screen to the five logical unified destinations
 * (`today`, `learn`, `practice`, `review`, `library`) while preserving standalone
 * routes, deep links, and host-delegated typed `NavigationRequest` handling.
 */

import {
  type AppScreenId,
  PRIMARY_NAV_REGISTRY,
  isFocusedActivityScreen,
  resolvePrimaryDestination,
} from '../utils/navigation';
import type {
  LogicalRouteEntry,
  NavigationHostPort,
  NavigationRequest,
  NavigationResult,
  UnifiedDestination,
} from './contract';

export const BUNSHO_LOGICAL_ROUTE_REGISTRY: readonly LogicalRouteEntry[] = [
  {
    screenId: 'today',
    unifiedDestination: 'today',
    standalonePath: '/today',
    isFocusedActivity: false,
    supportedRequests: ['return-context'],
    description: 'Bunshō daily home dashboard and guided daily plan.',
  },
  {
    screenId: 'learn',
    unifiedDestination: 'learn',
    standalonePath: '/learn',
    isFocusedActivity: false,
    supportedRequests: ['open-lesson'],
    description: 'Curriculum courses, sentence academy, grammar handbook, and reading academy.',
  },
  {
    screenId: 'unit',
    unifiedDestination: 'learn',
    standalonePath: '/learn/unit/:unitId',
    isFocusedActivity: false,
    supportedRequests: ['open-lesson', 'open-entity'],
    description: 'Focused unit workspace (sentences, grammar targets, dialogue, quick check).',
  },
  {
    screenId: 'grammar',
    unifiedDestination: 'learn',
    standalonePath: '/learn/grammar',
    isFocusedActivity: false,
    supportedRequests: ['open-lesson', 'open-entity'],
    description: 'Grammar handbook, target workbench (G001–G420), contrasts, and conjugation.',
  },
  {
    screenId: 'reading',
    unifiedDestination: 'learn',
    standalonePath: '/learn/reading',
    isFocusedActivity: false,
    supportedRequests: ['open-lesson', 'open-entity'],
    description: 'Graded reading academy (260 passages), comprehension checks, and writing tasks.',
  },
  {
    screenId: 'practice',
    unifiedDestination: 'practice',
    standalonePath: '/practice',
    isFocusedActivity: false,
    supportedRequests: ['open-practice', 'open-entity'],
    description: 'Active drills: cloze, transformations, dictation, dialogues, weakness clinic.',
  },
  {
    screenId: 'study',
    unifiedDestination: 'practice',
    standalonePath: '/study',
    isFocusedActivity: true,
    supportedRequests: ['open-review', 'open-practice', 'open-entity'],
    description: 'Focused sentence study & SRS flashcard session.',
  },
  {
    screenId: 'review',
    unifiedDestination: 'review',
    standalonePath: '/review',
    isFocusedActivity: false,
    supportedRequests: ['open-review'],
    description: 'Due sentence SM-2, mined sentence SRS, and grammar FSRS-4.5 review hub.',
  },
  {
    screenId: 'workout',
    unifiedDestination: 'review',
    standalonePath: '/review/workout',
    isFocusedActivity: true,
    supportedRequests: ['open-review'],
    description: 'One-click Guided Daily Workout (5/10/20 min balanced review & input session).',
  },
  {
    screenId: 'library',
    unifiedDestination: 'library',
    standalonePath: '/library',
    isFocusedActivity: false,
    supportedRequests: ['open-entity'],
    description: 'Searchable sentence library, favorites, mined sentences, mistakes, personal notes.',
  },
  {
    screenId: 'assessments',
    unifiedDestination: 'practice',
    standalonePath: '/practice/assessments',
    isFocusedActivity: true,
    supportedRequests: ['open-practice', 'open-entity'],
    description: 'Protected held-out placement, unit, course, and proficiency-band assessments.',
  },
  {
    screenId: 'progress',
    unifiedDestination: 'today',
    standalonePath: '/today/progress',
    isFocusedActivity: false,
    supportedRequests: ['return-context'],
    description: 'Forecast, streaks, weekly goals, and milestone seals.',
  },
  {
    screenId: 'settings',
    unifiedDestination: 'today',
    standalonePath: '/settings',
    isFocusedActivity: false,
    supportedRequests: ['return-context'],
    description: 'Standalone preferences, language controls, audio voice, and backup/migration export.',
  },
] as const;

export function mapBunshoScreenToUnifiedDestination(screen: AppScreenId): UnifiedDestination {
  return resolvePrimaryDestination(screen) ?? 'today';
}

export function isBunshoFocusedActivity(screen: AppScreenId): boolean {
  return isFocusedActivityScreen(screen);
}

export function getStandaloneRouteForRequest(request: NavigationRequest): {
  destination: UnifiedDestination;
  standaloneRoute: string;
  degradedReason?: string;
} {
  switch (request.type) {
    case 'open-entity': {
      const { entity } = request;
      if (entity.domain === 'kana') {
        return {
          destination: 'learn',
          standaloneRoute: '/learn/grammar',
          degradedReason: 'foundations-kana-unavailable',
        };
      }
      if (entity.domain === 'lexeme' || entity.domain === 'kanji') {
        return {
          destination: 'library',
          standaloneRoute: '/library',
          degradedReason: 'kotoba-dictionary-unavailable',
        };
      }
      if (entity.domain === 'grammar') {
        return {
          destination: 'learn',
          standaloneRoute: `/learn/grammar?target=${encodeURIComponent(entity.id)}`,
        };
      }
      if (entity.domain === 'reading') {
        return {
          destination: 'learn',
          standaloneRoute: `/learn/reading?id=${encodeURIComponent(entity.id)}`,
        };
      }
      if (entity.domain === 'assessment') {
        return {
          destination: 'practice',
          standaloneRoute: `/practice/assessments?id=${encodeURIComponent(entity.id)}`,
        };
      }
      if (entity.domain === 'expression') {
        return {
          destination: 'practice',
          standaloneRoute: `/practice?item=${encodeURIComponent(entity.id)}`,
        };
      }
      return {
        destination: 'library',
        standaloneRoute: `/library?highlight=${encodeURIComponent(entity.id)}`,
      };
    }

    case 'open-lesson': {
      if (request.unitId) {
        return {
          destination: 'learn',
          standaloneRoute: `/learn/unit/${encodeURIComponent(request.unitId)}`,
        };
      }
      if (request.section === 'grammar') {
        return { destination: 'learn', standaloneRoute: '/learn/grammar' };
      }
      if (request.section === 'reading') {
        return { destination: 'learn', standaloneRoute: '/learn/reading' };
      }
      return {
        destination: 'learn',
        standaloneRoute: request.level
          ? `/learn?level=${encodeURIComponent(request.level)}`
          : '/learn',
      };
    }

    case 'open-practice': {
      const params = new URLSearchParams();
      if (request.mode) params.set('mode', request.mode);
      if (request.level) params.set('level', request.level);
      if (request.unitId) params.set('unit', request.unitId);
      const qs = params.toString();
      return {
        destination: 'practice',
        standaloneRoute: qs ? `/practice?${qs}` : '/practice',
      };
    }

    case 'open-review': {
      if (request.scope === 'workout') {
        return {
          destination: 'review',
          standaloneRoute: `/review/workout?duration=${request.durationMinutes || 10}`,
        };
      }
      const params = new URLSearchParams();
      if (request.scope) params.set('scope', request.scope);
      if (request.level) params.set('level', request.level);
      const qs = params.toString();
      return {
        destination: 'review',
        standaloneRoute: qs ? `/review?${qs}` : '/review',
      };
    }

    case 'open-dictionary': {
      return {
        destination: 'library',
        standaloneRoute: `/library?q=${encodeURIComponent(request.surface)}`,
        degradedReason: 'kotoba-dictionary-unavailable',
      };
    }

    case 'return-context': {
      const dest = request.fallbackDestination || 'today';
      return {
        destination: dest,
        standaloneRoute: `/${dest}`,
      };
    }
  }
}

export interface BunshoNavigationAdapter {
  readonly routeRegistry: readonly LogicalRouteEntry[];
  readonly primaryDestinations: typeof PRIMARY_NAV_REGISTRY;
  navigate(request: NavigationRequest): Promise<NavigationResult>;
  mapScreenToUnifiedDestination: typeof mapBunshoScreenToUnifiedDestination;
  isFocusedActivity: typeof isBunshoFocusedActivity;
}

/**
 * Delegates typed `NavigationRequest`s to an injected unified host navigator when available,
 * and falls back cleanly to standalone route resolution or an optional standalone handler.
 */
export function createBunshoNavigationAdapter(options?: {
  hostPort?: NavigationHostPort;
  standaloneHandler?: (request: NavigationRequest, resolvedRoute: string) => void;
}): BunshoNavigationAdapter {
  return {
    routeRegistry: BUNSHO_LOGICAL_ROUTE_REGISTRY,
    primaryDestinations: PRIMARY_NAV_REGISTRY,
    mapScreenToUnifiedDestination: mapBunshoScreenToUnifiedDestination,
    isFocusedActivity: isBunshoFocusedActivity,

    async navigate(request: NavigationRequest): Promise<NavigationResult> {
      const host = options?.hostPort;
      if (host && (!host.canHandle || host.canHandle(request.type))) {
        const res = await host.navigate(request);
        if (res.handled) {
          return res;
        }
      }

      const fallback = getStandaloneRouteForRequest(request);
      if (request.type === 'open-dictionary' && fallback.degradedReason) {
        // Explicit honest degradation when Kotoba host dictionary is absent
        return {
          handled: false,
          delegatedToHost: false,
          destination: fallback.destination,
          standaloneRoute: fallback.standaloneRoute,
          degradedReason: fallback.degradedReason,
        };
      }

      options?.standaloneHandler?.(request, fallback.standaloneRoute);
      return {
        handled: true,
        delegatedToHost: false,
        destination: fallback.destination,
        standaloneRoute: fallback.standaloneRoute,
        degradedReason: fallback.degradedReason,
      };
    },
  };
}
