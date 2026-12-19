/**
 * Bunshō Portable Pre-Convergence Entry Point (React Host UI Bindings, §3 & §4)
 *
 * Exports host-embeddable Bunshō React views, contextual Kotoba lexical lookup
 * bindings, and context providers without importing `src/App.tsx`, `src/main.tsx`,
 * `src/index.css`, or standalone shell chrome.
 */

export { BunshoHostProvider, useBunshoHost } from './BunshoHostContext';
export type { BunshoHostProviderProps, ResolvedBunshoHostContext } from './BunshoHostContext';
export { BunshoEmbeddedView } from './BunshoEmbeddedView';
export type { BunshoEmbeddedSurface, BunshoEmbeddedViewProps } from './BunshoEmbeddedView';
export {
  ContextualLexicalPanel,
  buildConfirmedLexicalEncounterEvent,
  useContextualLexicalLookup,
} from './ContextualLexicalLookup';
export type {
  ContextualLexicalLookupState,
  ContextualLexicalPanelProps,
  LexicalLookupTrigger,
  ReferenceAccessNotice,
} from './ContextualLexicalLookup';

// Direct portable exports of all 13 specialized Bunshō instructional modules (§3)
export { LearnView } from '../components/LearnView';
export { UnitWorkspaceView } from '../components/UnitWorkspaceView';
export { CurriculumView } from '../components/CurriculumView';
export { GrammarHandbookView } from '../components/GrammarHandbookView';
export { GrammarTargetWorkbench } from '../components/GrammarTargetWorkbench';
export { StudyView } from '../components/StudyView';
export { ReadingAcademyView } from '../components/ReadingAcademyView';
export { GuidedWorkoutView } from '../components/GuidedWorkoutView';
export { ConjugationDojoPanel } from '../components/ConjugationDojoPanel';
export { SentenceLabPanel } from '../components/SentenceLabPanel';
export { WeaknessClinicPanel } from '../components/WeaknessClinicPanel';
export { AssessmentsView } from '../components/AssessmentsView';
export { LibraryView } from '../components/LibraryView';
export { ReviewHubView } from '../components/ReviewHubView';
export { ProgressView } from '../components/ProgressView';

export const BUNSHO_PORTABLE_MODULES = [
  { surface: 'learn', component: 'LearnView', path: 'src/components/LearnView.tsx' },
  { surface: 'unit', component: 'UnitWorkspaceView', path: 'src/components/UnitWorkspaceView.tsx' },
  { surface: 'curriculum', component: 'CurriculumView', path: 'src/components/CurriculumView.tsx' },
  { surface: 'grammar', component: 'GrammarHandbookView', path: 'src/components/GrammarHandbookView.tsx' },
  { surface: 'grammar-target', component: 'GrammarTargetWorkbench', path: 'src/components/GrammarTargetWorkbench.tsx' },
  { surface: 'study', component: 'StudyView', path: 'src/components/StudyView.tsx' },
  { surface: 'reading', component: 'ReadingAcademyView', path: 'src/components/ReadingAcademyView.tsx' },
  { surface: 'workout', component: 'GuidedWorkoutView', path: 'src/components/GuidedWorkoutView.tsx' },
  { surface: 'conjugation', component: 'ConjugationDojoPanel', path: 'src/components/ConjugationDojoPanel.tsx' },
  { surface: 'sentence-lab', component: 'SentenceLabPanel', path: 'src/components/SentenceLabPanel.tsx' },
  { surface: 'weakness-clinic', component: 'WeaknessClinicPanel', path: 'src/components/WeaknessClinicPanel.tsx' },
  { surface: 'assessments', component: 'AssessmentsView', path: 'src/components/AssessmentsView.tsx' },
  { surface: 'library', component: 'LibraryView', path: 'src/components/LibraryView.tsx' },
] as const;

export * from './index';
