/**
 * Logical route registry & shared NavigationPort adapters
 * (Common Pre-Convergence Contract V1.0.1 Section 9).
 *
 * Maps Foundations standalone hash routes to future unified destinations
 * (today, learn, practice, review, library), converts richer internal
 * FoundationsNavigationRequests into the exact frozen shared NavigationRequest,
 * preserves opaque origin tokens in a host-resolvable context registry, and
 * ensures standalone external links are never opened when a host handles navigation.
 */

import {
  buildCompanionDeepLink,
  buildCompanionQueryUrl,
  buildCompanionUrl,
} from '../data/ecosystem';
import type { CompanionConfig } from '../domain/types';
import type { AcademySubTab, AppRoute, ProgressSubTab } from '../engine/router';
import {
  FOUNDATIONS_SOURCE_APP,
  type FoundationsNavigationRequest,
  type FoundationsOriginContext,
  type NavigationDispatchResult,
  type NavigationPort,
  type NavigationRequest,
  type NavigationResult,
  type RouteRegistryEntry,
} from './contracts';

export const FOUNDATIONS_ROUTE_REGISTRY: readonly RouteRegistryEntry[] = [
  {
    id: 'foundations.today',
    standaloneHash: '#hub',
    aliases: ['#', '#hub'],
    logicalDestination: 'today',
    sourceApp: FOUNDATIONS_SOURCE_APP,
    moduleViewId: 'hub',
    supportsEmbeddedMount: false,
    description: 'Standalone Hub landing page (replaced by unified host Today dashboard after merge).',
  },
  {
    id: 'foundations.learn.curriculum',
    standaloneHash: '#kana/curriculum',
    aliases: ['#academy', '#kana', '#kana/intro', '#kana/guide'],
    logicalDestination: 'learn',
    sourceApp: FOUNDATIONS_SOURCE_APP,
    moduleViewId: 'curriculum',
    supportsEmbeddedMount: true,
    description: 'Guided kana acquisition curriculum paths (Hiragana-First, Katakana-First, Parallel).',
  },
  {
    id: 'foundations.learn.pronunciation',
    standaloneHash: '#kana/pronunciation',
    aliases: [],
    logicalDestination: 'learn',
    sourceApp: FOUNDATIONS_SOURCE_APP,
    moduleViewId: 'pronunciation',
    supportsEmbeddedMount: true,
    description: 'Foundational pronunciation academy (mora timing, sokuon, long vowels, devoicing, shadowing).',
  },
  {
    id: 'foundations.learn.handwriting',
    standaloneHash: '#kana/handwriting',
    aliases: [],
    logicalDestination: 'learn',
    sourceApp: FOUNDATIONS_SOURCE_APP,
    moduleViewId: 'handwriting',
    supportsEmbeddedMount: true,
    description: 'KanjiVG stroke-order guide and freehand kana handwriting studio.',
  },
  {
    id: 'foundations.practice.hub',
    standaloneHash: '#kana/practice',
    aliases: ['#games', '#practice', '#kana/games'],
    logicalDestination: 'practice',
    sourceApp: FOUNDATIONS_SOURCE_APP,
    moduleViewId: 'practice',
    supportsEmbeddedMount: true,
    description: 'Kana drills, Custom Practice Studio, and interactive arcade games.',
  },
  {
    id: 'foundations.practice.reading',
    standaloneHash: '#kana/reading',
    aliases: ['#kana/katakana_lab', '#kana/katakana-lab'],
    logicalDestination: 'practice',
    sourceApp: FOUNDATIONS_SOURCE_APP,
    moduleViewId: 'reading',
    supportsEmbeddedMount: true,
    description: 'Kana reading academy, mixed-script transfer, and Katakana laboratory.',
  },
  {
    id: 'foundations.review.flashcards',
    standaloneHash: '#kana/flashcards',
    aliases: ['#flashcards'],
    logicalDestination: 'review',
    sourceApp: FOUNDATIONS_SOURCE_APP,
    moduleViewId: 'flashcards',
    supportsEmbeddedMount: true,
    description: 'Customizable kana flashcard studio with optional FSRS-6 sync.',
  },
  {
    id: 'foundations.library.charts',
    standaloneHash: '#kana/charts',
    aliases: ['#charts'],
    logicalDestination: 'library',
    sourceApp: FOUNDATIONS_SOURCE_APP,
    moduleViewId: 'charts',
    supportsEmbeddedMount: true,
    description: 'Complete interactive Hiragana, Katakana, Yoon, and Extended Katakana reference charts.',
  },
  {
    id: 'foundations.review.analytics',
    standaloneHash: '#progress/analytics',
    aliases: ['#progress'],
    logicalDestination: 'review',
    sourceApp: FOUNDATIONS_SOURCE_APP,
    moduleViewId: 'progress:analytics',
    supportsEmbeddedMount: true,
    description: 'Kana readiness milestones, category mastery metrics, and confusion telemetry.',
  },
  {
    id: 'foundations.review.assessments',
    standaloneHash: '#progress/assessments',
    aliases: [],
    logicalDestination: 'review',
    sourceApp: FOUNDATIONS_SOURCE_APP,
    moduleViewId: 'progress:assessments',
    supportsEmbeddedMount: true,
    description: 'Placement and scoped kana diagnostic assessments.',
  },
  {
    id: 'foundations.review.history',
    standaloneHash: '#progress/history',
    aliases: [],
    logicalDestination: 'review',
    sourceApp: FOUNDATIONS_SOURCE_APP,
    moduleViewId: 'progress:history',
    supportsEmbeddedMount: true,
    description: 'Review event log with true FSRS undo and memory-target suspend controls.',
  },
  {
    id: 'foundations.settings',
    standaloneHash: '#progress/settings',
    aliases: ['#settings'],
    logicalDestination: 'library',
    sourceApp: FOUNDATIONS_SOURCE_APP,
    moduleViewId: 'progress:settings',
    supportsEmbeddedMount: false,
    description: 'Standalone preferences, companion links, backup/migration export, and data reset.',
  },
] as const;

