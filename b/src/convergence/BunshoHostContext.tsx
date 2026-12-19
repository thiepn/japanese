/**
 * Bunshō Pre-Convergence Host Context & Scoped Theme Wrapper (§10, §11, §14, §15 + P05 V1.0.1)
 *
 * Supplies injectable host services (`navigation`, `sharedNavigation`, `localization`,
 * `sharedLocalization`, `theme`, `audio`, `recording`, `lexicalLookup`,
 * `sharedLexicalLookup`, `onEvidence`, `onSharedEvidence`) to embedded Bunshō views.
 *
 * When `embedded` is true, theme tokens are applied strictly to a scoped wrapper
 * (`data-bunsho-embedded="true"`) rather than mutating `document.documentElement`,
 * preventing host layout, CSS, and document-level listener collisions.
 */

import React, { createContext, useContext, useEffect, useMemo } from 'react';
import { setHostAudioDelegate } from '../utils/audio';
import { createStandaloneAudioPort, createStandaloneRecordingPort } from './audioPort';
import { createUnavailableLexicalLookupPort } from './contentService';
import type {
  AudioServicePort,
  HostServices,
  LearningEvidenceEvent,
  LexicalLookupPort,
  LocalizationProfile,
  NavigationHostPort,
  RecordingServicePort,
  ThemeHostTokens,
} from './contract';
import { createBunshoNavigationAdapter, type BunshoNavigationAdapter } from './routeRegistry';
import {
  adaptInternalLexicalLookupPortToShared,
  adaptSharedLexicalLookupPortToInternal,
  createSharedNavigationPort,
  createUnavailableSharedLexicalLookupPort,
  fromSharedNavigationRequest,
  toSharedNavigationRequest,
} from './sharedAdapters';
import type {
  LearningEvidenceEvent as SharedLearningEvidenceEvent,
  LexicalLookupPort as SharedLexicalLookupPort,
  NavigationPort as SharedNavigationPort,
} from './sharedContract';

export interface ResolvedBunshoHostContext {
  embedded: boolean;
  audio: AudioServicePort;
  recording: RecordingServicePort;
  lexicalLookup: LexicalLookupPort;
  /** Frozen P05 V1.0.1 shared LexicalLookupPort (returns LookupResult<LexicalCandidate[]>) */
  sharedLexicalLookup: SharedLexicalLookupPort;
  navigation: BunshoNavigationAdapter;
  /** Frozen P05 V1.0.1 shared NavigationPort */
  sharedNavigation: SharedNavigationPort;
  localizationProfile: LocalizationProfile;
  theme?: ThemeHostTokens;
  emitEvidence: (event: LearningEvidenceEvent) => void;
  /** Frozen P05 V1.0.1 shared LearningEvidenceEvent emitter */
  emitSharedEvidence: (event: SharedLearningEvidenceEvent) => void;
}

const DEFAULT_LOCALIZATION: LocalizationProfile = {
  uiLanguage: 'en',
  explanationLanguage: 'en',
  answerLanguage: 'ja',
  comparisonLanguage: 'none',
  translationHidden: false,
};

const BunshoHostContext = createContext<ResolvedBunshoHostContext | null>(null);

export interface BunshoHostProviderProps {
  services?: HostServices;
  standaloneNavigationFallback?: NavigationHostPort;
  children: React.ReactNode;
}

