export type AppRoute = 'hub' | 'academy' | 'charts' | 'games' | 'progress';

export type AcademySubTab =
  | 'curriculum'
  | 'charts'
  | 'flashcards'
  | 'practice'
  | 'reading'
  | 'pronunciation'
  | 'handwriting';

export type ProgressSubTab = 'analytics' | 'assessments' | 'history' | 'settings';

export interface ParsedHashRoute {
  route: 'hub' | 'academy' | 'progress';
  academyTab: AcademySubTab;
  progressTab: ProgressSubTab;
  /** Optional deep hint when legacy #kana/katakana_lab, #kana/games, or #kana/intro is visited */
  readingHint?: 'katakana_lab';
  practiceHint?: 'games';
  openWritingGuide?: boolean;
}

const VALID_ACADEMY_TABS = new Set<string>([
  'curriculum',
  'charts',
  'flashcards',
  'practice',
  'reading',
  'pronunciation',
  'handwriting',
]);

const VALID_PROGRESS_TABS = new Set<string>([
  'analytics',
  'assessments',
  'history',
  'settings',
]);

export function normalizeAcademyTab(raw?: string | null): {
  tab: AcademySubTab;
  readingHint?: 'katakana_lab';
  practiceHint?: 'games';
  openWritingGuide?: boolean;
} {
  if (!raw) return { tab: 'curriculum' };
  const cleaned = raw.trim().toLowerCase();
  if (cleaned === 'games') return { tab: 'practice', practiceHint: 'games' };
  if (cleaned === 'katakana_lab' || cleaned === 'katakana-lab') {
    return { tab: 'reading', readingHint: 'katakana_lab' };
  }
  if (cleaned === 'intro' || cleaned === 'guide') {
    return { tab: 'curriculum', openWritingGuide: true };
  }
  if (VALID_ACADEMY_TABS.has(cleaned)) {
    return { tab: cleaned as AcademySubTab };
  }
  return { tab: 'curriculum' };
}

export function normalizeProgressTab(raw?: string | null): ProgressSubTab {
  if (!raw) return 'analytics';
  const cleaned = raw.trim().toLowerCase();
  if (VALID_PROGRESS_TABS.has(cleaned)) {
    return cleaned as ProgressSubTab;
  }
  return 'analytics';
}

/**
 * Parses URL hash routes like:
 *   #hub
 *   #kana/curriculum, #kana/charts, #kana/practice, #kana/reading, #kana/pronunciation, #kana/handwriting
 *   #progress/analytics, #progress/assessments, #progress/history, #progress/settings
 * Gracefully normalizes legacy aliases (#charts, #games, #kana/games, #kana/katakana_lab, #kana/intro).
 */
export function parseHashRoute(hash: string): ParsedHashRoute {
  const cleaned = (hash || '').replace(/^#\/?/, '').trim().toLowerCase();
  if (!cleaned || cleaned === 'hub' || cleaned === 'main-content') {
    return { route: 'hub', academyTab: 'curriculum', progressTab: 'analytics' };
  }

  const [section, sub] = cleaned.split('/');

  if (section === 'charts') {
    return { route: 'academy', academyTab: 'charts', progressTab: 'analytics' };
  }
  if (section === 'flashcards') {
    return { route: 'academy', academyTab: 'flashcards', progressTab: 'analytics' };
  }
  if (section === 'games') {
    return { route: 'academy', academyTab: 'practice', progressTab: 'analytics', practiceHint: 'games' };
  }
  if (section === 'practice') {
    return { route: 'academy', academyTab: 'practice', progressTab: 'analytics' };
  }
  if (section === 'kana' || section === 'academy') {
    const normalized = normalizeAcademyTab(sub);
    const parsed: ParsedHashRoute = {
      route: 'academy',
      academyTab: normalized.tab,
      progressTab: 'analytics',
    };
    if (normalized.readingHint) parsed.readingHint = normalized.readingHint;
    if (normalized.practiceHint) parsed.practiceHint = normalized.practiceHint;
    if (normalized.openWritingGuide) parsed.openWritingGuide = normalized.openWritingGuide;
    return parsed;
  }
  if (section === 'progress') {
    return {
      route: 'progress',
      academyTab: 'curriculum',
      progressTab: normalizeProgressTab(sub),
    };
  }
  if (section === 'settings') {
    return {
      route: 'progress',
      academyTab: 'curriculum',
      progressTab: 'settings',
    };
  }

  return { route: 'hub', academyTab: 'curriculum', progressTab: 'analytics' };
}

export function serializeHashRoute(
  route: AppRoute,
  academyTab: AcademySubTab,
  progressTab: ProgressSubTab
): string {
  if (route === 'hub') return '#hub';
  if (route === 'charts') return '#kana/charts';
  if (route === 'games') return '#kana/practice';
  if (route === 'academy') return `#kana/${academyTab}`;
  return `#progress/${progressTab}`;
}

/**
 * Deterministic rounding for built-in study timer logging into the daily routine.
 * Returns 0 if elapsedMs <= 0; otherwise at least 1 minute so short logged sessions are honestly recorded.
 */
export function computeLoggedMinutes(elapsedMs: number): number {
  if (!Number.isFinite(elapsedMs) || elapsedMs <= 0) return 0;
  return Math.max(1, Math.round(elapsedMs / 60000));
}