export function findRouteEntryByHash(hash: string): RouteRegistryEntry | undefined {
  const normalized = (hash || '#hub').trim().toLowerCase();
  return FOUNDATIONS_ROUTE_REGISTRY.find(
    (entry) =>
      entry.standaloneHash === normalized ||
      entry.aliases.includes(normalized)
  );
}

export interface OriginContextRegistry {
  register(context: Omit<FoundationsOriginContext, 'token'> & { token?: string }): string;
  resolve(token: string | undefined): FoundationsOriginContext | undefined;
  clear(): void;
}

/**
 * Host-resolvable registry preserving rich Foundations origin context
 * (lesson, exercise, tab, entityRef) behind a stable opaque string token so
 * shared `NavigationRequest.origin` stays completely decoupled from internal types.
 */
export function createOriginContextRegistry(): OriginContextRegistry {
  const store = new Map<string, FoundationsOriginContext>();
  return {
    register(context) {
      const token =
        context.token?.trim() ||
        [
          'foundations',
          context.route,
          context.academyTab ?? context.progressTab ?? 'root',
          context.lessonId ? `lesson:${context.lessonId}` : null,
          context.exerciseId ? `ex:${context.exerciseId}` : null,
        ]
          .filter(Boolean)
          .join(':');
      store.set(token, { ...context, token });
      return token;
    },
    resolve(token) {
      return token ? store.get(token) : undefined;
    },
    clear() {
      store.clear();
    },
  };
}

/**
 * Converts a richer internal FoundationsNavigationRequest into an exact,
 * frozen shared `NavigationRequest` without leaking internal-only fields.
 */