export const BunshoHostProvider: React.FC<BunshoHostProviderProps> = ({
  services,
  children,
}) => {
  // Bind host-supplied audio service to Bunshō's shared audio module when mounted (§17).
  // Only overrides when the host explicitly provides a custom `services.audio` port.
  useEffect(() => {
    if (!services?.audio) return;
    setHostAudioDelegate(services.audio);
    return () => {
      setHostAudioDelegate(null);
    };
  }, [services?.audio]);

  const value = useMemo<ResolvedBunshoHostContext>(() => {
    const audio = services?.audio ?? createStandaloneAudioPort();
    const recording = services?.recording ?? createStandaloneRecordingPort();

    const sharedLexicalLookup: SharedLexicalLookupPort =
      services?.sharedLexicalLookup ??
      (services?.lexicalLookup
        ? adaptInternalLexicalLookupPortToShared(services.lexicalLookup)
        : createUnavailableSharedLexicalLookupPort());

    const lexicalLookup: LexicalLookupPort =
      services?.lexicalLookup ??
      (services?.sharedLexicalLookup
        ? adaptSharedLexicalLookupPortToInternal(services.sharedLexicalLookup)
        : createUnavailableLexicalLookupPort());

    const sharedNavigation = createSharedNavigationPort({
      hostPort: services?.sharedNavigation,
      standaloneHandler: services?.navigation
        ? (req) => {
            void services.navigation!.navigate(fromSharedNavigationRequest(req));
            return true;
          }
        : undefined,
    });

    const navigation = createBunshoNavigationAdapter({
      hostPort:
        services?.navigation ??
        (services?.sharedNavigation
          ? {
              async navigate(req) {
                const res = await services.sharedNavigation!.dispatch(
                  toSharedNavigationRequest(req)
                );
                return {
                  handled: res.handled,
                  delegatedToHost: res.strategy === 'host',
                  degradedReason: res.reason,
                };
              },
            }
          : undefined),
    });

    const sharedLocProfile = services?.sharedLocalization?.getProfile();
    const localizationProfile: LocalizationProfile = sharedLocProfile
      ? {
          uiLanguage: sharedLocProfile.uiLanguage,
          explanationLanguage: sharedLocProfile.explanationLanguage,
          answerLanguage: sharedLocProfile.answerLanguage,
          comparisonLanguage: sharedLocProfile.comparisonLanguage ?? 'none',
          translationHidden: sharedLocProfile.translationHidden,
        }
      : services?.localization?.getProfile() ?? DEFAULT_LOCALIZATION;

    const emitEvidence = (event: LearningEvidenceEvent) => {
      services?.onEvidence?.(event);
    };

    const emitSharedEvidence = (event: SharedLearningEvidenceEvent) => {
      services?.onSharedEvidence?.(event);
    };

    return {
      embedded: Boolean(services?.embedded),
      audio,
      recording,
      lexicalLookup,
      sharedLexicalLookup,
      navigation,
      sharedNavigation,
      localizationProfile,
      theme: services?.theme,
      emitEvidence,
      emitSharedEvidence,
    };
  }, [services]);

  const scopedStyle = useMemo<React.CSSProperties | undefined>(() => {
    if (!value.embedded || !value.theme) return undefined;
    const vars: Record<string, string> = {};
    if (value.theme.accentColor) vars['--season-accent'] = value.theme.accentColor;
    if (value.theme.fontDisplay) vars['--font-display'] = value.theme.fontDisplay;
    if (value.theme.fontSans) vars['--font-sans'] = value.theme.fontSans;
    if (value.theme.fontJapanese) vars['--font-jp'] = value.theme.fontJapanese;
    if (value.theme.fontMono) vars['--font-mono'] = value.theme.fontMono;
    if (value.theme.surfaceColor) vars.backgroundColor = value.theme.surfaceColor;
    return vars as React.CSSProperties;
  }, [value.embedded, value.theme]);

  if (value.embedded) {
    const isDark = value.theme?.colorScheme === 'dark';
    const season = value.theme?.seasonalTheme || 'classic';
    return (
      <BunshoHostContext.Provider value={value}>
        <div
          data-bunsho-embedded="true"
          data-season={season}
          className={isDark ? 'dark' : undefined}
          style={scopedStyle}
        >
          {children}
        </div>
      </BunshoHostContext.Provider>
    );
  }

  return <BunshoHostContext.Provider value={value}>{children}</BunshoHostContext.Provider>;
};

export function useBunshoHost(): ResolvedBunshoHostContext {
  const ctx = useContext(BunshoHostContext);
  if (ctx) return ctx;
  // Safe standalone default when used outside BunshoHostProvider
  return {
    embedded: false,
    audio: createStandaloneAudioPort(),
    recording: createStandaloneRecordingPort(),
    lexicalLookup: createUnavailableLexicalLookupPort(),
    sharedLexicalLookup: createUnavailableSharedLexicalLookupPort(),
    navigation: createBunshoNavigationAdapter(),
    sharedNavigation: createSharedNavigationPort(),
    localizationProfile: DEFAULT_LOCALIZATION,
    emitEvidence: () => undefined,
    emitSharedEvidence: () => undefined,
  };
}
