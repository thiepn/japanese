import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  Check,
  Heart,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { JapaneseFontStyle, KanaIdentity } from '../../domain/types';
import {
  buildKanaRainPool,
  getDailyChallengeSeed,
  getGameHighStats,
  getKanaRainWaveParams,
  getTodayDateKey,
  matchKanaRainInput,
  scoreKanaRainHit,
  type KanaRainConfig,
} from '../../engine/arcadeGames';
import { createSeededRng, shuffleSeeded } from '../../engine/exerciseEngine';
import { playGameSfx } from '../../services/gameSfx';
import { useApp } from '../../context/AppContext';
import { tr } from '../../i18n';
import { HanamaruStamp } from '../JapaneseAccents';

type GamePhase = 'TITLE_MENU' | 'PLAYING' | 'PAUSED' | 'GAME_OVER';

interface FallingTile {
  uid: string;
  unit: KanaIdentity;
  lane: number; // 0..4
  yPct: number; // 0..100
  speedFactor: number;
  fontStyle: JapaneseFontStyle;
}

interface PopBurst {
  uid: string;
  lane: number;
  yPct: number;
  points: number;
  char: string;
}

const LANES = 5;
const MAX_LIVES = 3;
const CHALLENGE_FONTS: JapaneseFontStyle[] = ['sans', 'serif', 'brush'];

function fontClassFor(style: JapaneseFontStyle): string {
  if (style === 'serif') return 'font-jp-serif';
  if (style === 'brush') return 'font-jp-brush';
  return 'font-jp-sans';
}

interface KanaRainGameProps {
  onExit: () => void;
}

