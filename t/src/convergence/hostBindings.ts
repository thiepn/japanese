/**
 * Host binding contract for mounting THIEPN Japanese Foundations inside a
 * future Unified THIEPN Japanese host shell (Common Pre-Convergence Contract V1.0.1).
 *
 * Zero React or DOM dependencies so headless services and React wrappers share
 * the exact same injection interface.
 */

import type { AcademySubTab, ProgressSubTab } from '../engine/router';
import type {
  AudioPort,
  EvidenceSinkPort,
  LexicalLookupPort,
  LocalizationPort,
  LocalizationProfile,
  NavigationPort,
  RecorderPort,
} from './contracts';
import type { FoundationsRepository } from './repository';

export interface FoundationsHostBindings {
  /** Replaceable learner data repository (defaults to in-memory in embeddedMode, IndexedDB in standalone) */
  repository?: FoundationsRepository;
  /** Replaceable audio/TTS/SFX service (defaults to lazy standalone Web Speech + WebAudio SFX) */
  audioPort?: AudioPort;
  /** Replaceable voice-shadowing microphone recorder (defaults to local MediaRecorder) */
  recorderPort?: RecorderPort;
  /** Host navigation handler implementing frozen shared NavigationPort */
  navigationPort?: NavigationPort;
  /** Shared lexical authority port supplied by Kotoba (defaults to honest unavailable port) */
  lexicalLookupPort?: LexicalLookupPort;
  /** Optional host evidence sink receiving standardized LearningEvidenceEvent records */
  evidenceSink?: EvidenceSinkPort;
  /** Optional host localization port implementing frozen shared LocalizationPort */
  localizationPort?: LocalizationPort;
  /** Optional host localization profile override */
  localizationOverride?: Partial<LocalizationProfile>;
  /**
   * When true, Foundations operates as an embedded host module:
   * - Does NOT mutate document.documentElement (theme/lang/text-size/reduced-motion)
   * - Does NOT bind global Cmd/Ctrl+K or '/' shortcuts
   * - Does NOT read/write window.location.hash, history.pushState, or standalone sessionStorage
   * - Does NOT open standalone IndexedDB if no host repository is provided
   * - Never mounts standalone TopBar, MobileNav, CommandPalette, or PWAControls
   */
  embeddedMode?: boolean;
  /**
   * When true alongside `embeddedMode`, missing `repository` binds a fail-honest
   * unavailable host repository that rejects persistent writes instead of
   * silently reporting success via ephemeral memory.
   */
  requireHostRepository?: boolean;
  /** Initial internal route when mounted inside a host without reading window.location.hash */
  initialRoute?: 'hub' | 'academy' | 'progress';
  initialAcademyTab?: AcademySubTab;
  initialProgressTab?: ProgressSubTab;
}
