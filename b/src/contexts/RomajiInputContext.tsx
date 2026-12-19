import React, { createContext, useContext, useMemo } from 'react';
import { RomajiInputMode } from '../types/curriculum';

interface RomajiInputContextValue {
  mode: RomajiInputMode;
  setMode: (mode: RomajiInputMode) => void;
  cycleMode: () => void;
}

const RomajiInputContext = createContext<RomajiInputContextValue>({
  mode: 'off',
  setMode: () => undefined,
  cycleMode: () => undefined,
});

interface RomajiInputProviderProps {
  mode: RomajiInputMode;
  onChangeMode: (mode: RomajiInputMode) => void;
  children: React.ReactNode;
}

const MODE_ORDER: ReadonlyArray<RomajiInputMode> = ['off', 'hiragana', 'katakana'];

export const RomajiInputProvider: React.FC<RomajiInputProviderProps> = ({
  mode,
  onChangeMode,
  children,
}) => {
  const value = useMemo<RomajiInputContextValue>(
    () => ({
      mode,
      setMode: onChangeMode,
      cycleMode: () => {
        const idx = MODE_ORDER.indexOf(mode);
        const next = MODE_ORDER[(idx + 1) % MODE_ORDER.length];
        onChangeMode(next);
      },
    }),
    [mode, onChangeMode]
  );

  return <RomajiInputContext.Provider value={value}>{children}</RomajiInputContext.Provider>;
};

export function useRomajiInput(): RomajiInputContextValue {
  return useContext(RomajiInputContext);
}