export function toSharedNavigationRequest(
  request: FoundationsNavigationRequest,
  originRegistry?: OriginContextRegistry
): NavigationRequest {
  const originContext =
    'originContext' in request ? request.originContext : undefined;
  const origin = originContext
    ? originRegistry
      ? originRegistry.register(originContext)
      : originContext.token
    : request.origin;

  switch (request.type) {
    case 'open-entity':
      return {
        type: 'open-entity',
        entity: request.entity,
        ...(request.senseRef ? { senseRef: request.senseRef } : {}),
        ...(origin ? { origin } : {}),
      };

    case 'open-lesson':
      return {
        type: 'open-lesson',
        sourceApp: request.sourceApp,
        lessonId: request.lessonId,
        ...(origin ? { origin } : {}),
      };

    case 'open-practice': {
      const section = 'section' in request ? request.section : undefined;
      const mode = request.mode ?? section;
      return {
        type: 'open-practice',
        sourceApp: request.sourceApp,
        ...(mode ? { mode } : {}),
        ...(request.entityIds ? { entityIds: [...request.entityIds] } : {}),
        ...(origin ? { origin } : {}),
      };
    }

    case 'open-review':
      return {
        type: 'open-review',
        ...(request.sourceApp ? { sourceApp: request.sourceApp } : {}),
        ...(request.targetIds ? { targetIds: [...request.targetIds] } : {}),
        ...(origin ? { origin } : {}),
      };

    case 'open-dictionary':
      return {
        type: 'open-dictionary',
        query: request.query,
        ...(request.reading ? { reading: request.reading } : {}),
        ...(request.contextJa ? { contextJa: request.contextJa } : {}),
        ...(request.sourceRef ? { sourceRef: request.sourceRef } : {}),
        ...(origin ? { origin } : {}),
      };

    case 'return-origin':
      return {
        type: 'return-origin',
        ...(origin ? { origin } : {}),
      };
  }
}

export function toSharedNavigationResult(result: NavigationDispatchResult): NavigationResult {
  return {
    handled: result.handled,
    strategy: result.strategy,
    ...(result.reason ? { reason: result.reason } : {}),
  };
}

export interface StandaloneNavigationCallbacks {
  getCompanionConfig(): CompanionConfig;
  navigateInternal(params: {
    route: AppRoute;
    academyTab?: AcademySubTab;
    progressTab?: ProgressSubTab;
  }): void;
  openKanaEntity(kanaId: string): void;
  startLesson(lessonId: string): void | Promise<void>;
  startDueReviews(targetIds?: string[]): void | Promise<void>;
  onExternalLaunch?(app: 'kotoba' | 'bunsho', section?: string): void;
  originRegistry?: OriginContextRegistry;
}

const KNOWN_KOTOBA_SECTIONS = new Set(['vocabulary', 'kanji', 'dictionary', 'hanja']);
const KNOWN_BUNSHOU_SECTIONS = new Set(['grammar', 'sentences', 'dialogues', 'reading']);

export function resolveStandaloneExternalUrl(
  request: FoundationsNavigationRequest,
  companionConfig: CompanionConfig
): string | null {
  if (request.type === 'open-dictionary') {
    const targetApp = 'targetApp' in request ? request.targetApp : undefined;
    const target = targetApp === 'bunsho' ? 'bunshou' : 'kotoba';
    return buildCompanionQueryUrl(target, request.query, companionConfig);
  }
  if (request.type === 'open-practice' && request.sourceApp !== 'foundations') {
    const target = request.sourceApp === 'bunsho' ? 'bunshou' : 'kotoba';
    const rawSection = ('section' in request ? request.section : undefined) ?? request.mode;
    if (
      rawSection &&
      ((target === 'kotoba' && KNOWN_KOTOBA_SECTIONS.has(rawSection)) ||
        (target === 'bunshou' && KNOWN_BUNSHOU_SECTIONS.has(rawSection)))
    ) {
      return buildCompanionDeepLink(target, rawSection, companionConfig);
    }
    return buildCompanionUrl(target, companionConfig);
  }
  if (request.type === 'open-lesson' && request.sourceApp !== 'foundations') {
    const target = request.sourceApp === 'bunsho' ? 'bunshou' : 'kotoba';
    return buildCompanionUrl(target, companionConfig);
  }
  return null;
}

/**
 * Implements the exact frozen shared `NavigationPort` for standalone Foundations
 * execution (returning `NavigationResult` with strategy `"standalone" | "unhandled"`).
 */
