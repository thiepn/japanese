import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  Check,
  Copy,
  Delete,
  Eye,
  Lightbulb,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  BASIC_HIRAGANA,
  BASIC_KATAKANA,
  EXTENDED_KATAKANA,
  MODIFIED_HIRAGANA,
  MODIFIED_KATAKANA,
  YOON_HIRAGANA,
  YOON_KATAKANA,
} from '../../data/kanaInventory';
import {
  buildWordleShareText,
  convertRomajiToKana,
  evaluateWordleGuess,
  getDailyChallengeSeed,
  getGameHighStats,
  getTodayDateKey,
  getWordleWordPool,
  mergeWordleKeyboardStates,
  pickWordleTarget,
  type WordleLength,
  type WordleScript,
  type WordleTileStatus,
  type WordleWord,
} from '../../engine/arcadeGames';
import { segmentMorae } from '../../engine/mora';
import { playGameSfx } from '../../services/gameSfx';
import { useApp } from '../../context/AppContext';
import { formatMeaning, pickLocalized, tr } from '../../i18n';
import { CompanionWordBridge } from '../CompanionBridge';
import { HanamaruStamp } from '../JapaneseAccents';

type GamePhase = 'TITLE_MENU' | 'PLAYING' | 'GAME_OVER';
type KeypadTab = 'basic' | 'dakuten' | 'yoon';

interface EvaluatedRow {
  morae: string[];
  statuses: WordleTileStatus[];
}

interface KanaWordleGameProps {
  onExit: () => void;
}

