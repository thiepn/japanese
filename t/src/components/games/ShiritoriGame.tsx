import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  Check,
  Clock,
  Heart,
  Lightbulb,
  Play,
  RotateCcw,
  Send,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  buildShiritoriChoices,
  convertRomajiToKana,
  findValidShiritoriContinuations,
  getDailyChallengeSeed,
  getGameHighStats,
  getShiritoriDictionary,
  getTodayDateKey,
  pickShiritoriPartnerMove,
  pickShiritoriStarter,
  validateShiritoriPlayerInput,
  type ShiritoriScript,
  type ShiritoriWord,
} from '../../engine/arcadeGames';
import { createSeededRng } from '../../engine/exerciseEngine';
import { playGameSfx } from '../../services/gameSfx';
import { useApp } from '../../context/AppContext';
import { formatMeaning, pickLocalized, tr } from '../../i18n';
import { HanamaruStamp } from '../JapaneseAccents';

type GamePhase = 'TITLE_MENU' | 'PLAYING' | 'GAME_OVER';
type ShiritoriInputMode = 'choices' | 'typing';

interface ChainEntry {
  word: ShiritoriWord;
  by: 'partner' | 'player';
}

const MAX_LIVES = 3;

interface ShiritoriGameProps {
  onExit: () => void;
}