export const KanaRainGame: React.FC<KanaRainGameProps> = ({ onExit }) => {
  const { state, recordGameResult, openCharacterModal, playAudio } = useApp();
  const locale = state.settings.locale;
  const todayKey = useMemo(() => getTodayDateKey(), []);
  const stats = useMemo(
    () => getGameHighStats(state.games, 'kana_rain', todayKey),
    [state.games, todayKey]
  );

  const [phase, setPhase] = useState<GamePhase>('TITLE_MENU');
  const [config, setConfig] = useState<KanaRainConfig>({
    script: 'hiragana',
    tiers: { basic: true, dakuten: false, yoon: false, extended: false },
    difficulty: 'standard',
    daily: false,
  });
  const [sfxOn, setSfxOn] = useState(true);

  // Active play state
  const [tiles, setTiles] = useState<FallingTile[]>([]);
  const [bursts, setBursts] = useState<PopBurst[]>([]);
  const [buffer, setBuffer] = useState('');
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [clearedCount, setClearedCount] = useState(0);
  const [missedUnits, setMissedUnits] = useState<KanaIdentity[]>([]);
  const [lives, setLives] = useState(MAX_LIVES);
  const [wave, setWave] = useState(1);
  const [baselineFlash, setBaselineFlash] = useState(false);
  const [isNewBest, setIsNewBest] = useState(false);

  // Refs for clean animation loop without stale closures
  const phaseRef = useRef<GamePhase>('TITLE_MENU');
  const tilesRef = useRef<FallingTile[]>([]);
  const scoreRef = useRef(0);
  const comboRef = useRef(0);
  const maxComboRef = useRef(0);
  const clearedRef = useRef(0);
  const missedCountRef = useRef(0);
  const livesRef = useRef(MAX_LIVES);
  const waveRef = useRef(1);
  const startedAtRef = useRef(0);
  const elapsedPlayMsRef = useRef(0);
  const spawnAccumRef = useRef(0);
  const lastFrameRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const uidCounterRef = useRef(0);
  const poolRef = useRef<KanaIdentity[]>([]);
  const rngRef = useRef<() => number>(Math.random);
  const configRef = useRef<KanaRainConfig>(config);
  const sfxOnRef = useRef(sfxOn);
  const volumeRef = useRef(state.settings.audioVolume);
  const bestBeforeRef = useRef(stats.bestScore);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const playfieldRef = useRef<HTMLDivElement | null>(null);
  const [fieldHeight, setFieldHeight] = useState(380);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);
  useEffect(() => {
    configRef.current = config;
  }, [config]);
  useEffect(() => {
    sfxOnRef.current = sfxOn;
  }, [sfxOn]);
  useEffect(() => {
    volumeRef.current = state.settings.audioVolume;
  }, [state.settings.audioVolume]);

  const scheduleTimeout = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      timersRef.current = timersRef.current.filter((t) => t !== id);
      fn();
    }, ms);
    timersRef.current.push(id);
  }, []);

  const clearAllHandles = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    for (const id of timersRef.current) window.clearTimeout(id);
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearAllHandles();
  }, [clearAllHandles]);

  // Keep playfield height synchronized across mobile/tablet/desktop viewports
  useEffect(() => {
    const el = playfieldRef.current;
    if (!el) return;
    const syncHeight = () => {
      const h = el.clientHeight;
      if (h > 0) setFieldHeight(h);
    };
    syncHeight();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(syncHeight);
    ro.observe(el);
    return () => ro.disconnect();
  }, [phase]);

  const finishGame = useCallback(() => {
    if (phaseRef.current === 'GAME_OVER') return;
    clearAllHandles();
    phaseRef.current = 'GAME_OVER';
    setPhase('GAME_OVER');

    const finalScore = scoreRef.current;
    const finalCleared = clearedRef.current;
    const finalMissed = missedCountRef.current;
    const finalMaxCombo = maxComboRef.current;
    const cfg = configRef.current;

    setIsNewBest(finalScore > bestBeforeRef.current && finalScore > 0);
    if (sfxOnRef.current && finalCleared > 0) {
      playGameSfx('victory', volumeRef.current);
    }

    if (finalCleared + finalMissed > 0) {
      void recordGameResult({
        gameId: 'kana_rain',
        score: finalScore,
        correct: finalCleared,
        total: Math.max(1, finalCleared + finalMissed),
        durationMs: Math.max(1000, Math.round(elapsedPlayMsRef.current)),
        timed: cfg.difficulty !== 'relaxed',
        difficulty: cfg.difficulty,
        maxCombo: finalMaxCombo,
        isDailyChallenge: cfg.daily,
        dailyDateKey: cfg.daily ? todayKey : undefined,
      });
    }
  }, [clearAllHandles, recordGameResult, todayKey]);

  const spawnTile = useCallback(() => {
    const pool = poolRef.current;
    if (pool.length === 0) return;
    const rng = rngRef.current;

    // Pick a lane that doesn't have a tile near the top (yPct < 22)
    const occupiedTop = new Set(tilesRef.current.filter((t) => t.yPct < 22).map((t) => t.lane));
    const openLanes = [0, 1, 2, 3, 4].filter((l) => !occupiedTop.has(l));
    const lane =
      openLanes.length > 0
        ? openLanes[Math.floor(rng() * openLanes.length) % openLanes.length]
        : Math.floor(rng() * LANES) % LANES;

    // Avoid duplicating a character currently active if possible
    const activeChars = new Set(tilesRef.current.map((t) => t.unit.romaji));
    let unit = pool[Math.floor(rng() * pool.length) % pool.length];
    for (let tries = 0; tries < 6; tries++) {
      if (!activeChars.has(unit.romaji)) break;
      unit = pool[Math.floor(rng() * pool.length) % pool.length];
    }

    const fontStyle: JapaneseFontStyle =
      configRef.current.difficulty === 'challenge'
        ? CHALLENGE_FONTS[Math.floor(rng() * CHALLENGE_FONTS.length) % CHALLENGE_FONTS.length]
        : 'sans';

    uidCounterRef.current += 1;
    const nextTile: FallingTile = {
      uid: `rain_${uidCounterRef.current}`,
      unit,
      lane,
      yPct: -4,
      speedFactor: 0.9 + rng() * 0.22,
      fontStyle,
    };

    tilesRef.current = [...tilesRef.current, nextTile];
    setTiles(tilesRef.current);
  }, []);

  const stepLoop = useCallback(
    (timestamp: number) => {
      if (phaseRef.current !== 'PLAYING') {
        lastFrameRef.current = null;
        return;
      }

      if (lastFrameRef.current === null) {
        lastFrameRef.current = timestamp;
      }
      const rawDtMs = timestamp - lastFrameRef.current;
      lastFrameRef.current = timestamp;
      // Cap frame delta to 80ms to protect against tab resume jumps
      const dtMs = Math.min(80, Math.max(0, rawDtMs));
      elapsedPlayMsRef.current += dtMs;

      const params = getKanaRainWaveParams(waveRef.current, configRef.current.difficulty);
      spawnAccumRef.current += dtMs;
      if (
        (tilesRef.current.length === 0 && spawnAccumRef.current >= 320) ||
        (spawnAccumRef.current >= params.spawnIntervalMs &&
          tilesRef.current.length < params.maxConcurrent)
      ) {
        spawnAccumRef.current = 0;
        spawnTile();
      }

      const dyBase = (params.speedPctPerSec * dtMs) / 1000;
      const surviving: FallingTile[] = [];
      const dropped: FallingTile[] = [];

      for (const tile of tilesRef.current) {
        const nextY = tile.yPct + dyBase * tile.speedFactor;
        if (nextY >= 100) {
          dropped.push(tile);
        } else {
          surviving.push({ ...tile, yPct: nextY });
        }
      }

      tilesRef.current = surviving;
      setTiles(surviving);

      if (dropped.length > 0) {
        missedCountRef.current += dropped.length;
        comboRef.current = 0;
        setCombo(0);
        setMissedUnits((prev) => {
          const seen = new Set(prev.map((u) => u.id));
          const added = dropped.map((d) => d.unit).filter((u) => !seen.has(u.id));
          return [...prev, ...added].slice(0, 24);
        });
        setBaselineFlash(true);
        scheduleTimeout(() => setBaselineFlash(false), 260);
        if (sfxOnRef.current) playGameSfx('miss', volumeRef.current);

        if (configRef.current.difficulty !== 'relaxed') {
          const nextLives = Math.max(0, livesRef.current - dropped.length);
          livesRef.current = nextLives;
          setLives(nextLives);
          if (nextLives <= 0) {
            finishGame();
            return;
          }
        }
      }

      rafRef.current = requestAnimationFrame(stepLoop);
    },
    [finishGame, scheduleTimeout, spawnTile]
  );

  // Auto-pause on tab blur so players never lose lives when switching windows
  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden && phaseRef.current === 'PLAYING') {
        phaseRef.current = 'PAUSED';
        setPhase('PAUSED');
        if (rafRef.current !== null) {
          cancelAnimationFrame(rafRef.current);
          rafRef.current = null;
        }
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const startRun = useCallback(
    (overrideCfg?: KanaRainConfig) => {
      const cfg = overrideCfg ?? configRef.current;
      clearAllHandles();
      bestBeforeRef.current = stats.bestScore;

      const seed = cfg.daily
        ? getDailyChallengeSeed('kana_rain', todayKey)
        : (Date.now() % 1000000) + 17;
      rngRef.current = createSeededRng(seed);
      poolRef.current = buildKanaRainPool(cfg);

      tilesRef.current = [];
      scoreRef.current = 0;
      comboRef.current = 0;
      maxComboRef.current = 0;
      clearedRef.current = 0;
      missedCountRef.current = 0;
      livesRef.current = MAX_LIVES;
      waveRef.current = 1;
      elapsedPlayMsRef.current = 0;
      spawnAccumRef.current = 0;
      startedAtRef.current = Date.now();
      lastFrameRef.current = null;

      setTiles([]);
      setBursts([]);
      setBuffer('');
      setScore(0);
      setCombo(0);
      setMaxCombo(0);
      setClearedCount(0);
      setMissedUnits([]);
      setLives(MAX_LIVES);
      setWave(1);
      setIsNewBest(false);

      phaseRef.current = 'PLAYING';
      setPhase('PLAYING');
      spawnTile();
      rafRef.current = requestAnimationFrame(stepLoop);
      scheduleTimeout(() => inputRef.current?.focus(), 40);
    },
    [clearAllHandles, scheduleTimeout, spawnTile, stats.bestScore, stepLoop, todayKey]
  );

  const resumeGame = useCallback(() => {
    if (phaseRef.current !== 'PAUSED') return;
    phaseRef.current = 'PLAYING';
    setPhase('PLAYING');
    lastFrameRef.current = null;
    rafRef.current = requestAnimationFrame(stepLoop);
    scheduleTimeout(() => inputRef.current?.focus(), 30);
  }, [scheduleTimeout, stepLoop]);

  const pauseGame = useCallback(() => {
    if (phaseRef.current !== 'PLAYING') return;
    phaseRef.current = 'PAUSED';
    setPhase('PAUSED');
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const popTileById = useCallback(
    (uid: string) => {
      const target = tilesRef.current.find((t) => t.uid === uid);
      if (!target) return;

      tilesRef.current = tilesRef.current.filter((t) => t.uid !== uid);
      setTiles(tilesRef.current);

      const nextCombo = comboRef.current + 1;
      comboRef.current = nextCombo;
      setCombo(nextCombo);
      if (nextCombo > maxComboRef.current) {
        maxComboRef.current = nextCombo;
        setMaxCombo(nextCombo);
      }

      const pts = scoreKanaRainHit(nextCombo, configRef.current.difficulty);
      scoreRef.current += pts;
      setScore(scoreRef.current);

      const nextCleared = clearedRef.current + 1;
      clearedRef.current = nextCleared;
      setClearedCount(nextCleared);

      const nextWave = 1 + Math.floor(nextCleared / 10);
      if (nextWave !== waveRef.current) {
        waveRef.current = nextWave;
        setWave(nextWave);
      }

      if (sfxOnRef.current) {
        playGameSfx(nextCombo > 0 && nextCombo % 5 === 0 ? 'combo' : 'hit', volumeRef.current);
      }

      const burst: PopBurst = {
        uid: `burst_${uid}`,
        lane: target.lane,
        yPct: target.yPct,
        points: pts,
        char: target.unit.char,
      };
      setBursts((prev) => [...prev, burst]);
      scheduleTimeout(() => {
        setBursts((prev) => prev.filter((b) => b.uid !== burst.uid));
      }, 420);
    },
    [scheduleTimeout]
  );

  const handleBufferChange = useCallback(
    (rawNext: string) => {
      const cleaned = rawNext.replace(/[^a-zA-Z\u3041-\u3096\u30A1-\u30FAー]/g, '').slice(0, 6);
      setBuffer(cleaned);
      if (!cleaned || phaseRef.current !== 'PLAYING') return;

      // Sort active tiles lowest-first (highest yPct) so typing clears the most urgent match
      const sorted = [...tilesRef.current].sort((a, b) => b.yPct - a.yPct);
      const exactMatch = sorted.find((t) => matchKanaRainInput(t.unit, cleaned) === 'exact');
      if (exactMatch) {
        // Avoid premature pop of 'n' if another active tile is 'na'/'ni'/'nu'/'ne'/'no' and user typed 'n'
        const hasLongerPrefix =
          cleaned.toLowerCase() === 'n' &&
          sorted.some((t) => t.uid !== exactMatch.uid && matchKanaRainInput(t.unit, 'n') === 'prefix');
        if (!hasLongerPrefix) {
          popTileById(exactMatch.uid);
          setBuffer('');
          return;
        }
      }

      // If nothing matches as exact or prefix and length >= 3, clear gently after brief feedback
      const anyPrefix = sorted.some((t) => matchKanaRainInput(t.unit, cleaned) !== 'none');
      if (!anyPrefix && cleaned.length >= 3) {
        setBuffer('');
      }
    },
    [popTileById]
  );

  // Global keyboard support during PLAYING so players can type immediately
  useEffect(() => {
    if (phase !== 'PLAYING') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        if (buffer) setBuffer('');
        else pauseGame();
        return;
      }
      if (document.activeElement === inputRef.current) return;
      if (e.key === 'Backspace') {
        e.preventDefault();
        setBuffer((b) => b.slice(0, -1));
      } else if (/^[a-zA-Z]$/.test(e.key)) {
        e.preventDefault();
        handleBufferChange(buffer + e.key);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, buffer, handleBufferChange, pauseGame]);

  // Synchronized 4-button touch rail for mobile / tap play
  const lowestTile = useMemo(() => {
    if (tiles.length === 0) return null;
    return tiles.reduce((lowest, t) => (t.yPct > lowest.yPct ? t : lowest), tiles[0]);
  }, [tiles]);

  const lowestTileUid = lowestTile?.uid ?? null;
  const lowestTileUnit = lowestTile?.unit ?? null;

  // Recompute choices only when the lowest tile actually changes (not at 60fps!)
  const touchChoices = useMemo(() => {
    if (!lowestTileUid || !lowestTileUnit) return [];
    const pool = poolRef.current.length > 0 ? poolRef.current : buildKanaRainPool(config);
    const seed = lowestTileUid.split('').reduce((acc, c) => acc + c.charCodeAt(0) * 31, 7);
    const rng = createSeededRng(seed);
    const usedRomaji = new Set([lowestTileUnit.romaji.toLowerCase()]);
    const decoys: KanaIdentity[] = [];
    for (const cand of shuffleSeeded(pool, rng)) {
      const r = cand.romaji.toLowerCase();
      if (usedRomaji.has(r)) continue;
      usedRomaji.add(r);
      decoys.push(cand);
      if (decoys.length >= 3) break;
    }
    return shuffleSeeded([lowestTileUnit, ...decoys], rng);
  }, [lowestTileUid, lowestTileUnit, config]);

  const handleTouchChoice = (chosen: KanaIdentity) => {
    if (phase !== 'PLAYING' || !lowestTile) return;
    const matching = [...tilesRef.current]
      .sort((a, b) => b.yPct - a.yPct)
      .find((t) => t.unit.romaji.toLowerCase() === chosen.romaji.toLowerCase());
    if (matching) {
      popTileById(matching.uid);
      setBuffer('');
    } else {
      comboRef.current = 0;
      setCombo(0);
      if (sfxOnRef.current) playGameSfx('miss', volumeRef.current);
    }
  };

  // ---------------- TITLE MENU ----------------
  if (phase === 'TITLE_MENU') {
    const poolPreviewSize = buildKanaRainPool(config).length;

    return (
      <div className="mx-auto max-w-3xl space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onExit}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {tr(locale, 'Arcade', '아케이드', 'Arcade')}
            </button>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-50">
              {tr(locale, 'Kana Rain', '가나 레인 (Kana Rain)', 'Kana-Regen')}
              <span lang="ja" className="ml-2 font-jp-serif text-xs font-normal text-slate-400">
                仮名雨
              </span>
            </h2>
          </div>

          <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {stats.bestScore > 0
              ? `${tr(locale, 'Best', '최고', 'Bestwert')}: ${stats.bestScore} · ${tr(locale, 'Combo', '콤보', 'Kombo')} ×${stats.bestCombo}`
              : tr(locale, 'No runs yet', '첫 도전', 'Noch kein Lauf')}
          </div>
        </div>

        <div className="app-card space-y-6 p-6">
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {tr(
              locale,
              'Kana calligraphy slips drift down the page. Type the romaji (or tap quick keys on touchscreens) before they touch the baseline to build combos and climb waves.',
              '종이 위로 떨어지는 가나 카드를 바닥에 닿기 전에 로마자로 입력(또는 하단 버튼 터치)해 없애며 콤보와 웨이브를 이어가세요.',
              'Kana-Karten schweben herab. Tippe das Rōmaji (oder nutze die Schnell-Tasten), bevor sie die Grundlinie erreichen, um Kombos aufzubauen.'
            )}
          </p>

          {/* Free Play vs Daily Challenge */}
          <div className="grid gap-2.5 sm:grid-cols-2">
            <button
              type="button"
              aria-pressed={!config.daily}
              onClick={() => setConfig((c) => ({ ...c, daily: false }))}
              className={`rounded-xl border p-3.5 text-left transition-colors ${
                !config.daily
                  ? 'border-[#254E8A] bg-[#EFF5FF] text-[#254E8A] dark:border-[#6EA3F2] dark:bg-[#6EA3F2]/15 dark:text-[#93BDF7]'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-[#131924] dark:text-slate-300'
              }`}
            >
              <p className="text-xs font-bold">{tr(locale, 'Free Play', '자유 플레이', 'Freies Spiel')}</p>
              <p className="mt-0.5 text-[11px] opacity-80">
                {tr(locale, 'Fresh randomized drops every run.', '매 판 새로운 순서로 무작위 출제됩니다.', 'Jeder Lauf mit neuer Zufallsfolge.')}
              </p>
            </button>
            <button
              type="button"
              aria-pressed={config.daily}
              onClick={() =>
                setConfig((c) => ({
                  ...c,
                  daily: true,
                  difficulty: c.difficulty === 'relaxed' ? 'standard' : c.difficulty,
                }))
              }
              className={`rounded-xl border p-3.5 text-left transition-colors ${
                config.daily
                  ? 'border-[#254E8A] bg-[#EFF5FF] text-[#254E8A] dark:border-[#6EA3F2] dark:bg-[#6EA3F2]/15 dark:text-[#93BDF7]'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-[#131924] dark:text-slate-300'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <p className="inline-flex items-center gap-1.5 text-xs font-bold">
                  <Calendar className="h-3.5 w-3.5" />
                  {tr(locale, 'Daily Challenge', '오늘의 챌린지', 'Tages-Challenge')}
                </p>
                {stats.dailyClearedToday && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#1F7A54] dark:text-[#4FD19B]">
                    <Check className="h-3 w-3" />
                    {tr(locale, 'Cleared', '완료', 'Geschafft')}
                  </span>
                )}
              </div>
              <p className="mt-0.5 text-[11px] opacity-80">
                {tr(locale, `Seeded sequence for ${todayKey}.`, `${todayKey} 오늘의 고정 시드 도전.`, `Feste Tagesfolge für ${todayKey}.`)}
              </p>
            </button>
          </div>

          {/* Script & Tiers */}
          <div className="grid gap-5 border-t border-slate-100 pt-5 sm:grid-cols-2 dark:border-slate-800">
            <div className="space-y-2.5">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                {tr(locale, 'Script', '문자 선택', 'Schrift')}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: 'hiragana', label: tr(locale, 'Hiragana', '히라가나', 'Hiragana') },
                    { id: 'katakana', label: tr(locale, 'Katakana', '가타카나', 'Katakana') },
                    { id: 'both', label: tr(locale, 'Both', '모두', 'Beide') },
                  ] as const
                ).map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-pressed={config.script === s.id}
                    onClick={() =>
                      setConfig((c) => {
                        const nextTiers =
                          s.id === 'hiragana'
                            ? { ...c.tiers, extended: false }
                            : c.tiers;
                        const anyActive =
                          nextTiers.basic ||
                          nextTiers.dakuten ||
                          nextTiers.yoon ||
                          (s.id !== 'hiragana' && nextTiers.extended);
                        return {
                          ...c,
                          script: s.id,
                          tiers: anyActive ? nextTiers : { ...nextTiers, basic: true },
                        };
                      })
                    }
                    className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      config.script === s.id
                        ? 'border-[#254E8A] bg-[#254E8A] text-white dark:border-[#6EA3F2] dark:bg-[#6EA3F2] dark:text-[#0B0F17]'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-200'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>

              <p className="pt-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
                {tr(locale, 'Character Sets', '출제 범위', 'Zeichensätze')}{' '}
                <span className="font-mono font-normal text-slate-400 tabular-nums">
                  ({poolPreviewSize})
                </span>
              </p>
              <div className="flex flex-wrap gap-2 text-xs">
                {(
                  [
                    { key: 'basic', label: tr(locale, 'Basic', '기본', 'Basis'), disabled: false },
                    { key: 'dakuten', label: tr(locale, 'Dakuten', '탁음', 'Dakuten'), disabled: false },
                    { key: 'yoon', label: tr(locale, 'Yōon', '요음', 'Yōon'), disabled: false },
                    {
                      key: 'extended',
                      label: tr(locale, 'Extended Kata', '확장 가타카나', 'Erw. Katakana'),
                      disabled: config.script === 'hiragana',
                    },
                  ] as const
                ).map((tier) => (
                  <label
                    key={tier.key}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1.5 ${
                      tier.disabled
                        ? 'cursor-not-allowed border-slate-100 text-slate-400 opacity-50 dark:border-slate-800'
                        : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-200'
                    }`}
                  >
                    <input
                      type="checkbox"
                      disabled={tier.disabled}
                      checked={config.tiers[tier.key]}
                      onChange={(e) =>
                        setConfig((c) => {
                          const nextTiers = { ...c.tiers, [tier.key]: e.target.checked };
                          const hasAny =
                            nextTiers.basic ||
                            nextTiers.dakuten ||
                            nextTiers.yoon ||
                            (c.script !== 'hiragana' && nextTiers.extended);
                          if (!hasAny) return c;
                          return { ...c, tiers: nextTiers };
                        })
                      }
                      className="accent-[#254E8A] dark:accent-[#6EA3F2]"
                    />
                    <span>{tier.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Difficulty */}
            <div className="space-y-2.5">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                {tr(locale, 'Pace & Lives', '난이도 · 모드', 'Tempo & Modus')}
              </p>
              <div className="grid gap-2">
                {(
                  [
                    {
                      id: 'relaxed',
                      label: tr(locale, 'Relaxed Zen', '여유로운 젠 모드', 'Entspannter Zen-Modus'),
                      desc: tr(locale, 'No lives lost, gentle fall speed, end run anytime.', '목숨 차감 없음 · 느린 낙하 · 원할 때 종료.', 'Keine Leben, sanftes Tempo, jederzeit beenden.'),
                    },
                    {
                      id: 'standard',
                      label: tr(locale, 'Standard Arcade', '스탠다드 아케이드', 'Standard-Arcade'),
                      desc: tr(locale, '3 lives with smooth wave speed progression.', '목숨 3개 · 웨이브마다 자연스러운 속도 상승.', '3 Leben mit sanft steigendem Wellentempo.'),
                    },
                    {
                      id: 'challenge',
                      label: tr(locale, 'Challenge (Multi-Font)', '챌린지 (멀티 폰트)', 'Herausforderung (Multi-Font)'),
                      desc: tr(locale, 'Faster waves + Sans, Mincho & Brush font mix.', '빠른 속도 + 고딕·명조·필기체 랜덤 출제.', 'Schnelleres Tempo + Sans, Mincho & Pinsel.'),
                    },
                  ] as const
                ).map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    aria-pressed={config.difficulty === d.id}
                    onClick={() => setConfig((c) => ({ ...c, difficulty: d.id }))}
                    className={`rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                      config.difficulty === d.id
                        ? 'border-[#254E8A] bg-[#EFF5FF] text-[#254E8A] dark:border-[#6EA3F2] dark:bg-[#6EA3F2]/15 dark:text-[#93BDF7]'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-[#131924] dark:text-slate-300'
                    }`}
                  >
                    <p className="text-xs font-semibold">{d.label}</p>
                    <p className="text-[11px] opacity-80">{d.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setSfxOn((v) => !v)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-50"
            >
              {sfxOn ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              {sfxOn
                ? tr(locale, 'Sound FX on', '효과음 켜짐', 'Soundeffekte an')
                : tr(locale, 'Sound FX muted', '효과음 꺼짐', 'Soundeffekte aus')}
            </button>

            <button
              type="button"
              onClick={() => startRun()}
              className="inline-flex items-center gap-2 rounded-xl bg-[#254E8A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D3F73] dark:bg-[#6EA3F2] dark:text-[#0B0F17] dark:hover:bg-[#86B4F6]"
            >
              <Play className="h-4 w-4" />
              {tr(locale, 'Start Kana Rain', '가나 레인 시작', 'Kana-Regen starten')}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ---------------- GAME OVER SUMMARY ----------------
  if (phase === 'GAME_OVER') {
    const totalSeen = clearedCount + missedCountRef.current;
    const acc = totalSeen > 0 ? Math.round((clearedCount / totalSeen) * 100) : 100;

    return (
      <div className="mx-auto max-w-2xl space-y-5">
        <div className="app-card space-y-6 p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#1F7A54] dark:text-[#4FD19B]">
                {config.daily
                  ? tr(locale, 'Daily Kana Rain Complete', '오늘의 가나 레인 완료', 'Tages-Kana-Regen abgeschlossen')
                  : tr(locale, 'Run Complete', '라운드 완료', 'Lauf abgeschlossen')}
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold text-slate-900 dark:text-slate-50 tabular-nums">
                {score} {tr(locale, 'pts', '점', 'Pkt.')}
              </h2>
              {isNewBest && (
                <p className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#254E8A] dark:text-[#6EA3F2]">
                  <Sparkles className="h-3.5 w-3.5" />
                  {tr(locale, 'New personal best!', '새로운 최고 기록!', 'Neuer persönlicher Bestwert!')}
                </p>
              )}
            </div>
            {state.settings.gamificationEnabled && clearedCount >= 5 && (
              <div className="shrink-0">
                <HanamaruStamp size="md" />
              </div>
            )}
          </div>

          <dl className="grid grid-cols-2 gap-4 border-y border-slate-100 py-4 sm:grid-cols-4 dark:border-slate-800">
            <div>
              <dt className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {tr(locale, 'Cleared', '제거한 가나', 'Gelöst')}
              </dt>
              <dd className="mt-1 font-mono text-xl font-bold text-slate-900 dark:text-slate-50 tabular-nums">
                {clearedCount}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {tr(locale, 'Max Combo', '최대 콤보', 'Max. Kombo')}
              </dt>
              <dd className="mt-1 font-mono text-xl font-bold text-[#254E8A] dark:text-[#6EA3F2] tabular-nums">
                ×{maxCombo}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {tr(locale, 'Wave', '도달 웨이브', 'Welle')}
              </dt>
              <dd className="mt-1 font-mono text-xl font-bold text-slate-900 dark:text-slate-50 tabular-nums">
                {wave}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {tr(locale, 'Accuracy', '정확도', 'Genauigkeit')}
              </dt>
              <dd className="mt-1 font-mono text-xl font-bold text-[#1F7A54] dark:text-[#4FD19B] tabular-nums">
                {acc}%
              </dd>
            </div>
          </dl>

          {missedUnits.length > 0 && (
            <div className="space-y-2.5">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                {tr(
                  locale,
                  `Missed Characters (${missedUnits.length}) — tap to inspect or listen`,
                  `놓친 글자 (${missedUnits.length}) — 눌러서 획순·발음 확인`,
                  `Verpasste Zeichen (${missedUnits.length}) — zum Prüfen antippen`
                )}
              </p>
              <div className="flex flex-wrap gap-2">
                {missedUnits.map((u) => (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => {
                      playAudio(u.char);
                      openCharacterModal(u.id);
                    }}
                    className="flex items-center gap-2 rounded-xl border border-[#D14334]/25 bg-[#FEF2F2]/70 px-3 py-1.5 transition-colors hover:border-[#D14334] dark:border-[#F27B6D]/30 dark:bg-[#F27B6D]/10"
                  >
                    <span lang="ja" className="font-jp-sans text-lg font-semibold text-slate-900 dark:text-slate-50">
                      {u.char}
                    </span>
                    <span className="font-mono text-xs text-slate-600 dark:text-slate-300">
                      {u.romaji}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => startRun()}
              className="inline-flex items-center gap-2 rounded-xl bg-[#254E8A] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1D3F73] dark:bg-[#6EA3F2] dark:text-[#0B0F17] dark:hover:bg-[#86B4F6]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {tr(locale, 'Play Again', '다시 하기', 'Nochmal spielen')}
            </button>
            <button
              type="button"
              onClick={() => setPhase('TITLE_MENU')}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700/80 dark:bg-[#131924] dark:text-slate-200 dark:hover:bg-[#1A2232]"
            >
              {tr(locale, 'Change Setup', '설정 변경', 'Setup ändern')}
            </button>
            <button
              type="button"
              onClick={onExit}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-200"
            >
              {tr(locale, 'Back to Arcade', '아케이드로', 'Zurück zur Arcade')}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ---------------- ACTIVE PLAY / PAUSED ----------------
  // Exact travel distance so tile bottom reaches the dashed baseline (bottom-4 = 16px) at yPct === 100
  const travelRangePx = Math.max(180, fieldHeight - 74);

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      {/* Unobtrusive Top HUD */}
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              clearAllHandles();
              onExit();
            }}
            className="inline-flex min-h-[34px] items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-200"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {tr(locale, 'Exit', '나가기', 'Beenden')}
          </button>
          <span className="font-display text-base font-bold text-slate-900 dark:text-slate-50">
            {tr(locale, 'Kana Rain', '가나 레인', 'Kana-Regen')}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-mono text-xs tabular-nums">
          <span className="font-semibold text-slate-900 dark:text-slate-100">
            {score} {tr(locale, 'pts', '점', 'Pkt.')}
          </span>
          <span className="hidden text-slate-300 sm:inline dark:text-slate-700" aria-hidden="true">·</span>
          <span className="font-semibold text-[#254E8A] dark:text-[#6EA3F2]">
            {tr(locale, 'Combo', '콤보', 'Kombo')} ×{combo}
          </span>
          <span className="hidden text-slate-300 sm:inline dark:text-slate-700" aria-hidden="true">·</span>
          <span className="text-slate-600 dark:text-slate-300">
            {tr(locale, 'Wave', '웨이브', 'Welle')} {wave}
          </span>
          <span className="hidden text-slate-300 sm:inline dark:text-slate-700" aria-hidden="true">·</span>

          {config.difficulty === 'relaxed' ? (
            <span className="font-semibold text-[#1F7A54] dark:text-[#4FD19B]">Zen</span>
          ) : (
            <span
              className="inline-flex items-center gap-1 text-[#D14334] dark:text-[#F27B6D]"
              aria-label={`${lives} / ${MAX_LIVES} lives`}
            >
              {Array.from({ length: MAX_LIVES }).map((_, idx) => (
                <Heart
                  key={idx}
                  className={`h-3.5 w-3.5 ${idx < lives ? 'fill-current' : 'opacity-25'}`}
                />
              ))}
              <span className="ml-0.5 text-[11px]">{lives}/{MAX_LIVES}</span>
            </span>
          )}

          <button
            type="button"
            onClick={() => setSfxOn((v) => !v)}
            aria-label={tr(locale, 'Toggle sound FX', '효과음 전환', 'Soundeffekte umschalten')}
            className="inline-flex min-h-[34px] min-w-[34px] items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
          >
            {sfxOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={() => (phase === 'PAUSED' ? resumeGame() : pauseGame())}
            aria-label={phase === 'PAUSED' ? tr(locale, 'Resume', '재개', 'Fortsetzen') : tr(locale, 'Pause', '일시정지', 'Pause')}
            className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700/80 dark:bg-[#131924] dark:text-slate-200"
          >
            {phase === 'PAUSED' ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
            <span>{phase === 'PAUSED' ? tr(locale, 'Resume', '재개', 'Weiter') : tr(locale, 'Pause', '정지', 'Pause')}</span>
          </button>

          <button
            type="button"
            onClick={finishGame}
            className="inline-flex min-h-[34px] items-center rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-300"
          >
            {tr(locale, 'Finish', '종료', 'Fertig')}
          </button>
        </div>
      </div>

      {/* Manuscript Falling Sky Playfield */}
      <div
        ref={playfieldRef}
        className="app-card relative h-[360px] overflow-hidden bg-slate-50/70 sm:h-[420px] dark:bg-[#0F1520]"
        aria-label={tr(locale, 'Kana Rain playfield', '가나 레인 게임 보드', 'Kana-Regen-Spielfeld')}
      >
        {/* Subtle Manuscript Column Guides */}
        <div className="pointer-events-none absolute inset-0 grid grid-cols-5">
          {Array.from({ length: LANES }).map((_, idx) => (
            <div
              key={idx}
              className="border-r border-slate-200/55 last:border-r-0 dark:border-slate-800/60"
            />
          ))}
        </div>

        {/* Baseline Danger Rule */}
        <div
          className={`pointer-events-none absolute inset-x-0 bottom-4 border-t-2 border-dashed transition-colors duration-200 ${
            baselineFlash
              ? 'border-[#D14334] dark:border-[#F27B6D]'
              : 'border-slate-300/80 dark:border-slate-700/80'
          }`}
        />

        {/* Falling Kana Slips */}
        {tiles.map((tile) => {
          const matchState = buffer ? matchKanaRainInput(tile.unit, buffer) : 'none';
          const isLowest = lowestTile?.uid === tile.uid;
          const leftPct = tile.lane * 20 + 10;
          const translateY = (tile.yPct / 100) * travelRangePx;

          return (
            <button
              key={tile.uid}
              type="button"
              tabIndex={-1}
              onClick={() => playAudio(tile.unit.char)}
              style={{
                left: `${leftPct}%`,
                top: 0,
                transform: `translate3d(-50%, ${translateY}px, 0)`,
              }}
              className={`absolute flex min-h-[54px] min-w-[54px] items-center justify-center rounded-xl border px-3 py-2 shadow-xs transition-colors ${
                matchState === 'prefix' || matchState === 'exact'
                  ? 'border-[#254E8A] bg-[#EFF5FF] text-[#254E8A] ring-2 ring-[#254E8A]/25 dark:border-[#6EA3F2] dark:bg-[#1B2A44] dark:text-[#93BDF7]'
                  : isLowest && tile.yPct > 68
                    ? 'border-[#D14334]/70 bg-[#FEF2F2] text-slate-900 dark:border-[#F27B6D]/70 dark:bg-[#2A1412] dark:text-slate-50'
                    : 'border-slate-200 bg-white text-slate-900 dark:border-slate-700/90 dark:bg-[#161F2E] dark:text-slate-50'
              }`}
            >
              <span
                lang="ja"
                className={`${fontClassFor(tile.fontStyle)} text-2xl font-medium leading-none sm:text-3xl`}
              >
                {tile.unit.char}
              </span>
            </button>
          );
        })}

        {/* Pop Score Bursts (position wrapper separated from scale animation so translate3d is preserved) */}
        {bursts.map((b) => {
          const burstY = Math.max(12, (b.yPct / 100) * travelRangePx - 10);
          return (
            <div
              key={b.uid}
              style={{
                left: `${b.lane * 20 + 10}%`,
                top: 0,
                transform: `translate3d(-50%, ${burstY}px, 0)`,
              }}
              className="pointer-events-none absolute font-mono text-xs font-bold text-[#1F7A54] dark:text-[#4FD19B]"
            >
              <span className="jp-stamp-pop inline-block">+{b.points}</span>
            </div>
          );
        })}

        {/* Pause Overlay */}
        {phase === 'PAUSED' && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-4 bg-slate-950/35 backdrop-blur-xs">
            <div className="app-card space-y-3 p-6 text-center shadow-lg">
              <p className="font-display text-lg font-bold text-slate-900 dark:text-slate-50">
                {tr(locale, 'Paused', '일시 정지', 'Pausiert')}
              </p>
              <div className="flex items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={resumeGame}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#254E8A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D3F73] dark:bg-[#6EA3F2] dark:text-[#0B0F17]"
                >
                  <Play className="h-3.5 w-3.5" />
                  {tr(locale, 'Resume', '계속하기', 'Fortsetzen')}
                </button>
                <button
                  type="button"
                  onClick={finishGame}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-200"
                >
                  {tr(locale, 'End Run', '라운드 종료', 'Beenden')}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Input Dock: Romaji Keyboard + Synchronized 4-Key Touch Bar */}
      <div className="app-card space-y-3 p-4">
        <div className="flex items-center gap-2">
          <input
            ref={inputRef}
            type="text"
            value={buffer}
            disabled={phase !== 'PLAYING'}
            onChange={(e) => handleBufferChange(e.target.value)}
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            aria-label={tr(locale, 'Type romaji for falling kana', '떨어지는 가나의 로마자 입력', 'Rōmaji für fallendes Kana eingeben')}
            placeholder={tr(
              locale,
              'Type romaji (e.g. ka, shi, tsu)…',
              '로마자를 입력하세요 (예: ka, shi, tsu)…',
              'Rōmaji tippen (z. B. ka, shi, tsu)…'
            )}
            className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-sm text-slate-900 placeholder:font-sans placeholder:text-slate-400 focus:border-[#254E8A] focus:bg-white focus:outline-none dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-50 dark:placeholder:text-slate-500 dark:focus:border-[#6EA3F2] dark:focus:bg-[#131924]"
          />
          {buffer && (
            <button
              type="button"
              onClick={() => setBuffer('')}
              aria-label={tr(locale, 'Clear input', '입력 지우기', 'Eingabe leeren')}
              className="rounded-xl border border-slate-200 bg-white p-2.5 text-slate-500 hover:bg-slate-50 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-300"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Synchronized Quick-Tap Rail (Great for Mobile & Touch) */}
        {touchChoices.length > 0 && (
          <div className="grid grid-cols-4 gap-2">
            {touchChoices.map((choice) => (
              <button
                key={choice.id}
                type="button"
                disabled={phase !== 'PLAYING'}
                onClick={() => handleTouchChoice(choice)}
                className="min-h-[44px] rounded-xl border border-slate-200 bg-white px-2 py-2 font-mono text-sm font-semibold text-slate-900 transition-colors hover:border-[#254E8A] hover:bg-[#EFF5FF] hover:text-[#254E8A] disabled:opacity-45 dark:border-slate-700/80 dark:bg-[#131924] dark:text-slate-100 dark:hover:border-[#6EA3F2] dark:hover:bg-[#6EA3F2]/15 dark:hover:text-[#93BDF7]"
              >
                {choice.romaji}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