export const KanaWordleGame: React.FC<KanaWordleGameProps> = ({ onExit }) => {
  const { state, recordGameResult, playAudio } = useApp();
  const locale = state.settings.locale;
  const todayKey = useMemo(() => getTodayDateKey(), []);
  const stats = useMemo(
    () => getGameHighStats(state.games, 'kana_wordle', todayKey),
    [state.games, todayKey]
  );

  // Setup state
  const [phase, setPhase] = useState<GamePhase>('TITLE_MENU');
  const [script, setScript] = useState<WordleScript>('hiragana');
  const [moraLength, setMoraLength] = useState<WordleLength>(3);
  const [difficulty, setDifficulty] = useState<'relaxed' | 'standard' | 'challenge'>('standard');
  const [daily, setDaily] = useState(false);
  const [sfxOn, setSfxOn] = useState(true);

  // Active game state
  const [target, setTarget] = useState<WordleWord | null>(null);
  const [rows, setRows] = useState<EvaluatedRow[]>([]);
  const [composedMorae, setComposedMorae] = useState<string[]>([]);
  const [romajiPending, setRomajiPending] = useState('');
  const [keyStates, setKeyStates] = useState<Record<string, WordleTileStatus>>({});
  const [keypadTab, setKeypadTab] = useState<KeypadTab>('basic');
  const [clueRevealed, setClueRevealed] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [won, setWon] = useState(false);
  const [copied, setCopied] = useState(false);

  const startedAtRef = useRef(0);
  const finishedRef = useRef(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const maxAttempts: number | null =
    difficulty === 'relaxed' ? null : difficulty === 'challenge' ? 5 : 6;

  const poolCounts = useMemo(
    () => ({
      h3: getWordleWordPool('hiragana', 3).length,
      h4: getWordleWordPool('hiragana', 4).length,
      k3: getWordleWordPool('katakana', 3).length,
      k4: getWordleWordPool('katakana', 4).length,
    }),
    []
  );

  const keypadChars = useMemo(() => {
    if (keypadTab === 'basic') {
      const base = (script === 'hiragana' ? BASIC_HIRAGANA : BASIC_KATAKANA).map((k) => k.char);
      return [...base, script === 'hiragana' ? 'っ' : 'ッ', 'ー'];
    }
    if (keypadTab === 'dakuten') {
      return (script === 'hiragana' ? MODIFIED_HIRAGANA : MODIFIED_KATAKANA).map((k) => k.char);
    }
    if (script === 'katakana') {
      return Array.from(
        new Set([...YOON_KATAKANA.map((k) => k.char), ...EXTENDED_KATAKANA.map((k) => k.char)])
      );
    }
    return YOON_HIRAGANA.map((k) => k.char);
  }, [keypadTab, script]);

  const startRun = useCallback(
    (overrideDaily?: boolean) => {
      const useDaily = overrideDaily ?? daily;
      if (overrideDaily !== undefined) {
        setDaily(overrideDaily);
      }
      finishedRef.current = false;
      const seed = useDaily
        ? getDailyChallengeSeed('kana_wordle', `${todayKey}:${script}:${moraLength}`)
        : (Date.now() % 1000000) + Math.floor(Math.random() * 999);
      const chosen = pickWordleTarget(script, moraLength, seed);

      startedAtRef.current = Date.now();
      setTarget(chosen);
      setRows([]);
      setComposedMorae([]);
      setRomajiPending('');
      setKeyStates({});
      setClueRevealed(difficulty === 'relaxed');
      setNotice(null);
      setWon(false);
      setCopied(false);
      setPhase('PLAYING');
      window.setTimeout(() => inputRef.current?.focus(), 60);
    },
    [daily, difficulty, moraLength, script, todayKey]
  );

  const appendMora = useCallback(
    (mora: string) => {
      if (phase !== 'PLAYING') return;
      setNotice(null);
      setRomajiPending('');
      setComposedMorae((prev) => {
        if (prev.length >= moraLength) return prev;
        if (sfxOn) playGameSfx('tap', state.settings.audioVolume);
        return [...prev, mora];
      });
    },
    [phase, moraLength, sfxOn, state.settings.audioVolume]
  );

  const handleBackspace = useCallback(() => {
    if (phase !== 'PLAYING') return;
    setNotice(null);
    if (romajiPending.length > 0) {
      setRomajiPending((p) => p.slice(0, -1));
      return;
    }
    setComposedMorae((prev) => prev.slice(0, -1));
  }, [phase, romajiPending.length]);

  const handleTextInput = useCallback(
    (rawVal: string) => {
      if (phase !== 'PLAYING') return;
      setNotice(null);
      if (composedMorae.length >= moraLength && rawVal.length >= romajiPending.length) {
        return;
      }
      const converted = convertRomajiToKana(rawVal, script, false);
      let nextLength = composedMorae.length;
      if (converted.kana) {
        const newMorae = segmentMorae(converted.kana);
        const combined = [...composedMorae, ...newMorae].slice(0, moraLength);
        nextLength = combined.length;
        setComposedMorae(combined);
      }
      setRomajiPending(nextLength >= moraLength ? '' : converted.pending);
    },
    [phase, script, moraLength, composedMorae, romajiPending.length]
  );

  const finishWordle = useCallback(
    (didWin: boolean, finalRows: EvaluatedRow[]) => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      setWon(didWin);
      setPhase('GAME_OVER');
      if (sfxOn) {
        playGameSfx(didWin ? 'victory' : 'miss', state.settings.audioVolume);
      }

      const attempts = finalRows.length;
      // Do not pollute stats if player clicked Reveal before making any guess
      if (!didWin && attempts === 0) return;

      const basePts = didWin
        ? Math.max(40, (moraLength === 4 ? 140 : 120) - (attempts - 1) * 15 - (clueRevealed && difficulty !== 'relaxed' ? 15 : 0))
        : 0;

      void recordGameResult({
        gameId: 'kana_wordle',
        score: basePts,
        correct: didWin ? 1 : 0,
        total: Math.max(1, attempts),
        durationMs: Math.max(1000, Date.now() - startedAtRef.current),
        timed: false,
        difficulty,
        maxCombo: didWin ? Math.max(1, (maxAttempts ?? 8) - attempts + 1) : 0,
        isDailyChallenge: daily,
        dailyDateKey: daily ? todayKey : undefined,
      });
    },
    [
      clueRevealed,
      daily,
      difficulty,
      maxAttempts,
      moraLength,
      recordGameResult,
      sfxOn,
      state.settings.audioVolume,
      todayKey,
    ]
  );

  const submitGuess = useCallback(() => {
    if (phase !== 'PLAYING' || !target) return;

    // Flush trailing 'n' into ん/ン if user submits immediately
    let activeMorae = [...composedMorae];
    if (romajiPending) {
      const flushed = convertRomajiToKana(romajiPending, script, true);
      if (flushed.kana) {
        activeMorae = [...activeMorae, ...segmentMorae(flushed.kana)].slice(0, moraLength);
      }
    }

    if (activeMorae.length < moraLength) {
      setNotice(
        tr(
          locale,
          `Enter ${moraLength} morae before submitting.`,
          `${moraLength}모라를 모두 채운 뒤 제출해 주세요.`,
          `Gib zuerst alle ${moraLength} Moren ein.`
        )
      );
      if (sfxOn) playGameSfx('miss', state.settings.audioVolume);
      return;
    }

    const statuses = evaluateWordleGuess(activeMorae, target.morae);
    const nextRows = [...rows, { morae: activeMorae, statuses }];
    setRows(nextRows);
    setKeyStates((prev) => mergeWordleKeyboardStates(prev, activeMorae, statuses));
    setComposedMorae([]);
    setRomajiPending('');
    setNotice(null);

    const solved = statuses.every((s) => s === 'exact');
    if (solved) {
      finishWordle(true, nextRows);
      return;
    }

    if (sfxOn) {
      const anyHit = statuses.some((s) => s === 'exact' || s === 'present');
      playGameSfx(anyHit ? 'hit' : 'miss', state.settings.audioVolume);
    }

    if (maxAttempts !== null && nextRows.length >= maxAttempts) {
      finishWordle(false, nextRows);
    }
  }, [
    phase,
    target,
    composedMorae,
    romajiPending,
    script,
    moraLength,
    locale,
    sfxOn,
    state.settings.audioVolume,
    rows,
    finishWordle,
    maxAttempts,
  ]);

  // Keyboard shortcuts during play
  useEffect(() => {
    if (phase !== 'PLAYING') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (document.activeElement === inputRef.current) {
        if (e.key === 'Enter') {
          e.preventDefault();
          submitGuess();
        } else if (e.key === 'Backspace' && romajiPending === '') {
          e.preventDefault();
          handleBackspace();
        }
        return;
      }

      if (e.key === 'Enter') {
        e.preventDefault();
        submitGuess();
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        handleBackspace();
      } else if (/^[a-zA-Z-]$/.test(e.key)) {
        e.preventDefault();
        handleTextInput(romajiPending + e.key);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, submitGuess, handleBackspace, handleTextInput, romajiPending]);

  const handleCopyShare = async () => {
    const label = daily
      ? `THIEPN Kana Wordle (${todayKey})`
      : `THIEPN Kana Wordle (${moraLength}-mora)`;
    const text = buildWordleShareText(
      rows.map((r) => r.statuses),
      label,
      won,
      maxAttempts
    );
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard blocked in sandbox
    }
  };

  // ---------------- TITLE MENU ----------------
  if (phase === 'TITLE_MENU') {
    return (
      <div className="mx-auto max-w-3xl space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onExit}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-200"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {tr(locale, 'Arcade', '아케이드', 'Arcade')}
            </button>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-50">
              {tr(locale, 'Kana Wordle', '가나 워들 (Kana Wordle)', 'Kana-Wordle')}
              <span lang="ja" className="ml-2 font-jp-serif text-xs font-normal text-slate-400">
                言葉推理
              </span>
            </h2>
          </div>

          <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {stats.bestScore > 0
              ? `${tr(locale, 'Best', '최고', 'Bestwert')}: ${stats.bestScore} · ${stats.playsCount} ${tr(locale, 'played', '회 플레이', 'gespielt')}`
              : tr(locale, 'No puzzles solved yet', '첫 도전', 'Noch kein Rätsel gelöst')}
          </div>
        </div>

        <div className="app-card space-y-6 p-6">
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {tr(
              locale,
              'Deduce a hidden Japanese kana word by mora. Type romaji (auto-converted to kana) or tap the on-screen kana board. Exact spot = ✓ green, wrong spot = ↔ amber, absent = × gray.',
              '숨겨진 일본어 단어를 모라 단위로 추리하세요. 로마자 자동 변환 입력 또는 화면 가나 키보드를 사용할 수 있습니다. 정확한 위치 = ✓ 초록, 다른 위치 = ↔ 주황, 없음 = × 회색.',
              'Errate ein verstecktes japanisches Wort More für More. Tippe Rōmaji (automatisch umgewandelt) oder nutze das Kana-Feld. Exakt = ✓ Grün, andere Stelle = ↔ Gelb, nicht enthalten = × Grau.'
            )}
          </p>

          {/* Free Play vs Daily */}
          <div className="grid gap-2.5 sm:grid-cols-2">
            <button
              type="button"
              aria-pressed={!daily}
              onClick={() => setDaily(false)}
              className={`rounded-xl border p-3.5 text-left transition-colors ${
                !daily
                  ? 'border-[#254E8A] bg-[#EFF5FF] text-[#254E8A] dark:border-[#6EA3F2] dark:bg-[#6EA3F2]/15 dark:text-[#93BDF7]'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-[#131924] dark:text-slate-300'
              }`}
            >
              <p className="text-xs font-bold">{tr(locale, 'Free Play', '자유 플레이', 'Freies Spiel')}</p>
              <p className="mt-0.5 text-[11px] opacity-80">
                {tr(locale, 'Unlimited randomized Japanese words.', '원하는 만큼 무작위 단어를 추리하세요.', 'Unbegrenzt zufällige japanische Wörter.')}
              </p>
            </button>
            <button
              type="button"
              aria-pressed={daily}
              onClick={() => setDaily(true)}
              className={`rounded-xl border p-3.5 text-left transition-colors ${
                daily
                  ? 'border-[#254E8A] bg-[#EFF5FF] text-[#254E8A] dark:border-[#6EA3F2] dark:bg-[#6EA3F2]/15 dark:text-[#93BDF7]'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-[#131924] dark:text-slate-300'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <p className="inline-flex items-center gap-1.5 text-xs font-bold">
                  <Calendar className="h-3.5 w-3.5" />
                  {tr(locale, 'Daily Puzzle', '오늘의 퍼즐', 'Tagesrätsel')}
                </p>
                {stats.dailyClearedToday && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#1F7A54] dark:text-[#4FD19B]">
                    <Check className="h-3 w-3" />
                    {tr(locale, 'Solved', '해결됨', 'Gelöst')}
                  </span>
                )}
              </div>
              <p className="mt-0.5 text-[11px] opacity-80">
                {tr(locale, `Deterministic daily word for ${todayKey}.`, `${todayKey} 오늘의 단어 챌린지.`, `Tägliches Rätselwort für ${todayKey}.`)}
              </p>
            </button>
          </div>

          <div className="grid gap-5 border-t border-slate-100 pt-5 sm:grid-cols-2 dark:border-slate-800">
            <div className="space-y-4">
              <div className="space-y-2">
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  {tr(locale, 'Script', '문자', 'Schrift')}
                </p>
                <div className="flex gap-2">
                  {(
                    [
                      { id: 'hiragana', label: tr(locale, 'Hiragana', '히라가나', 'Hiragana') },
                      { id: 'katakana', label: tr(locale, 'Katakana', '가타카나', 'Katakana') },
                    ] as const
                  ).map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      aria-pressed={script === s.id}
                      onClick={() => setScript(s.id)}
                      className={`rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                        script === s.id
                          ? 'border-[#254E8A] bg-[#254E8A] text-white dark:border-[#6EA3F2] dark:bg-[#6EA3F2] dark:text-[#0B0F17]'
                          : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-200'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  {tr(locale, 'Word Length', '단어 길이 (모라)', 'Wortlänge (Moren)')}
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    aria-pressed={moraLength === 3}
                    onClick={() => setMoraLength(3)}
                    className={`rounded-xl border px-3.5 py-1.5 text-xs font-semibold tabular-nums transition-colors ${
                      moraLength === 3
                        ? 'border-[#254E8A] bg-[#254E8A] text-white dark:border-[#6EA3F2] dark:bg-[#6EA3F2] dark:text-[#0B0F17]'
                        : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-200'
                    }`}
                  >
                    3 {tr(locale, 'Morae', '모라', 'Moren')} ({script === 'hiragana' ? poolCounts.h3 : poolCounts.k3})
                  </button>
                  <button
                    type="button"
                    aria-pressed={moraLength === 4}
                    onClick={() => setMoraLength(4)}
                    className={`rounded-xl border px-3.5 py-1.5 text-xs font-semibold tabular-nums transition-colors ${
                      moraLength === 4
                        ? 'border-[#254E8A] bg-[#254E8A] text-white dark:border-[#6EA3F2] dark:bg-[#6EA3F2] dark:text-[#0B0F17]'
                        : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-200'
                    }`}
                  >
                    4 {tr(locale, 'Morae', '모라', 'Moren')} ({script === 'hiragana' ? poolCounts.h4 : poolCounts.k4})
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                {tr(locale, 'Difficulty', '난이도', 'Schwierigkeit')}
              </p>
              <div className="grid gap-2">
                {(
                  [
                    {
                      id: 'relaxed',
                      label: tr(locale, 'Relaxed Zen', '여유로운 젠 모드', 'Entspannter Zen-Modus'),
                      desc: tr(locale, 'Unlimited guesses + meaning clue shown from start.', '무제한 시도 + 시작부터 뜻 힌트 제공.', 'Unbegrenzte Versuche + Bedeutungs-Hinweis ab Start.'),
                    },
                    {
                      id: 'standard',
                      label: tr(locale, 'Standard (6 tries)', '스탠다드 (6번 시도)', 'Standard (6 Versuche)'),
                      desc: tr(locale, 'Classic 6-row deduction with optional meaning clue.', '기본 6회 시도 + 필요 시 뜻 힌트 열기 가능.', 'Klassisch 6 Versuche + optionaler Hinweis.'),
                    },
                    {
                      id: 'challenge',
                      label: tr(locale, 'Challenge (5 tries · No Clue)', '챌린지 (5번 · 힌트 없음)', 'Herausforderung (5 Versuche · Ohne Hinweis)'),
                      desc: tr(locale, '5 attempts with pure mora deduction only.', '뜻 힌트 없이 순수 모라 추리 5회 도전.', '5 Versuche reine Moren-Deduktion.'),
                    },
                  ] as const
                ).map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    aria-pressed={difficulty === d.id}
                    onClick={() => setDifficulty(d.id)}
                    className={`rounded-xl border px-3.5 py-2 text-left transition-colors ${
                      difficulty === d.id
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
              {tr(locale, 'Start Kana Wordle', '가나 워들 시작', 'Kana-Wordle starten')}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ---------------- PLAYING & GAME OVER ----------------
  const totalDisplayRows =
    maxAttempts !== null ? maxAttempts : Math.max(6, rows.length + (phase === 'PLAYING' ? 1 : 0));

  const tileStyle = (st: WordleTileStatus) => {
    if (st === 'exact') {
      return 'border-[#1F7A54] bg-[#1F7A54] text-white dark:border-[#4FD19B] dark:bg-[#1F7A54] dark:text-white';
    }
    if (st === 'present') {
      return 'border-[#B45309] bg-[#D97706] text-white dark:border-[#F59E0B] dark:bg-[#B45309] dark:text-white';
    }
    return 'border-slate-300 bg-slate-200/80 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400';
  };

  const keyStyle = (mora: string) => {
    const st = keyStates[mora];
    if (st === 'exact') {
      return 'border-[#1F7A54] bg-[#1F7A54] text-white';
    }
    if (st === 'present') {
      return 'border-[#B45309] bg-[#D97706] text-white';
    }
    if (st === 'absent') {
      return 'border-slate-200 bg-slate-200/70 text-slate-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-600';
    }
    return 'border-slate-200 bg-white text-slate-900 hover:border-[#254E8A] hover:bg-[#EFF5FF] dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-100 dark:hover:border-[#6EA3F2]';
  };

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      {/* Top HUD */}
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onExit}
            className="inline-flex min-h-[34px] items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-200"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {tr(locale, 'Arcade', '아케이드', 'Arcade')}
          </button>
          <span className="font-display text-base font-bold text-slate-900 dark:text-slate-50">
            {tr(locale, 'Kana Wordle', '가나 워들', 'Kana-Wordle')}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs tabular-nums">
          <span className="font-mono text-slate-600 dark:text-slate-300">
            {maxAttempts !== null
              ? `${tr(locale, 'Try', '시도', 'Versuch')} ${Math.min(rows.length + (phase === 'PLAYING' ? 1 : 0), maxAttempts)} / ${maxAttempts}`
              : `${tr(locale, 'Tries', '시도', 'Versuche')}: ${rows.length} · Zen`}
          </span>

          {phase === 'PLAYING' && difficulty !== 'challenge' && !clueRevealed && target && (
            <button
              type="button"
              onClick={() => setClueRevealed(true)}
              className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-[#254E8A] hover:bg-[#EFF5FF] dark:border-slate-700/80 dark:bg-[#131924] dark:text-[#6EA3F2]"
            >
              <Lightbulb className="h-3.5 w-3.5" />
              {tr(locale, 'Meaning Clue', '뜻 힌트', 'Bedeutung')}
            </button>
          )}

          <button
            type="button"
            onClick={() => setSfxOn((v) => !v)}
            aria-label={tr(locale, 'Toggle sound FX', '효과음 전환', 'Soundeffekte umschalten')}
            className="inline-flex min-h-[34px] min-w-[34px] items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
          >
            {sfxOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
          </button>

          {phase === 'PLAYING' && (
            <button
              type="button"
              onClick={() => finishWordle(false, rows)}
              className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-300"
            >
              <Eye className="h-3 w-3" />
              {tr(locale, 'Reveal', '정답 보기', 'Aufdecken')}
            </button>
          )}
        </div>
      </div>

      {/* Meaning Clue Bar */}
      {clueRevealed && target && phase === 'PLAYING' && (
        <div className="rounded-xl border border-[#254E8A]/25 bg-[#EFF5FF]/80 px-4 py-2.5 text-center text-xs text-[#254E8A] dark:border-[#6EA3F2]/30 dark:bg-[#6EA3F2]/12 dark:text-[#93BDF7]">
          <span className="font-semibold">{tr(locale, 'Meaning Clue', '뜻 힌트', 'Bedeutungs-Hinweis')}:</span>{' '}
          {formatMeaning(target.meaning, state.settings.translationDisplay, locale) ??
            pickLocalized(locale, target.meaning)}
        </div>
      )}

      {/* Wordle Mora Grid */}
      <div className="app-card space-y-5 p-5 sm:p-6">
        <div className="flex flex-col items-center gap-2">
          {Array.from({ length: totalDisplayRows }).map((_, rIdx) => {
            const evaluated = rows[rIdx];
            const isCurrent = phase === 'PLAYING' && rIdx === rows.length;

            return (
              <div
                key={rIdx}
                className="flex items-center justify-center gap-2"
                role="row"
              >
                {Array.from({ length: moraLength }).map((_, cIdx) => {
                  if (evaluated) {
                    const st = evaluated.statuses[cIdx];
                    const marker = st === 'exact' ? '✓' : st === 'present' ? '↔' : '×';
                    return (
                      <div
                        key={cIdx}
                        role="gridcell"
                        aria-label={`${evaluated.morae[cIdx]} (${st})`}
                        className={`relative flex h-14 w-14 items-center justify-center rounded-xl border-2 font-jp-sans text-xl font-bold sm:h-16 sm:w-16 sm:text-2xl ${tileStyle(st)}`}
                      >
                        <span lang="ja">{evaluated.morae[cIdx]}</span>
                        <span
                          aria-hidden="true"
                          className="absolute right-1 top-0.5 font-mono text-[10px] leading-none opacity-85"
                        >
                          {marker}
                        </span>
                      </div>
                    );
                  }

                  const activeChar = isCurrent
                    ? composedMorae[cIdx] ?? (cIdx === composedMorae.length ? romajiPending : '')
                    : '';
                  const isPendingCell = isCurrent && cIdx === composedMorae.length && Boolean(romajiPending);

                  return (
                    <div
                      key={cIdx}
                      role="gridcell"
                      className={`flex h-14 w-14 items-center justify-center rounded-xl border-2 text-xl font-bold transition-colors sm:h-16 sm:w-16 sm:text-2xl ${
                        isCurrent && cIdx === composedMorae.length
                          ? 'border-[#254E8A] bg-[#EFF5FF]/60 text-[#254E8A] dark:border-[#6EA3F2] dark:bg-[#6EA3F2]/15 dark:text-[#93BDF7]'
                          : activeChar
                            ? 'border-slate-400 bg-white text-slate-900 dark:border-slate-600 dark:bg-[#1A2232] dark:text-slate-50'
                            : 'border-slate-200 bg-slate-50/70 text-slate-400 dark:border-slate-800 dark:bg-[#0F1520]'
                      }`}
                    >
                      <span
                        lang={isPendingCell ? undefined : 'ja'}
                        className={isPendingCell ? 'font-mono text-base font-medium' : 'font-jp-sans'}
                      >
                        {activeChar}
                      </span>
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-1">
            <span className="inline-flex h-4 w-4 items-center justify-center rounded bg-[#1F7A54] text-[10px] font-bold text-white">✓</span>
            {tr(locale, 'Exact spot', '정확한 위치', 'Exakte Stelle')}
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="inline-flex h-4 w-4 items-center justify-center rounded bg-[#D97706] text-[10px] font-bold text-white">↔</span>
            {tr(locale, 'Wrong spot', '다른 위치', 'Andere Stelle')}
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="inline-flex h-4 w-4 items-center justify-center rounded bg-slate-300 text-[10px] font-bold text-slate-700 dark:bg-slate-700 dark:text-slate-200">×</span>
            {tr(locale, 'Not in word', '단어에 없음', 'Nicht enthalten')}
          </span>
        </div>

        {notice && (
          <p role="status" className="text-center text-xs font-semibold text-[#D14334] dark:text-[#F27B6D]">
            {notice}
          </p>
        )}

        {/* Active Input Controls */}
        {phase === 'PLAYING' && (
          <div className="space-y-4 border-t border-slate-100 pt-4 dark:border-slate-800">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <input
                ref={inputRef}
                type="text"
                value={romajiPending}
                onChange={(e) => handleTextInput(e.target.value)}
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                aria-label={tr(locale, 'Type romaji or kana mora', '로마자 또는 가나 입력', 'Rōmaji oder Kana eingeben')}
                placeholder={tr(
                  locale,
                  'Type romaji (e.g. sakura)…',
                  '로마자 입력 (예: sakura)…',
                  'Rōmaji tippen (z. B. sakura)…'
                )}
                className="w-full max-w-[220px] rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#254E8A] focus:bg-white focus:outline-none dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-50 dark:placeholder:text-slate-500 dark:focus:border-[#6EA3F2] dark:focus:bg-[#131924]"
              />
              <button
                type="button"
                onClick={handleBackspace}
                aria-label={tr(locale, 'Backspace', '지우기', 'Löschen')}
                className="inline-flex min-h-[44px] items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-200"
              >
                <Delete className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={submitGuess}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#254E8A] px-5 py-2 text-xs font-semibold text-white hover:bg-[#1D3F73] dark:bg-[#6EA3F2] dark:text-[#0B0F17]"
              >
                <Check className="h-4 w-4" />
                {tr(locale, 'Guess', '제출', 'Prüfen')}
              </button>
            </div>

            {/* On-Screen Kana Board Keyboard */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-center gap-1.5">
                {(
                  [
                    {
                      id: 'basic',
                      label:
                        script === 'hiragana'
                          ? tr(locale, 'Basic + っー', '기본 + っー', 'Basis + っー')
                          : tr(locale, 'Basic + ッー', '기본 + ッー', 'Basis + ッー'),
                    },
                    { id: 'dakuten', label: tr(locale, 'Dakuten', '탁음·반탁음', 'Dakuten') },
                    {
                      id: 'yoon',
                      label:
                        script === 'katakana'
                          ? tr(locale, 'Yōon & Ext.', '요음·확장', 'Yōon & Erw.')
                          : tr(locale, 'Yōon', '요음', 'Yōon'),
                    },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={keypadTab === tab.id}
                    onClick={() => setKeypadTab(tab.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                      keypadTab === tab.id
                        ? 'bg-[#254E8A] text-white dark:bg-[#6EA3F2] dark:text-[#0B0F17]'
                        : 'bg-slate-100 text-slate-600 hover:text-slate-900 dark:bg-[#1A2232] dark:text-slate-300'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap justify-center gap-1.5">
                {keypadChars.map((ch) => (
                  <button
                    key={ch}
                    type="button"
                    lang="ja"
                    onClick={() => appendMora(ch)}
                    className={`flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border px-2 font-jp-sans text-sm font-semibold transition-colors ${keyStyle(ch)}`}
                  >
                    {ch}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* GAME OVER REVEAL CARD */}
        {phase === 'GAME_OVER' && target && (
          <div className="space-y-5 border-t border-slate-100 pt-5 dark:border-slate-800">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                <p
                  className={`text-xs font-semibold uppercase tracking-wider ${
                    won
                      ? 'text-[#1F7A54] dark:text-[#4FD19B]'
                      : 'text-[#D14334] dark:text-[#F27B6D]'
                  }`}
                >
                  {won
                    ? tr(locale, `Solved in ${rows.length} ${rows.length === 1 ? 'try' : 'tries'}!`, `${rows.length}번 만에 정답!`, `In ${rows.length} Versuchen gelöst!`)
                    : tr(locale, 'Secret Word Revealed', '정답 공개', 'Lösungswort aufgedeckt')}
                </p>

                <div className="mt-2 flex flex-wrap items-baseline gap-3">
                  <span lang="ja" className="font-jp-sans text-3xl font-bold text-slate-900 dark:text-slate-50">
                    {target.kana}
                  </span>
                  <span className="font-mono text-sm text-[#254E8A] dark:text-[#6EA3F2]">
                    {target.romaji}
                  </span>
                  <button
                    type="button"
                    onClick={() => playAudio(target.kana)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-[#254E8A] hover:text-[#254E8A] dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-200"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    {tr(locale, 'Listen', '듣기', 'Anhören')}
                  </button>
                </div>

                <p className="mt-1.5 text-sm text-slate-700 dark:text-slate-200">
                  {formatMeaning(target.meaning, state.settings.translationDisplay, locale) ??
                    pickLocalized(locale, target.meaning)}
                </p>
                <p className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                  {target.morae.join(' · ')}
                </p>
              </div>

              {won && state.settings.gamificationEnabled && (
                <div className="shrink-0">
                  <HanamaruStamp size="md" />
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => startRun(false)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#254E8A] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#1D3F73] dark:bg-[#6EA3F2] dark:text-[#0B0F17]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  {tr(locale, 'Next Word', '다음 단어', 'Nächstes Wort')}
                </button>
                <button
                  type="button"
                  onClick={() => void handleCopyShare()}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-200"
                >
                  {copied ? <Sparkles className="h-3.5 w-3.5 text-[#1F7A54]" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied
                    ? tr(locale, 'Copied!', '복사됨!', 'Kopiert!')
                    : tr(locale, 'Copy Grid', '결과 복사', 'Ergebnis kopieren')}
                </button>
                <button
                  type="button"
                  onClick={() => setPhase('TITLE_MENU')}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700/80 dark:bg-[#131924] dark:text-slate-200"
                >
                  {tr(locale, 'Setup', '설정', 'Setup')}
                </button>
              </div>

              <CompanionWordBridge
                term={target.kana}
                kana={target.kana}
                sourceRef={{ domain: 'foundations', kind: 'reading', id: target.id }}
                compact
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