export function createStandaloneNavigationPort(
  callbacks: StandaloneNavigationCallbacks
): NavigationPort {
  return {
    async dispatch(request: NavigationRequest): Promise<NavigationResult> {
      switch (request.type) {
        case 'open-entity': {
          if (request.entity.domain === 'foundations' && request.entity.kind === 'kana') {
            callbacks.openKanaEntity(request.entity.id);
            return { handled: true, strategy: 'standalone' };
          }
          return {
            handled: false,
            strategy: 'unhandled',
            reason: `Unsupported standalone entity ${request.entity.domain}/${request.entity.kind}`,
          };
        }

        case 'open-lesson': {
          if (request.sourceApp === 'foundations') {
            await callbacks.startLesson(request.lessonId);
            return { handled: true, strategy: 'standalone' };
          }
          const url = resolveStandaloneExternalUrl(request, callbacks.getCompanionConfig());
          if (url) {
            callbacks.onExternalLaunch?.(request.sourceApp);
            return { handled: true, strategy: 'standalone' };
          }
          return { handled: false, strategy: 'unhandled', reason: 'No companion URL configured' };
        }

        case 'open-practice': {
          if (request.sourceApp === 'foundations') {
            const tabMap: Record<string, AcademySubTab> = {
              curriculum: 'curriculum',
              charts: 'charts',
              flashcards: 'flashcards',
              practice: 'practice',
              games: 'practice',
              reading: 'reading',
              pronunciation: 'pronunciation',
              handwriting: 'handwriting',
            };
            const academyTab = (request.mode && tabMap[request.mode]) || 'practice';
            callbacks.navigateInternal({ route: 'academy', academyTab });
            return { handled: true, strategy: 'standalone' };
          }
          const url = resolveStandaloneExternalUrl(request, callbacks.getCompanionConfig());
          if (url) {
            callbacks.onExternalLaunch?.(request.sourceApp, request.mode);
            return { handled: true, strategy: 'standalone' };
          }
          return { handled: false, strategy: 'unhandled', reason: 'No companion URL configured' };
        }

        case 'open-review': {
          if (!request.sourceApp || request.sourceApp === 'foundations') {
            await callbacks.startDueReviews(request.targetIds);
            return { handled: true, strategy: 'standalone' };
          }
          return {
            handled: false,
            strategy: 'unhandled',
            reason: `Standalone Foundations cannot open foreign review queue for ${request.sourceApp}`,
          };
        }

        case 'open-dictionary': {
          const url = resolveStandaloneExternalUrl(request, callbacks.getCompanionConfig());
          if (url) {
            callbacks.onExternalLaunch?.('kotoba', 'dictionary');
            return { handled: true, strategy: 'standalone' };
          }
          return { handled: false, strategy: 'unhandled', reason: 'No companion URL configured' };
        }

        case 'return-origin': {
          const ctx = callbacks.originRegistry?.resolve(request.origin);
          if (ctx) {
            const route: AppRoute =
              ctx.route === 'academy' || ctx.route === 'progress' ? ctx.route : 'hub';
            callbacks.navigateInternal({
              route,
              academyTab: ctx.academyTab as AcademySubTab | undefined,
              progressTab: ctx.progressTab as ProgressSubTab | undefined,
            });
            return { handled: true, strategy: 'standalone' };
          }
          callbacks.navigateInternal({ route: 'hub' });
          return { handled: true, strategy: 'standalone' };
        }
      }
    },
  };
}

/**
 * Coordinates host-first dispatch: converts internal Foundations requests into
 * the frozen shared `NavigationRequest`, dispatches to the host `NavigationPort`
 * when bound, and NEVER falls through to standalone external links when the host
 * handles the request.
 */
export function createCoordinatedNavigationPort(params: {
  hostPort?: NavigationPort;
  standalonePort: NavigationPort;
  originRegistry?: OriginContextRegistry;
}): NavigationPort {
  return {
    async dispatch(request: NavigationRequest): Promise<NavigationResult> {
      const normalized = toSharedNavigationRequest(request, params.originRegistry);
      if (params.hostPort) {
        const hostResult = await params.hostPort.dispatch(normalized);
        if (hostResult.handled) {
          return hostResult;
        }
      }
      return params.standalonePort.dispatch(normalized);
    },
  };
}