export const ShiritoriGame: React.FC<ShiritoriGameProps> = ({ onExit }) => {
  const { state, recordGameResult, playAudio } = useApp();
  const locale = state.settings.locale;
  const todayKey = useMemo(() => getTodayDateKey(), []);
  const stats = useMemo(
    () => getGameHighStats(state.games, 'shiritori_chain', todayKey),
    [state.games, todayKey]
  );

  // Setup state
  const [phase, setPhase] = useState<GamePhase>('TITLE_MENU');
  const [script, setScript] = useState<ShiritoriScript>('hiragana');
  const [inputMode, setInputMode] = useState<ShiritoriInputMode>('choices');
  const [difficulty, setDifficulty] = useState<'relaxed' | 'standard' | 'challenge'>('standard');
  const [daily, setDaily] = useState(false);
  const [sfxOn, setSfxOn] = useState(true);

  // Active game state
  const [chain, setChain] = useState<ChainEntry[]>([]);
  const [choices, setChoices] = useState<ShiritoriWord[]>([]);
  const [typedInput, setTypedInput] = useState('');
  const [partnerThinking, setPartnerThinking] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [hintWord, setHintWord] = useState<ShiritoriWord | null>(null);
  const [score, setScore] = useState(0);
  const [playerTurns, setPlayerTurns] = useState(0);
  const [attemptsCount, setAttemptsCount] = useState(0);
  const [lives, setLives] = useState(MAX_LIVES);
  const [turnTimeLeft, setTurnTimeLeft] = useState(15);
  const [endReason, setEndReason] = useState<'lives' | 'partner_stumped' | 'player_finished' | 'no_words'>('player_finished');
  const [isNewBest, setIsNewBest] = useState(false);

  const dictRef = useRef<ShiritoriWord[]>([]);
  const rngRef = useRef<() => number>(Math.random);
  const startedAtRef = useRef(0);
  const bestBeforeRef = useRef(stats.bestScore);
  const partnerTimerRef = useRef<number | null>(null);
  const chainEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const phaseRef = useRef<GamePhase>('TITLE_MENU');
  const finishedRef = useRef(false);
  const livesRef = useRef(MAX_LIVES);
  const scoreRef = useRef(0);
  const playerTurnsRef = useRef(0);
  const attemptsCountRef = useRef(0);

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);
  useEffect(() => {
    livesRef.current = lives;
  }, [lives]);
  useEffect(() => {
    scoreRef.current = score;
  }, [score]);
  useEffect(() => {
    playerTurnsRef.current = playerTurns;
  }, [playerTurns]);
  useEffect(() => {
    attemptsCountRef.current = attemptsCount;
  }, [attemptsCount]);

  const turnDurationSec = difficulty === 'challenge' ? 9 : 15;

  const clearPartnerTimer = useCallback(() => {
    if (partnerTimerRef.current !== null) {
      window.clearTimeout(partnerTimerRef.current);
      partnerTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearPartnerTimer();
  }, [clearPartnerTimer]);

  // Auto-scroll chain ribbon to newest word
  useEffect(() => {
    chainEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'end' });
  }, [chain.length]);

  const activeWord = chain[chain.length - 1]?.word ?? null;

  const finishGame = useCallback(
    (
      reason: 'lives' | 'partner_stumped' | 'player_finished' | 'no_words',
      finalScore: number,
      finalCorrect: number,
      finalAttempts: number
    ) => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      phaseRef.current = 'GAME_OVER';
      clearPartnerTimer();
      setPartnerThinking(false);
      setEndReason(reason);
      setPhase('GAME_OVER');
      setIsNewBest(finalScore > bestBeforeRef.current && finalScore > 0);
      if (sfxOn && finalCorrect > 0) {
        playGameSfx('victory', state.settings.audioVolume);
      }
      if (finalAttempts > 0 || finalCorrect > 0) {
        void recordGameResult({
          gameId: 'shiritori_chain',
          score: finalScore,
          correct: finalCorrect,
          total: Math.max(1, finalAttempts),
          durationMs: Math.max(1000, Date.now() - startedAtRef.current),
          timed: difficulty !== 'relaxed',
          difficulty,
          maxCombo: finalCorrect,
          isDailyChallenge: daily,
          dailyDateKey: daily ? todayKey : undefined,
        });
      }
    },
    [clearPartnerTimer, daily, difficulty, recordGameResult, sfxOn, state.settings.audioVolume, todayKey]
  );

  // Turn countdown tick (pure state decrement — zero side effects inside updater!)
  useEffect(() => {
    if (phase !== 'PLAYING' || difficulty === 'relaxed' || partnerThinking) return;
    const id = window.setInterval(() => {
      setTurnTimeLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase, difficulty, partnerThinking]);

  // Handle turn timeout cleanly outside setState updater (StrictMode-safe)
  useEffect(() => {
    if (phase !== 'PLAYING' || difficulty === 'relaxed' || partnerThinking) return;
    if (turnTimeLeft > 0) return;

    if (sfxOn) playGameSfx('miss', state.settings.audioVolume);
    const nextAttempts = attemptsCountRef.current + 1;
    attemptsCountRef.current = nextAttempts;
    setAttemptsCount(nextAttempts);

    setFeedbackMsg({
      ok: false,
      text: tr(locale, 'Time ran out for that turn!', '시간이 초과되었습니다!', 'Zeit für diesen Zug abgelaufen!'),
    });

    const nextLives = Math.max(0, livesRef.current - 1);
    livesRef.current = nextLives;
    setLives(nextLives);

    if (nextLives <= 0) {
      finishGame('lives', scoreRef.current, playerTurnsRef.current, nextAttempts);
    } else {
      setTurnTimeLeft(turnDurationSec);
    }
  }, [
    turnTimeLeft,
    phase,
    difficulty,
    partnerThinking,
    sfxOn,
    state.settings.audioVolume,
    locale,
    turnDurationSec,
    finishGame,
  ]);

  const startRun = useCallback(() => {
    clearPartnerTimer();
    finishedRef.current = false;
    phaseRef.current = 'PLAYING';
    livesRef.current = MAX_LIVES;
    scoreRef.current = 0;
    playerTurnsRef.current = 0;
    attemptsCountRef.current = 0;
    bestBeforeRef.current = stats.bestScore;
    const dict = getShiritoriDictionary(script);
    dictRef.current = dict;

    const seed = daily
      ? getDailyChallengeSeed('shiritori_chain', todayKey)
      : (Date.now() % 1000000) + 31;
    rngRef.current = createSeededRng(seed);

    const starter = pickShiritoriStarter(dict, seed);
    const used = new Set<string>([starter.id]);
    const initialChoices = buildShiritoriChoices(dict, starter.endKey, used, rngRef.current);

    startedAtRef.current = Date.now();
    setChain([{ word: starter, by: 'partner' }]);
    setChoices(initialChoices);
    setTypedInput('');
    setPartnerThinking(false);
    setFeedbackMsg(null);
    setHintWord(null);
    setScore(0);
    setPlayerTurns(0);
    setAttemptsCount(0);
    setLives(MAX_LIVES);
    setTurnTimeLeft(turnDurationSec);
    setIsNewBest(false);
    setPhase('PLAYING');
    window.setTimeout(() => inputRef.current?.focus(), 60);
  }, [clearPartnerTimer, daily, script, stats.bestScore, todayKey, turnDurationSec]);

  const handlePlayerCommit = useCallback(
    (selectedWord: ShiritoriWord | null, rawFailureReason?: 'ends_with_n' | 'already_used' | 'wrong_start' | 'not_in_dictionary' | 'empty') => {
      if (phase !== 'PLAYING' || partnerThinking || !activeWord) return;
      const nextAttempts = attemptsCount + 1;
      setAttemptsCount(nextAttempts);

      // Handle invalid move
      if (!selectedWord) {
        if (sfxOn) playGameSfx('miss', state.settings.audioVolume);
        const msg =
          rawFailureReason === 'ends_with_n'
            ? tr(
                locale,
                'Classic Shiritori foul — words ending in ん/ン end the chain!',
                '시리토리 반칙! ん/ン으로 끝나는 단어는 쓸 수 없어요.',
                'Klassisches Shiritori-Foul — Wörter auf ん/ン beenden die Kette!'
              )
            : rawFailureReason === 'already_used'
              ? tr(locale, 'Already used in this chain — pick a fresh word!', '이미 사용한 단어예요 — 새 단어를 고르세요!', 'Bereits verwendet — wähle ein neues Wort!')
              : rawFailureReason === 'wrong_start'
                ? tr(
                    locale,
                    `Must start with "${activeWord.endMora}"!`,
                    `"${activeWord.endMora}"(으)로 시작하는 단어여야 해요!`,
                    `Muss mit „${activeWord.endMora}“ beginnen!`
                  )
                : tr(
                    locale,
                    'Word not found in the Kana Academy corpus — try another common word or Hint.',
                    '학습 사전에 없는 단어예요 — 다른 기본 단어나 힌트를 사용해 보세요.',
                    'Nicht im Lernwortschatz gefunden — probiere ein anderes Wort oder den Hinweis.'
                  );

        setFeedbackMsg({ ok: false, text: msg });

        if (difficulty !== 'relaxed') {
          const nextLives = lives - 1;
          setLives(Math.max(0, nextLives));
          if (nextLives <= 0) {
            finishGame('lives', score, playerTurns, nextAttempts);
          }
        }
        return;
      }

      // Valid player link!
      const nextPlayerTurns = playerTurns + 1;
      const bonus = difficulty === 'challenge' ? 25 : difficulty === 'standard' ? 20 : 15;
      const streakBonus = Math.min(20, Math.floor(nextPlayerTurns / 3) * 5);
      const nextScore = score + bonus + streakBonus;

      setScore(nextScore);
      setPlayerTurns(nextPlayerTurns);
      setTypedInput('');
      setHintWord(null);
      setTurnTimeLeft(turnDurationSec);

      const nextChain: ChainEntry[] = [...chain, { word: selectedWord, by: 'player' }];
      setChain(nextChain);
      setFeedbackMsg({
        ok: true,
        text: `+${bonus + streakBonus} · ${selectedWord.kana} (${selectedWord.romaji})`,
      });
      if (sfxOn) {
        playGameSfx(nextPlayerTurns % 4 === 0 ? 'combo' : 'hit', state.settings.audioVolume);
      }

      // Partner responds cleanly after a natural 550ms beat
      setPartnerThinking(true);
      const usedIds = new Set(nextChain.map((c) => c.word.id));
      partnerTimerRef.current = window.setTimeout(() => {
        partnerTimerRef.current = null;
        if (phaseRef.current !== 'PLAYING' || finishedRef.current) return;
        const partnerMove = pickShiritoriPartnerMove(
          dictRef.current,
          selectedWord.endKey,
          usedIds,
          rngRef.current
        );
        if (!partnerMove) {
          finishGame('partner_stumped', nextScore + 50, nextPlayerTurns, nextAttempts);
          return;
        }

        const updatedChain: ChainEntry[] = [...nextChain, { word: partnerMove, by: 'partner' }];
        const nextUsed = new Set(updatedChain.map((c) => c.word.id));
        const nextValid = findValidShiritoriContinuations(
          dictRef.current,
          partnerMove.endKey,
          nextUsed
        );

        setChain(updatedChain);
        setPartnerThinking(false);
        setTurnTimeLeft(turnDurationSec);

        if (nextValid.length === 0) {
          finishGame('no_words', nextScore + 30, nextPlayerTurns, nextAttempts);
          return;
        }

        const nextChoices = buildShiritoriChoices(
          dictRef.current,
          partnerMove.endKey,
          nextUsed,
          rngRef.current
        );
        setChoices(nextChoices);
        window.setTimeout(() => inputRef.current?.focus(), 40);
      }, 550);
    },
    [
      phase,
      partnerThinking,
      activeWord,
      attemptsCount,
      sfxOn,
      state.settings.audioVolume,
      locale,
      difficulty,
      lives,
      score,
      playerTurns,
      turnDurationSec,
      chain,
      finishGame,
    ]
  );

  const handleChoicePick = (word: ShiritoriWord) => {
    if (!activeWord) return;
    const usedIds = new Set(chain.map((c) => c.word.id));
    if (word.endsWithN) {
      handlePlayerCommit(null, 'ends_with_n');
      return;
    }
    if (usedIds.has(word.id)) {
      handlePlayerCommit(null, 'already_used');
      return;
    }
    const valid = findValidShiritoriContinuations(dictRef.current, activeWord.endKey, usedIds);
    if (!valid.some((v) => v.id === word.id)) {
      handlePlayerCommit(null, 'wrong_start');
      return;
    }
    handlePlayerCommit(word);
  };

  const handleTypingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeWord || partnerThinking) return;
    const usedIds = new Set(chain.map((c) => c.word.id));
    const res = validateShiritoriPlayerInput(
      typedInput,
      dictRef.current,
      activeWord.endKey,
      usedIds,
      script
    );
    if (res.ok) {
      handlePlayerCommit(res.word);
    } else {
      handlePlayerCommit(null, res.reason);
    }
  };

  const handleShowHint = () => {
    if (!activeWord) return;
    const usedIds = new Set(chain.map((c) => c.word.id));
    const valid = findValidShiritoriContinuations(dictRef.current, activeWord.endKey, usedIds);
    if (valid.length > 0) {
      setHintWord(valid[0]);
    }
  };

  const convertedPreview = useMemo(() => {
    if (!typedInput.trim()) return null;
    return convertRomajiToKana(typedInput, script === 'katakana' ? 'katakana' : 'hiragana', false);
  }, [typedInput, script]);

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
              {tr(locale, 'Shiritori Word Chain', '시리토리 끝말잇기', 'Shiritori-Wortkette')}
              <span lang="ja" className="ml-2 font-jp-serif text-xs font-normal text-slate-400">
                しりとり
              </span>
            </h2>
          </div>

          <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {stats.bestScore > 0
              ? `${tr(locale, 'Best', '최고', 'Bestwert')}: ${stats.bestScore} · ${tr(locale, 'Chain', '연속', 'Kette')} ${stats.bestCombo}`
              : tr(locale, 'No chains yet', '첫 도전', 'Noch keine Kette')}
          </div>
        </div>

        <div className="app-card space-y-6 p-6">
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {tr(
              locale,
              'Link real Japanese words from the last mora of your partner’s word. Avoid repeating words or picking a word ending in ん/ン (trailing ー links from the preceding mora).',
              '상대 단어의 마지막 모라로 시작하는 일본어 단어를 이어가세요. 이미 쓴 단어와 ん/ン으로 끝나는 단어는 반칙입니다(끝 장음 ー는 앞 글자로 연결).',
              'Verknüpfe echte japanische Wörter an der letzten More. Wiederhole keine Wörter und meide Endungen auf ん/ン (nach ー gilt die vorherige More).'
            )}
          </p>

          {/* Mode: Free Play / Daily */}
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
                {tr(locale, 'Random starter word every session.', '매 판 새로운 시작 단어로 도전.', 'Jede Runde mit zufälligem Startwort.')}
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
                {tr(locale, `Daily starter & sequence for ${todayKey}.`, `${todayKey} 오늘의 끝말잇기 시드.`, `Tages-Startwort für ${todayKey}.`)}
              </p>
            </button>
          </div>

          <div className="grid gap-5 border-t border-slate-100 pt-5 sm:grid-cols-2 dark:border-slate-800">
            <div className="space-y-4">
              {/* Script */}
              <div className="space-y-2">
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  {tr(locale, 'Word Script', '단어 문자', 'Wortschrift')}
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
                      aria-pressed={script === s.id}
                      onClick={() => setScript(s.id)}
                      className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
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

              {/* Input Style */}
              <div className="space-y-2">
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  {tr(locale, 'How to Play', '입력 방식', 'Spielweise')}
                </p>
                <div className="grid gap-2">
                  <button
                    type="button"
                    aria-pressed={inputMode === 'choices'}
                    onClick={() => setInputMode('choices')}
                    className={`rounded-xl border px-3 py-2 text-left text-xs transition-colors ${
                      inputMode === 'choices'
                        ? 'border-[#254E8A] bg-[#EFF5FF] text-[#254E8A] dark:border-[#6EA3F2] dark:bg-[#6EA3F2]/15 dark:text-[#93BDF7]'
                        : 'border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-[#131924] dark:text-slate-300'
                    }`}
                  >
                    <p className="font-semibold">{tr(locale, 'Choice Cards (4 options)', '카드 선택 (4지선다)', 'Auswahlkarten (4 Optionen)')}</p>
                    <p className="text-[11px] opacity-80">
                      {tr(locale, 'Spot the valid next word and dodge ん traps.', '알맞은 단어를 고르고 ん 함정을 피하세요.', 'Finde das passende Wort und meide ん-Fallen.')}
                    </p>
                  </button>
                  <button
                    type="button"
                    aria-pressed={inputMode === 'typing'}
                    onClick={() => setInputMode('typing')}
                    className={`rounded-xl border px-3 py-2 text-left text-xs transition-colors ${
                      inputMode === 'typing'
                        ? 'border-[#254E8A] bg-[#EFF5FF] text-[#254E8A] dark:border-[#6EA3F2] dark:bg-[#6EA3F2]/15 dark:text-[#93BDF7]'
                        : 'border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-[#131924] dark:text-slate-300'
                    }`}
                  >
                    <p className="font-semibold">{tr(locale, 'Type Word (Romaji → Kana)', '직접 입력 (로마자 자동 변환)', 'Wort tippen (Rōmaji → Kana)')}</p>
                    <p className="text-[11px] opacity-80">
                      {tr(locale, 'Type romaji or kana directly from memory.', '기억나는 일본어 단어를 직접 입력합니다.', 'Tippe Rōmaji oder Kana direkt aus dem Gedächtnis.')}
                    </p>
                  </button>
                </div>
              </div>
            </div>

            {/* Difficulty */}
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
                      desc: tr(locale, 'No timer or lives — build your longest chain freely.', '시간·목숨 제한 없음 — 자유롭게 긴 체인 도전.', 'Kein Zeitlimit, keine Leben — frei verketten.'),
                    },
                    {
                      id: 'standard',
                      label: tr(locale, 'Standard (15s / turn)', '스탠다드 (턴당 15초)', 'Standard (15 Sek. / Zug)'),
                      desc: tr(locale, '3 lives with reading support on choice cards.', '목숨 3개 · 선택 카드에 뜻·읽기 힌트 표시.', '3 Leben mit Lesehilfe auf Auswahlkarten.'),
                    },
                    {
                      id: 'challenge',
                      label: tr(locale, 'Challenge (9s · Pure Kana)', '챌린지 (9초 · 순수 가나)', 'Herausforderung (9 Sek. · Nur Kana)'),
                      desc: tr(locale, '3 lives, fast clock, choice cards show kana only.', '목숨 3개 · 빠른 제한 시간 · 가나만 표시.', '3 Leben, schneller Takt, Karten zeigen nur Kana.'),
                    },
                  ] as const
                ).map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    aria-pressed={difficulty === d.id}
                    onClick={() => setDifficulty(d.id)}
                    className={`rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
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
              onClick={startRun}
              className="inline-flex items-center gap-2 rounded-xl bg-[#254E8A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D3F73] dark:bg-[#6EA3F2] dark:text-[#0B0F17] dark:hover:bg-[#86B4F6]"
            >
              <Play className="h-4 w-4" />
              {tr(locale, 'Start Shiritori', '시리토리 시작', 'Shiritori starten')}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ---------------- GAME OVER ----------------
  if (phase === 'GAME_OVER') {
    const headline =
      endReason === 'partner_stumped'
        ? tr(locale, 'You Stumped the Partner!', '상대를 이겼습니다!', 'Du hast den Partner geschlagen!')
        : endReason === 'no_words'
          ? tr(locale, 'Chain Exhausted — Great Run!', '모든 연결 단어를 정복했어요!', 'Alle Kettenwörter gemeistert!')
          : tr(locale, 'Word Chain Complete', '시리토리 체인 완료', 'Wortkette abgeschlossen');

    return (
      <div className="mx-auto max-w-2xl space-y-5">
        <div className="app-card space-y-6 p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#1F7A54] dark:text-[#4FD19B]">
                {headline}
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold text-slate-900 dark:text-slate-50 tabular-nums">
                {score} {tr(locale, 'pts', '점', 'Pkt.')}
              </h2>
              {isNewBest && (
                <p className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#254E8A] dark:text-[#6EA3F2]">
                  <Sparkles className="h-3.5 w-3.5" />
                  {tr(locale, 'New personal best!', '새로운 최고 기록!', 'Neuer Bestwert!')}
                </p>
              )}
            </div>
            {state.settings.gamificationEnabled && playerTurns >= 3 && (
              <div className="shrink-0">
                <HanamaruStamp size="md" />
              </div>
            )}
          </div>

          <dl className="grid grid-cols-3 gap-4 border-y border-slate-100 py-4 dark:border-slate-800">
            <div>
              <dt className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {tr(locale, 'Your Links', '내가 이은 단어', 'Deine Züge')}
              </dt>
              <dd className="mt-1 font-mono text-xl font-bold text-[#254E8A] dark:text-[#6EA3F2] tabular-nums">
                {playerTurns}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {tr(locale, 'Total Chain', '전체 체인', 'Gesamtkette')}
              </dt>
              <dd className="mt-1 font-mono text-xl font-bold text-slate-900 dark:text-slate-50 tabular-nums">
                {chain.length}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {tr(locale, 'Accuracy', '정확도', 'Genauigkeit')}
              </dt>
              <dd className="mt-1 font-mono text-xl font-bold text-[#1F7A54] dark:text-[#4FD19B] tabular-nums">
                {attemptsCount > 0 ? Math.round((playerTurns / attemptsCount) * 100) : 100}%
              </dd>
            </div>
          </dl>

          {/* Vocabulary Chain Review */}
          <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              {tr(locale, 'Words in This Chain', '이번 체인의 단어 복습', 'Wörter dieser Kette')}
            </p>
            <div className="max-h-60 space-y-1.5 overflow-y-auto pr-1">
              {chain.map((entry, idx) => (
                <div
                  key={`${entry.word.id}-${idx}`}
                  className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 px-3.5 py-2 dark:bg-[#1A2232]"
                >
                  <div className="flex min-w-0 items-baseline gap-2.5">
                    <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                      {idx + 1}.
                    </span>
                    <span lang="ja" className="font-jp-sans text-base font-semibold text-slate-900 dark:text-slate-50">
                      {entry.word.kana}
                    </span>
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      {entry.word.romaji}
                    </span>
                    <span className="truncate text-xs text-slate-600 dark:text-slate-300">
                      — {formatMeaning(entry.word.meaning, state.settings.translationDisplay, locale) ?? pickLocalized(locale, entry.word.meaning)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => playAudio(entry.word.kana)}
                    aria-label={tr(locale, `Play ${entry.word.kana}`, `${entry.word.kana} 듣기`, `${entry.word.kana} anhören`)}
                    className="shrink-0 rounded-lg p-1.5 text-[#254E8A] hover:bg-[#EFF5FF] dark:text-[#6EA3F2] dark:hover:bg-[#6EA3F2]/15"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={startRun}
              className="inline-flex items-center gap-2 rounded-xl bg-[#254E8A] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#1D3F73] dark:bg-[#6EA3F2] dark:text-[#0B0F17]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {tr(locale, 'Play Again', '다시 하기', 'Nochmal spielen')}
            </button>
            <button
              type="button"
              onClick={() => setPhase('TITLE_MENU')}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700/80 dark:bg-[#131924] dark:text-slate-200"
            >
              {tr(locale, 'Change Setup', '설정 변경', 'Setup ändern')}
            </button>
            <button
              type="button"
              onClick={onExit}
              className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-200"
            >
              {tr(locale, 'Back to Arcade', '아케이드로', 'Zurück zur Arcade')}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ---------------- PLAYING ----------------
  const endsWithChoonpu = activeWord ? activeWord.morae[activeWord.morae.length - 1] === 'ー' : false;

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      {/* Top HUD */}
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              clearPartnerTimer();
              onExit();
            }}
            className="inline-flex min-h-[34px] items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-200"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {tr(locale, 'Exit', '나가기', 'Beenden')}
          </button>
          <span className="font-display text-base font-bold text-slate-900 dark:text-slate-50">
            {tr(locale, 'Shiritori', '시리토리', 'Shiritori')}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-mono text-xs tabular-nums">
          <span className="font-semibold text-slate-900 dark:text-slate-100">
            {score} {tr(locale, 'pts', '점', 'Pkt.')}
          </span>
          <span className="hidden text-slate-300 sm:inline dark:text-slate-700" aria-hidden="true">·</span>
          <span className="font-semibold text-[#254E8A] dark:text-[#6EA3F2]">
            {tr(locale, 'Links', '연결', 'Züge')}: {playerTurns}
          </span>
          <span className="hidden text-slate-300 sm:inline dark:text-slate-700" aria-hidden="true">·</span>

          {difficulty === 'relaxed' ? (
            <span className="font-semibold text-[#1F7A54] dark:text-[#4FD19B]">Zen</span>
          ) : (
            <>
              <span className="inline-flex items-center gap-1 text-[#D14334] dark:text-[#F27B6D]">
                <Clock className="h-3.5 w-3.5" />
                {turnTimeLeft}s
              </span>
              <span className="inline-flex items-center gap-1 text-[#D14334] dark:text-[#F27B6D]">
                {Array.from({ length: MAX_LIVES }).map((_, idx) => (
                  <Heart
                    key={idx}
                    className={`h-3.5 w-3.5 ${idx < lives ? 'fill-current' : 'opacity-25'}`}
                  />
                ))}
              </span>
            </>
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
            onClick={() => finishGame('player_finished', score, playerTurns, attemptsCount)}
            className="inline-flex min-h-[34px] items-center rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-300"
          >
            {tr(locale, 'Finish', '종료', 'Fertig')}
          </button>
        </div>
      </div>

      {/* Horizontal Chain History Ribbon */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {chain.slice(-10).map((entry, idx) => (
          <React.Fragment key={`${entry.word.id}-${idx}`}>
            {idx > 0 && (
              <span className="shrink-0 text-xs text-slate-300 dark:text-slate-700" aria-hidden="true">
                →
              </span>
            )}
            <button
              type="button"
              onClick={() => playAudio(entry.word.kana)}
              className={`shrink-0 rounded-xl border px-3 py-1.5 text-xs transition-colors ${
                entry.by === 'player'
                  ? 'border-[#254E8A]/30 bg-[#EFF5FF] text-[#254E8A] dark:border-[#6EA3F2]/30 dark:bg-[#6EA3F2]/15 dark:text-[#93BDF7]'
                  : 'border-slate-200 bg-white text-slate-800 dark:border-slate-800 dark:bg-[#131924] dark:text-slate-200'
              }`}
            >
              <span lang="ja" className="font-jp-sans font-semibold">
                {entry.word.kana}
              </span>
            </button>
          </React.Fragment>
        ))}
        <div ref={chainEndRef} />
      </div>

      {/* Active Partner Word Card */}
      {activeWord && (
        <div className="app-card space-y-4 p-6 text-center">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>
              {partnerThinking
                ? tr(locale, 'Partner is linking a word…', '상대가 다음 단어를 고르는 중…', 'Partner wählt das nächste Wort…')
                : tr(locale, 'Your Turn — Link from the highlighted mora', '내 차례 — 강조된 마지막 모라로 이어가세요', 'Dein Zug — knüpfe an die markierte More an')}
            </span>
            <button
              type="button"
              onClick={() => playAudio(activeWord.kana)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-[#254E8A] hover:text-[#254E8A] dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-200"
            >
              <Volume2 className="h-3.5 w-3.5" />
              {tr(locale, 'Listen', '듣기', 'Anhören')}
            </button>
          </div>

          {/* Highlighted Mora Display */}
          <div className="py-2">
            <p lang="ja" className="font-jp-sans text-4xl font-semibold tracking-wider text-slate-900 sm:text-5xl dark:text-slate-50">
              {activeWord.morae.map((m, idx) => {
                // Highlight the actual linking mora (before trailing ー if present)
                let linkIdx = activeWord.morae.length - 1;
                while (linkIdx > 0 && activeWord.morae[linkIdx] === 'ー') linkIdx -= 1;
                const isLink = idx === linkIdx;
                return (
                  <span
                    key={idx}
                    className={
                      isLink
                        ? 'rounded-lg bg-[#EFF5FF] px-1.5 text-[#254E8A] underline decoration-2 underline-offset-4 dark:bg-[#6EA3F2]/20 dark:text-[#6EA3F2]'
                        : ''
                    }
                  >
                    {m}
                  </span>
                );
              })}
            </p>
            <p className="mt-2 font-mono text-xs text-slate-500 dark:text-slate-400">
              {activeWord.romaji} ·{' '}
              {formatMeaning(activeWord.meaning, state.settings.translationDisplay, locale) ??
                pickLocalized(locale, activeWord.meaning)}
            </p>
          </div>

          <div className="border-t border-slate-100 pt-3 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-300">
            {tr(locale, 'Next word starts with: ', '다음 시작 모라: ', 'Nächstes Wort beginnt mit: ')}
            <strong lang="ja" className="font-jp-sans text-base font-bold text-[#254E8A] dark:text-[#6EA3F2]">
              {activeWord.endMora}
            </strong>
            {endsWithChoonpu && (
              <span className="ml-2 text-[11px] text-slate-500 dark:text-slate-400">
                ({tr(locale, 'trailing ー uses previous mora', '끝 ー는 앞 모라로 연결', 'nach ー gilt die vorherige More')})
              </span>
            )}
          </div>
        </div>
      )}

      {/* Feedback Banner */}
      {feedbackMsg && (
        <div
          role="status"
          className={`rounded-xl border px-4 py-2.5 text-xs font-semibold ${
            feedbackMsg.ok
              ? 'border-[#1F7A54]/30 bg-[#ECFDF5] text-[#1F7A54] dark:border-[#4FD19B]/30 dark:bg-[#4FD19B]/12 dark:text-[#4FD19B]'
              : 'border-[#D14334]/30 bg-[#FEF2F2] text-[#D14334] dark:border-[#F27B6D]/30 dark:bg-[#F27B6D]/12 dark:text-[#F27B6D]'
          }`}
        >
          {feedbackMsg.ok ? '✓ ' : '× '}
          {feedbackMsg.text}
        </div>
      )}

      {/* Input Zone: Choice Cards OR Typing */}
      {inputMode === 'choices' ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {choices.map((w) => (
            <button
              key={w.id}
              type="button"
              disabled={partnerThinking}
              onClick={() => handleChoicePick(w)}
              className="app-card flex min-h-[76px] flex-col items-start justify-center p-4 text-left transition-colors hover:border-[#254E8A] hover:bg-[#EFF5FF]/60 disabled:opacity-50 dark:hover:border-[#6EA3F2] dark:hover:bg-[#6EA3F2]/10"
            >
              <span lang="ja" className="font-jp-sans text-2xl font-semibold text-slate-900 dark:text-slate-50">
                {w.kana}
              </span>
              {difficulty !== 'challenge' && (
                <span className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-mono">{w.romaji}</span> ·{' '}
                  {formatMeaning(w.meaning, state.settings.translationDisplay, locale) ??
                    pickLocalized(locale, w.meaning)}
                </span>
              )}
            </button>
          ))}
        </div>
      ) : (
        <form onSubmit={handleTypingSubmit} className="app-card space-y-3 p-5">
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={inputRef}
              type="text"
              value={typedInput}
              disabled={partnerThinking}
              onChange={(e) => setTypedInput(e.target.value)}
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              aria-label={tr(locale, 'Enter next Japanese word', '다음 일본어 단어 입력', 'Nächstes japanisches Wort eingeben')}
              placeholder={tr(
                locale,
                'Type romaji or kana (e.g. ringo, ramen)…',
                '로마자나 가나로 단어를 입력 (예: ringo, ramen)…',
                'Rōmaji oder Kana eingeben (z. B. ringo, ramen)…'
              )}
              className="min-w-[200px] flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#254E8A] focus:bg-white focus:outline-none dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-50 dark:placeholder:text-slate-500 dark:focus:border-[#6EA3F2] dark:focus:bg-[#131924]"
            />
            <button
              type="submit"
              disabled={partnerThinking || !typedInput.trim()}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#254E8A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D3F73] disabled:opacity-45 dark:bg-[#6EA3F2] dark:text-[#0B0F17]"
            >
              <Send className="h-3.5 w-3.5" />
              {tr(locale, 'Play Word', '단어 제출', 'Senden')}
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <div>
              {convertedPreview && (
                <span>
                  {tr(locale, 'Kana preview', '변환 미리보기', 'Kana-Vorschau')}:{' '}
                  <strong lang="ja" className="font-jp-sans text-sm text-slate-900 dark:text-slate-100">
                    {convertedPreview.kana}
                  </strong>
                  {convertedPreview.pending && (
                    <span className="font-mono text-[#254E8A] dark:text-[#6EA3F2]">
                      {convertedPreview.pending}
                    </span>
                  )}
                </span>
              )}
            </div>

            {difficulty !== 'challenge' && (
              <button
                type="button"
                onClick={handleShowHint}
                className="inline-flex items-center gap-1 font-medium text-[#254E8A] hover:underline dark:text-[#6EA3F2]"
              >
                <Lightbulb className="h-3.5 w-3.5" />
                {tr(locale, 'Hint word', '힌트 단어 보기', 'Hinweis-Wort')}
              </button>
            )}
          </div>

          {hintWord && (
            <p className="text-xs text-slate-600 dark:text-slate-300">
              {tr(locale, 'Idea', '힌트', 'Tipp')}:{' '}
              <button
                type="button"
                onClick={() => setTypedInput(hintWord.kana)}
                className="font-semibold text-[#254E8A] underline dark:text-[#6EA3F2]"
              >
                <span lang="ja">{hintWord.kana}</span> ({hintWord.romaji})
              </button>{' '}
              — {formatMeaning(hintWord.meaning, state.settings.translationDisplay, locale) ?? pickLocalized(locale, hintWord.meaning)}
            </p>
          )}
        </form>
      )}
    </div>
  );
};
