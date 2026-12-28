import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Gamepad2,
  Play,
  RotateCcw,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  HIRAGANA_WORDS,
  KATAKANA_WORDS,
  MIXED_SCRIPT_READINGS,
  PRACTICAL_CHALLENGES,
  PRONUNCIATION_EXAMPLES,
} from '../data/corpus';
import { CURATED_CONFUSION_GROUPS } from '../data/curriculum';
import {
  BASIC_HIRAGANA,
  BASIC_KATAKANA,
  KANA_BY_ID,
  MODIFIED_HIRAGANA,
  YOON_HIRAGANA,
} from '../data/kanaInventory';
import type { GameId, KanaIdentity, Locale, LocalizedText } from '../domain/types';
import { createSeededRng, shuffleSeeded } from '../engine/exerciseEngine';
import { getGameHighStats, getTodayDateKey } from '../engine/arcadeGames';
import { segmentMorae } from '../engine/mora';
import { KanaRainGame } from '../components/games/KanaRainGame';
import { ShiritoriGame } from '../components/games/ShiritoriGame';
import { KanaWordleGame } from '../components/games/KanaWordleGame';
import {
  KanaRainArt,
  KanaWordleArt,
  ShiritoriChainArt,
} from '../components/JapaneseIllustrations';
import { useApp } from '../context/AppContext';
import { formatMeaning, pickLocalized, t, tr } from '../i18n';

interface GameMeta {
  id: GameId;
  title: LocalizedText;
  description: LocalizedText;
  skillFocus: LocalizedText;
  mechanic: 'quiz' | 'match' | 'memory' | 'word_forge' | 'hunt';
  rounds: number;
}

const GAMES_CATALOG: GameMeta[] = [
  {
    id: 'rapid_recognition',
    title: { en: 'Rapid Recognition', ko: '빠른 가나 인식', de: 'Schnellerkennung' },
    description: {
      en: 'Identify hiragana and katakana readings quickly with clean accuracy feedback.',
      ko: '히라가나와 가타카나 발음을 빠르고 정확하게 식별하세요.',
      de: 'Erkenne Hiragana- und Katakana-Lesungen zügig mit klarem Genauigkeits-Feedback.',
    },
    skillFocus: { en: 'Core Recognition', ko: '핵심 인식', de: 'Kernerkennung' },
    mechanic: 'quiz',
    rounds: 10,
  },
  {
    id: 'sound_detective',
    title: { en: 'Sound Detective', ko: '사운드 탐정', de: 'Laut-Detektiv' },
    description: {
      en: 'Listen to Japanese pronunciation (with romaji fallback if voice is unavailable) and pick the exact kana.',
      ko: '일본어 발음을 듣고(기기 음성 미지원 시 발음 표기 지원) 맞는 가나를 찾으세요.',
      de: 'Höre die japanische Aussprache (mit Rōmaji-Fallback ohne Stimme) und wähle das exakte Kana.',
    },
    skillFocus: { en: 'Audio & Sound', ko: '청해·발음', de: 'Hören & Laute' },
    mechanic: 'quiz',
    rounds: 10,
  },
  {
    id: 'kana_match',
    title: { en: 'Kana Match', ko: '가나 짝 맞추기', de: 'Kana-Paare' },
    description: {
      en: 'Clear the board by pairing 6 kana characters with their matching readings.',
      ko: '화면에 놓인 6쌍의 가나와 발음을 연결해 보드를 완성하세요.',
      de: 'Räume das Spielfeld ab, indem du 6 Kana-Zeichen mit ihrer passenden Lesung verbindest.',
    },
    skillFocus: { en: 'Visual Pairing', ko: '시각 매칭', de: 'Visuelles Zuordnen' },
    mechanic: 'match',
    rounds: 6,
  },
  {
    id: 'memory_pairs',
    title: { en: 'Memory Pairs', ko: '히라가나↔가타카나 기억력', de: 'Kana-Memory' },
    description: {
      en: 'Flip cards to match Hiragana characters with their Katakana counterparts.',
      ko: '카드를 뒤집어 히라가나와 대응하는 가타카나 쌍을 찾으세요.',
      de: 'Decke Karten auf und finde zusammengehörige Hiragana- und Katakana-Paare.',
    },
    skillFocus: { en: 'Cross-Script Memory', ko: '교차 문자 기억', de: 'Schriftart-Memory' },
    mechanic: 'memory',
    rounds: 6,
  },
  {
    id: 'word_forge',
    title: { en: 'Word Forge', ko: '단어 조합 대장간', de: 'Wort-Schmiede' },
    description: {
      en: 'Build real Japanese words in order from shuffled kana mora tiles.',
      ko: '섞여 있는 모라 타일을 순서대로 조합해 실제 일본어 단어를 완성하세요.',
      de: 'Baue echte japanische Wörter aus gemischten Kana-Moren-Kacheln zusammen.',
    },
    skillFocus: { en: 'Word Construction', ko: '단어 구성', de: 'Wortbau' },
    mechanic: 'word_forge',
    rounds: 6,
  },
  {
    id: 'kana_hunt',
    title: { en: 'Kana Hunt', ko: '숨은 가나 찾기', de: 'Kana-Suche' },
    description: {
      en: 'Spot all instances of the target kana hidden inside a 4×4 grid of visual look-alikes.',
      ko: '비슷한 혼동 문자들이 섞인 4×4 격자에서 목표 가나를 모두 찾으세요.',
      de: 'Finde alle Vorkommen des Ziel-Kana in einem 4×4-Raster voller ähnlicher Zeichen.',
    },
    skillFocus: { en: 'Visual Scanning', ko: '시각 탐색', de: 'Visuelles Scannen' },
    mechanic: 'hunt',
    rounds: 5,
  },
  {
    id: 'confusion_duel',
    title: { en: 'Confusion Duel', ko: '혼동 문자 결투', de: 'Verwechslungs-Duell' },
    description: {
      en: 'Distinguish notorious look-alikes (シ/ツ, ソ/ン, ぬ/め, れ/ね/わ, る/ろ) under crisp focus.',
      ko: 'シ/ツ, ソ/ン, ぬ/め, れ/ね/わ 등 헷갈리는 대표 혼동 문자를 정밀 구별하세요.',
      de: 'Unterscheide klassische Doppelgänger (シ/ツ, ソ/ン, ぬ/め, れ/ね/わ, る/ろ) sicher.',
    },
    skillFocus: { en: 'Discrimination', ko: '혼동 구별', de: 'Unterscheidung' },
    mechanic: 'quiz',
    rounds: 10,
  },
  {
    id: 'katakana_decoder',
    title: { en: 'Katakana Decoder', ko: '가타카나 해독기', de: 'Katakana-Dekoder' },
    description: {
      en: 'Decode authentic everyday katakana loanwords, cafe items, and international terms.',
      ko: '실생활 외래어, 카페 메뉴, 국제 용어 가타카나를 정확히 해독하세요.',
      de: 'Entziffere authentische Alltags-Lehnwörter, Café-Begriffe und internationale Wörter.',
    },
    skillFocus: { en: 'Katakana Fluency', ko: '가타카나 해독', de: 'Katakana-Lesefluss' },
    mechanic: 'quiz',
    rounds: 10,
  },
  {
    id: 'mora_beat',
    title: { en: 'Mora Beat', ko: '모라 박자 챌린지', de: 'Moren-Rhythmus' },
    description: {
      en: 'Count the exact Japanese morae in words featuring small っ, long vowels ー, and ん.',
      ko: '촉음(っ)·장음(ー)·ん·요음이 포함된 단어의 정확한 모라 박자를 맞히세요.',
      de: 'Zähle die genauen japanischen Moren in Wörtern mit kleinem っ, langem Vokal ー und ん.',
    },
    skillFocus: { en: 'Mora Rhythm', ko: '모라 리듬', de: 'Moren-Takt' },
    mechanic: 'quiz',
    rounds: 10,
  },
  {
    id: 'script_shifter',
    title: { en: 'Script Shifter', ko: '히라가나↔가타카나 전환', de: 'Schrift-Wechsel' },
    description: {
      en: 'Shift rapidly between Hiragana and Katakana counterparts without hesitation.',
      ko: '히라가나와 가타카나 대응 글자를 지체 없이 빠르게 전환하세요.',
      de: 'Wechsle ohne Zögern zwischen Hiragana- und Katakana-Gegenstücken.',
    },
    skillFocus: { en: 'Cross-Script Shift', ko: '문자 전환', de: 'Schriftwechsel' },
    mechanic: 'quiz',
    rounds: 10,
  },
  {
    id: 'mixed_blitz',
    title: { en: 'Mixed Mastery Blitz', ko: '혼합 마스터리 블리츠', de: 'Gemischter Blitz' },
    description: {
      en: 'Multi-font challenge mixing basic kana, dakuten, yōon, and real mixed-script phrases.',
      ko: '기본·탁음·요음과 혼합 문장을 멀티 폰트로 섞어 푸는 종합 챌린지입니다.',
      de: 'Multi-Font-Herausforderung aus Grund-Kana, Dakuten, Yōon und gemischten Ausdrücken.',
    },
    skillFocus: { en: 'Multi-Font Fluency', ko: '멀티 폰트 종합', de: 'Multi-Font-Lesefluss' },
    mechanic: 'quiz',
    rounds: 10,
  },
  {
    id: 'street_sign_challenge',
    title: { en: 'Street Sign Challenge', ko: '일본 거리 표지판 챌린지', de: 'Schilder-Challenge' },
    description: {
      en: 'Read real Japanese street signs, station notices, and restaurant menu entries.',
      ko: '실제 일본 역 안내판, 상점 표지판, 식당 메뉴 표기를 읽고 뜻을 맞히세요.',
      de: 'Lies echte japanische Straßenschilder, Bahnhofshinweise und Speisekarten.',
    },
    skillFocus: { en: 'Practical Reading', ko: '실전 표지판 읽기', de: 'Alltags-Lesen' },
    mechanic: 'quiz',
    rounds: 8,
  },
];

interface QuizQuestion {
  prompt: string;
  promptIsJa: boolean;
  subText?: string;
  audioText?: string;
  fontClass?: string;
  options: { id: string; label: string; isJa?: boolean }[];
  correctId: string;
}

function pickUniqueKanaDecoys(
  target: KanaIdentity,
  candidates: readonly KanaIdentity[],
  count: number,
  rng: () => number,
  priorityCandidates: readonly KanaIdentity[] = []
): KanaIdentity[] {
  const chosen: KanaIdentity[] = [];
  const usedIds = new Set<string>([target.id]);
  const usedSounds = new Set<string>([target.soundId]);
  const usedRomaji = new Set<string>([target.romaji.toLowerCase()]);

  const tryAdd = (cand: KanaIdentity) => {
    const r = cand.romaji.toLowerCase();
    if (usedIds.has(cand.id) || usedSounds.has(cand.soundId) || usedRomaji.has(r)) return;
    chosen.push(cand);
    usedIds.add(cand.id);
    usedSounds.add(cand.soundId);
    usedRomaji.add(r);
  };

  for (const cand of priorityCandidates) {
    if (chosen.length >= count) break;
    tryAdd(cand);
  }
  for (const cand of shuffleSeeded(candidates, rng)) {
    if (chosen.length >= count) break;
    tryAdd(cand);
  }
  return chosen;
}

function generateQuizQuestions(gameId: GameId, seed: number, locale: Locale, hasAudio: boolean): QuizQuestion[] {
  const rng = createSeededRng(seed);
  const questions: QuizQuestion[] = [];

  if (gameId === 'rapid_recognition') {
    const pool = shuffleSeeded([...BASIC_HIRAGANA, ...BASIC_KATAKANA], rng).slice(0, 10);
    for (const k of pool) {
      const decoys = pickUniqueKanaDecoys(
        k,
        k.script === 'hiragana' ? BASIC_HIRAGANA : BASIC_KATAKANA,
        3,
        rng
      );
      questions.push({
        prompt: k.char,
        promptIsJa: true,
        audioText: k.char,
        options: shuffleSeeded([k, ...decoys], rng).map((x) => ({ id: x.id, label: x.romaji })),
        correctId: k.id,
      });
    }
    return questions;
  }

  if (gameId === 'sound_detective') {
    const audioPool = [...BASIC_HIRAGANA, ...BASIC_KATAKANA].filter(
      (k) => k.id !== 'hira:wo' && k.id !== 'kata:wo'
    );
    const pool = shuffleSeeded(audioPool, rng).slice(0, 10);
    for (const k of pool) {
      const decoys = pickUniqueKanaDecoys(
        k,
        k.script === 'hiragana' ? BASIC_HIRAGANA : BASIC_KATAKANA,
        3,
        rng
      );
      questions.push({
        prompt: hasAudio ? tr(locale, 'Listen to the sound', '소리를 들어보세요', 'Höre genau hin') : `"${k.romaji}"`,
        promptIsJa: false,
        subText:
          k.script === 'hiragana'
            ? tr(locale, 'Pick Hiragana', '히라가나 선택', 'Hiragana wählen')
            : tr(locale, 'Pick Katakana', '가타카나 선택', 'Katakana wählen'),
        audioText: k.char,
        options: shuffleSeeded([k, ...decoys], rng).map((x) => ({ id: x.id, label: x.char, isJa: true })),
        correctId: k.id,
      });
    }
    return questions;
  }

  if (gameId === 'confusion_duel') {
    const allMembers = CURATED_CONFUSION_GROUPS.flatMap((g) => g.memberIds)
      .map((id) => KANA_BY_ID[id])
      .filter((k): k is KanaIdentity => Boolean(k));
    const unique = Array.from(new Map(allMembers.map((k) => [k.id, k])).values());
    const picked = shuffleSeeded(unique, rng).slice(0, 10);
    const fonts = ['font-jp-sans', 'font-jp-serif', 'font-jp-brush'];
    picked.forEach((k, idx) => {
      const confCands = k.confusedWith.map((id) => KANA_BY_ID[id]).filter((x): x is KanaIdentity => Boolean(x));
      const decoys = pickUniqueKanaDecoys(k, unique, 3, rng, confCands);
      questions.push({
        prompt: k.char,
        promptIsJa: true,
        audioText: k.char,
        fontClass: fonts[idx % fonts.length],
        options: shuffleSeeded([k, ...decoys], rng).map((x) => ({ id: x.id, label: x.romaji })),
        correctId: k.id,
      });
    });
    return questions;
  }

  if (gameId === 'katakana_decoder') {
    const pool = shuffleSeeded(KATAKANA_WORDS, rng).slice(0, 10);
    for (const w of pool) {
      const decoys = shuffleSeeded(KATAKANA_WORDS.filter((x) => x.id !== w.id), rng).slice(0, 3);
      questions.push({
        prompt: w.kana,
        promptIsJa: true,
        audioText: w.kana,
        options: shuffleSeeded([w, ...decoys], rng).map((x) => ({
          id: x.id,
          label: `${x.romaji} · ${pickLocalized(locale, x.meaning)}`,
        })),
        correctId: w.id,
      });
    }
    return questions;
  }

  if (gameId === 'mora_beat') {
    const pool = shuffleSeeded(PRONUNCIATION_EXAMPLES, rng).slice(0, 10);
    for (const w of pool) {
      const count = segmentMorae(w.kana).length;
      const choices = Array.from(new Set([count, Math.max(1, count - 1), count + 1, count + 2])).slice(0, 4);
      questions.push({
        prompt: w.kana,
        promptIsJa: true,
        subText: `${w.romaji} · ${pickLocalized(locale, w.meaning)}`,
        audioText: w.kana,
        options: shuffleSeeded(choices, rng).map((n) => ({
          id: String(n),
          label: tr(
            locale,
            `${n} ${n === 1 ? 'mora' : 'morae'}`,
            `${n} 모라`,
            `${n} ${n === 1 ? 'More' : 'Moren'}`
          ),
        })),
        correctId: String(count),
      });
    }
    return questions;
  }

  if (gameId === 'script_shifter') {
    const pool = shuffleSeeded([...BASIC_HIRAGANA, ...BASIC_KATAKANA], rng).slice(0, 10);
    for (const k of pool) {
      const target = k.counterpartId ? KANA_BY_ID[k.counterpartId] : null;
      if (!target) continue;
      const decoyPool = target.script === 'katakana' ? BASIC_KATAKANA : BASIC_HIRAGANA;
      const decoys = pickUniqueKanaDecoys(target, decoyPool, 3, rng);
      questions.push({
        prompt: k.char,
        promptIsJa: true,
        subText:
          target.script === 'katakana'
            ? tr(locale, 'Pick Katakana counterpart', '대응 가타카나 선택', 'Katakana-Gegenstück wählen')
            : tr(locale, 'Pick Hiragana counterpart', '대응 히라가나 선택', 'Hiragana-Gegenstück wählen'),
        audioText: k.char,
        options: shuffleSeeded([target, ...decoys], rng).map((x) => ({ id: x.id, label: x.char, isJa: true })),
        correctId: target.id,
      });
    }
    return questions;
  }

  if (gameId === 'street_sign_challenge') {
    const pool = shuffleSeeded(PRACTICAL_CHALLENGES, rng).slice(0, 8);
    for (const p of pool) {
      const decoys = shuffleSeeded(PRACTICAL_CHALLENGES.filter((x) => x.id !== p.id), rng).slice(0, 3);
      questions.push({
        prompt: p.kana,
        promptIsJa: true,
        subText: p.conventional
          ? `${tr(locale, 'Sign: ', '현장 표기: ', 'Schild: ')}${p.conventional}`
          : undefined,
        audioText: p.kana,
        options: shuffleSeeded([p, ...decoys], rng).map((x) => ({
          id: x.id,
          label: pickLocalized(locale, x.meaning),
        })),
        correctId: p.id,
      });
    }
    return questions;
  }

  // mixed_blitz
  const fonts = ['font-jp-sans', 'font-jp-serif', 'font-jp-brush'];
  const kanaPool = shuffleSeeded([...BASIC_HIRAGANA, ...BASIC_KATAKANA, ...MODIFIED_HIRAGANA, ...YOON_HIRAGANA], rng).slice(0, 6);
  kanaPool.forEach((k, idx) => {
    const decoys = pickUniqueKanaDecoys(k, BASIC_HIRAGANA, 3, rng);
    questions.push({
      prompt: k.char,
      promptIsJa: true,
      audioText: k.char,
      fontClass: fonts[idx % 3],
      options: shuffleSeeded([k, ...decoys], rng).map((x) => ({ id: x.id, label: x.romaji })),
      correctId: k.id,
    });
  });
  const phrases = shuffleSeeded(MIXED_SCRIPT_READINGS, rng).slice(0, 4);
  phrases.forEach((w, idx) => {
    const decoys = shuffleSeeded(MIXED_SCRIPT_READINGS.filter((x) => x.id !== w.id), rng).slice(0, 3);
    questions.push({
      prompt: w.kana,
      promptIsJa: true,
      audioText: w.kana,
      fontClass: fonts[(idx + 1) % 3],
      options: shuffleSeeded([w, ...decoys], rng).map((x) => ({ id: x.id, label: x.romaji })),
      correctId: w.id,
    });
  });
  return questions;
}

const QUIZ_TOPIC_IDS: GameId[] = [
  'rapid_recognition',
  'confusion_duel',
  'katakana_decoder',
  'sound_detective',
  'mora_beat',
  'script_shifter',
  'mixed_blitz',
  'street_sign_challenge',
];

const QUIZ_TOPIC_SHORT_LABELS: Record<string, LocalizedText> = {
  rapid_recognition: { en: 'Recognition', ko: '기본 인식', de: 'Erkennung' },
  confusion_duel: { en: 'Confusions', ko: '혼동 문자', de: 'Verwechslung' },
  katakana_decoder: { en: 'Katakana', ko: '가타카나', de: 'Katakana' },
  sound_detective: { en: 'Sound', ko: '청해·발음', de: 'Hören' },
  mora_beat: { en: 'Mora Rhythm', ko: '모라 박자', de: 'Moren-Takt' },
  script_shifter: { en: 'Script Shift', ko: '문자 전환', de: 'Schriftwechsel' },
  mixed_blitz: { en: 'Multi-Font', ko: '멀티 폰트', de: 'Multi-Font' },
  street_sign_challenge: { en: 'Street Signs', ko: '거리 표지판', de: 'Schilder' },
};

const DISTINCT_BOARD_GAME_IDS: GameId[] = [
  'kana_match',
  'memory_pairs',
  'word_forge',
  'kana_hunt',
];

interface FeaturedArcadeMeta {
  id: 'kana_rain' | 'shiritori_chain' | 'kana_wordle';
  jpTag: string;
  title: LocalizedText;
  description: LocalizedText;
  skillFocus: LocalizedText;
  streakUnit: LocalizedText;
}

const FEATURED_ARCADE_GAMES: FeaturedArcadeMeta[] = [
  {
    id: 'kana_rain',
    jpTag: '仮名雨',
    title: { en: 'Kana Rain', ko: '가나 레인', de: 'Kana-Regen' },
    description: {
      en: 'Type falling romaji or tap quick-keys before kana drops reach the desk. Includes waves, combos, Daily seed, and Zen mode.',
      ko: '가나가 바닥에 닿기 전에 로마자를 입력하거나 빠른 키를 누르세요. 웨이브·콤보·데일리 챌린지·젠 모드를 지원합니다.',
      de: 'Tippe Rōmaji oder nutze Schnell-Tasten, bevor fallende Kana den Tisch erreichen. Mit Wellen, Kombos, Tages-Seed und Zen-Modus.',
    },
    skillFocus: { en: 'Typing Arcade', ko: '타이핑 아케이드', de: 'Tipp-Arcade' },
    streakUnit: { en: 'combo', ko: '콤보', de: 'Kombo' },
  },
  {
    id: 'shiritori_chain',
    jpTag: 'しりとり',
    title: { en: 'Shiritori Word Chain', ko: '시리토리 끝말잇기', de: 'Shiritori-Wortkette' },
    description: {
      en: 'Link Japanese words from the last mora against a partner. Choose cards or type romaji — avoid ending in ん!',
      ko: '마지막 모라로 일본어 단어를 이어가는 끝말잇기. 선택 카드 또는 직접 입력으로 도전하고 ん(응)으로 끝나지 않게 주의하세요!',
      de: 'Verbinde japanische Wörter ab der letzten More gegen einen Partner. Karten wählen oder Rōmaji tippen — vermeide ん am Ende!',
    },
    skillFocus: { en: 'Word Relay', ko: '단어 끝말잇기', de: 'Wortkette' },
    streakUnit: { en: 'links', ko: '연결', de: 'Kette' },
  },
  {
    id: 'kana_wordle',
    jpTag: '言葉推理',
    title: { en: 'Kana Wordle', ko: '가나 워들', de: 'Kana-Wordle' },
    description: {
      en: 'Deduce a secret 3- or 4-mora Japanese word in 6 tries using romaji typing or the on-screen kana board keyboard.',
      ko: '로마자 입력이나 화면 가나 키보드로 6번 안에 3~4모라 비밀 일본어 단어를 추리하세요.',
      de: 'Errate ein geheimes japanisches 3- oder 4-Moren-Wort in 6 Versuchen per Rōmaji-Eingabe oder Kana-Tastatur.',
    },
    skillFocus: { en: 'Mora Deduction', ko: '모라 추리', de: 'Moren-Rätsel' },
    streakUnit: { en: 'wins', ko: '성공', de: 'Siege' },
  },
];

export const GamesView: React.FC<{
  embedded?: boolean;
  onGameActiveChange?: (active: boolean) => void;
}> = ({ embedded = false, onGameActiveChange }) => {
  const { state, audioCapabilities, playAudio, recordGameResult } = useApp();
  const locale = state.settings.locale;

  const [activeGameId, setActiveGameId] = useState<GameId | null>(null);

  useEffect(() => {
    onGameActiveChange?.(activeGameId !== null);
    return () => onGameActiveChange?.(false);
  }, [activeGameId, onGameActiveChange]);
  const [selectedQuizTopic, setSelectedQuizTopic] = useState<GameId>('rapid_recognition');
  const [timedMode, setTimedMode] = useState(false);
  const [seed, setSeed] = useState(() => Date.now() % 100000);
  const [startedAt, setStartedAt] = useState(() => Date.now());
  const [timeLeft, setTimeLeft] = useState(60);

  // Quiz state
  const [qIdx, setQIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [totalAnswered, setTotalAnswered] = useState(0);
  const [feedback, setFeedback] = useState<{ ok: boolean; answer: string } | null>(null);
  const [finished, setFinished] = useState(false);
  const [gameSaveStatus,setGameSaveStatus]=useState<'idle'|'saving'|'saved'|'failed'>('idle');

  // Match board state
  const [matchLeftSel, setMatchLeftSel] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [matchMistakes, setMatchMistakes] = useState(0);

  // Memory cards state
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [memorySolvedIds, setMemorySolvedIds] = useState<string[]>([]);
  const [memoryMoves, setMemoryMoves] = useState(0);

  // Word forge state
  const [forgeIdx, setForgeIdx] = useState(0);
  const [forgePicked, setForgePicked] = useState<number[]>([]);

  // Kana hunt state
  const [huntIdx, setHuntIdx] = useState(0);
  const [huntClicked, setHuntClicked] = useState<number[]>([]);

  const activeMeta = activeGameId ? GAMES_CATALOG.find((g) => g.id === activeGameId) ?? null : null;

  const quizQuestions = useMemo(() => {
    if (!activeMeta || activeMeta.mechanic !== 'quiz') return [];
    return generateQuizQuestions(activeMeta.id, seed, locale, audioCapabilities.hasJapaneseVoice);
  }, [activeMeta, seed, locale, audioCapabilities.hasJapaneseVoice]);

  const matchPairs = useMemo(() => {
    const rng = createSeededRng(seed);
    const chosen: KanaIdentity[] = [];
    const seenSounds = new Set<string>();
    const seenRomaji = new Set<string>();
    for (const k of shuffleSeeded([...BASIC_HIRAGANA, ...BASIC_KATAKANA], rng)) {
      if (chosen.length >= 6) break;
      const r = k.romaji.toLowerCase();
      if (seenSounds.has(k.soundId) || seenRomaji.has(r)) continue;
      chosen.push(k);
      seenSounds.add(k.soundId);
      seenRomaji.add(r);
    }
    return {
      left: chosen,
      right: shuffleSeeded(chosen, rng),
    };
  }, [seed]);

  const memoryDeck = useMemo(() => {
    const rng = createSeededRng(seed);
    const base = shuffleSeeded(BASIC_HIRAGANA, rng).slice(0, 6);
    const cards = base.flatMap((h) => {
      const k = h.counterpartId ? KANA_BY_ID[h.counterpartId] : null;
      return [
        { pairId: h.id, label: h.char, script: 'hiragana' as const },
        { pairId: h.id, label: k?.char ?? h.romaji, script: 'katakana' as const },
      ];
    });
    return shuffleSeeded(cards, rng);
  }, [seed]);

  const forgeWords = useMemo(() => {
    const rng = createSeededRng(seed);
    return shuffleSeeded([...HIRAGANA_WORDS.slice(0, 60), ...KATAKANA_WORDS.slice(0, 60)], rng)
      .slice(0, 6)
      .map((w) => {
        const morae = segmentMorae(w.kana);
        const decoys = shuffleSeeded(
          (w.scriptFocus === 'katakana' ? BASIC_KATAKANA : BASIC_HIRAGANA).filter(
            (k) => !morae.includes(k.char)
          ),
          rng
        )
          .slice(0, 2)
          .map((k) => k.char);
        return { word: w, morae, tiles: shuffleSeeded([...morae, ...decoys], rng) };
      });
  }, [seed]);

  const huntRounds = useMemo(() => {
    const rng = createSeededRng(seed);
    const groups = shuffleSeeded(CURATED_CONFUSION_GROUPS, rng).slice(0, 5);
    return groups.map((g) => {
      const members = g.memberIds.map((id) => KANA_BY_ID[id]).filter((k): k is KanaIdentity => Boolean(k));
      const target = members[0] ?? BASIC_HIRAGANA[0];
      const decoys = members.slice(1);
      const grid: KanaIdentity[] = [];
      for (let i = 0; i < 4; i++) grid.push(target);
      for (let i = 0; i < 12; i++) {
        grid.push(decoys[i % Math.max(1, decoys.length)] ?? BASIC_HIRAGANA[(i + 5) % 40]);
      }
      return { target, grid: shuffleSeeded(grid, rng) };
    });
  }, [seed]);

  const pendingTimeoutsRef = useRef<number[]>([]);
  const finishedRef = useRef(false);
  const scoreRef = useRef(score);
  const correctCountRef = useRef(correctCount);
  const totalAnsweredRef = useRef(totalAnswered);
  scoreRef.current = score;
  correctCountRef.current = correctCount;
  totalAnsweredRef.current = totalAnswered;

  const clearPendingTimeouts = useCallback(() => {
    for (const id of pendingTimeoutsRef.current) {
      window.clearTimeout(id);
    }
    pendingTimeoutsRef.current = [];
  }, []);

  const scheduleTimeout = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      pendingTimeoutsRef.current = pendingTimeoutsRef.current.filter((tId) => tId !== id);
      fn();
    }, ms);
    pendingTimeoutsRef.current.push(id);
  }, []);

  useEffect(() => clearPendingTimeouts, [clearPendingTimeouts]);

  const completeGame = useCallback(
    async (finalScore: number, correct: number, total: number) => {
      if (finishedRef.current || !activeGameId) return;
      finishedRef.current = true;
      clearPendingTimeouts();
      setGameSaveStatus('saving');
      setFinished(true);
      const saved = await recordGameResult({
        gameId: activeGameId,
        score: finalScore,
        correct,
        total: Math.max(1, total),
        durationMs: Math.max(1000, Date.now() - startedAt),
        timed: timedMode && state.settings.enableTimedActivities,
        difficulty: timedMode ? 'challenge' : 'relaxed',
      });
      setGameSaveStatus(saved?'saved':'failed');
    },
    [activeGameId, clearPendingTimeouts, recordGameResult, startedAt, timedMode, state.settings.enableTimedActivities]
  );

  const completeGameRef = useRef(completeGame);
  completeGameRef.current = completeGame;

  // Timer countdown in Timed Challenge mode (legacy quiz/board games only; flagship arcade games manage their own loops)
  useEffect(() => {
    if (!activeMeta || finished || !timedMode || !state.settings.enableTimedActivities) return;
    const id = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          void completeGameRef.current(
            scoreRef.current,
            correctCountRef.current,
            Math.max(1, totalAnsweredRef.current)
          );
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [activeMeta, finished, timedMode, state.settings.enableTimedActivities]);

  const exitGame = useCallback(() => {
    clearPendingTimeouts();
    finishedRef.current = false;
    setActiveGameId(null);
  }, [clearPendingTimeouts]);

  const launchGame = (id: GameId) => {
    clearPendingTimeouts();
    finishedRef.current = false;
    setActiveGameId(id);
    setSeed((Date.now() + Math.floor(Math.random() * 9999)) % 100000);
    setStartedAt(Date.now());
    setTimeLeft(60);
    setQIdx(0);
    setScore(0);
    setCorrectCount(0);
    setTotalAnswered(0);
    setFeedback(null);
    setFinished(false);setGameSaveStatus('idle');
    setMatchLeftSel(null);
    setMatchedIds([]);
    setMatchMistakes(0);
    setFlippedIndices([]);
    setMemorySolvedIds([]);
    setMemoryMoves(0);
    setForgeIdx(0);
    setForgePicked([]);
    setHuntIdx(0);
    setHuntClicked([]);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Play sound automatically on Sound Detective
  useEffect(() => {
    if (activeGameId === 'sound_detective' && !finished && audioCapabilities.hasJapaneseVoice) {
      const q = quizQuestions[qIdx];
      if (q?.audioText) playAudio(q.audioText);
    }
  }, [activeGameId, qIdx, finished, audioCapabilities.hasJapaneseVoice, quizQuestions, playAudio]);

  // FLAGSHIP STANDALONE ARCADE GAMES
  if (activeGameId === 'kana_rain') {
    return (
      <div className={embedded ? '' : 'mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8'}>
        <KanaRainGame onExit={exitGame} />
      </div>
    );
  }
  if (activeGameId === 'shiritori_chain') {
    return (
      <div className={embedded ? '' : 'mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8'}>
        <ShiritoriGame onExit={exitGame} />
      </div>
    );
  }
  if (activeGameId === 'kana_wordle') {
    return (
      <div className={embedded ? '' : 'mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8'}>
        <KanaWordleGame onExit={exitGame} />
      </div>
    );
  }

  // ARCADE CATALOG VIEW
  if (!activeMeta) {
    const todayKey = getTodayDateKey();
    const selectedQuizMeta =
      GAMES_CATALOG.find((g) => g.id === selectedQuizTopic) ?? GAMES_CATALOG[0];
    const selectedQuizBest = state.games
      .filter((r) => r.gameId === selectedQuizMeta.id)
      .sort((a, b) => b.score - a.score)[0];
    const boardGames = DISTINCT_BOARD_GAME_IDS.map((id) =>
      GAMES_CATALOG.find((g) => g.id === id)
    ).filter((g): g is GameMeta => Boolean(g));

    const renderFeaturedArt = (id: FeaturedArcadeMeta['id']) => {
      if (id === 'kana_rain') return <KanaRainArt className="h-12 w-12 shrink-0" />;
      if (id === 'shiritori_chain') return <ShiritoriChainArt className="h-12 w-12 shrink-0" />;
      return <KanaWordleArt className="h-12 w-12 shrink-0" />;
    };

    const modeToggle = state.settings.enableTimedActivities ? (
      <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-700/80 dark:bg-[#1A2232]">
        <button
          type="button"
          onClick={() => setTimedMode(false)}
          className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
            !timedMode
              ? 'bg-white text-[#B45309] shadow-xs dark:bg-[#131924] dark:text-[#F59E0B]'
              : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-50'
          }`}
        >
          {t(locale, 'games.relaxedMode')}
        </button>
        <button
          type="button"
          onClick={() => setTimedMode(true)}
          className={`inline-flex items-center gap-1 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
            timedMode
              ? 'bg-[#D14334] text-white shadow-xs dark:bg-[#F27B6D] dark:text-[#0B0F17]'
              : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-50'
          }`}
        >
          <Clock className="h-3.5 w-3.5" />
          {t(locale, 'games.timedMode')}
        </button>
      </div>
    ) : null;

    return (
      <div className={embedded ? 'space-y-6' : 'mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 lg:px-8'}>
        {!embedded && (
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-50">
              {t(locale, 'games.title')}
            </h2>
            {modeToggle}
          </div>
        )}

        {/* FEATURED ARCADE SHOWCASE (3 FLAGSHIP GAMES) */}
        <section className="space-y-3" aria-label={tr(locale, 'Featured Arcade', '대표 아케이드', 'Arcade-Highlights')}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {tr(locale, 'Featured Arcade', '대표 아케이드', 'Arcade-Highlights')}
              </h3>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                <Calendar className="h-3.5 w-3.5 text-[#B45309] dark:text-[#F59E0B]" />
                {tr(locale, 'Daily Seed', '데일리 시드', 'Tages-Seed')}: {todayKey}
              </span>
            </div>
            {embedded && modeToggle}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURED_ARCADE_GAMES.map((game) => {
              const stats = getGameHighStats(state.games, game.id, todayKey);
              return (
                <article
                  key={game.id}
                  className="app-card flex flex-col justify-between p-5 transition-all hover:-translate-y-0.5 hover:border-[#B45309]/45 hover:shadow-md dark:hover:border-[#F59E0B]/50"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span
                            lang="ja"
                            className="shrink-0 whitespace-nowrap font-jp-serif text-sm font-semibold text-[#B45309] dark:text-[#F59E0B]"
                          >
                            {game.jpTag}
                          </span>
                          <span className="truncate text-[11px] font-medium text-slate-500 dark:text-slate-400">
                            · {pickLocalized(locale, game.skillFocus)}
                          </span>
                        </div>
                        <h4 className="mt-1.5 font-display text-lg font-bold text-slate-900 dark:text-slate-50">
                          {pickLocalized(locale, game.title)}
                        </h4>
                      </div>
                      {renderFeaturedArt(game.id)}
                    </div>

                    <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {pickLocalized(locale, game.description)}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-3.5 dark:border-slate-800">
                    <div className="min-w-0 space-y-0.5 text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
                      <div className="truncate">
                        {stats.playsCount > 0 ? (
                          <>
                            <span className="font-semibold text-slate-700 dark:text-slate-200">
                              {tr(locale, 'Best', '최고', 'Bestwert')}: {stats.bestScore}
                            </span>
                            {stats.bestCombo > 0 && (
                              <span>
                                {' '}· {stats.bestCombo} {pickLocalized(locale, game.streakUnit)}
                              </span>
                            )}
                          </>
                        ) : (
                          <span>
                            {tr(locale, 'Zen · Daily · Ranked', '젠 · 데일리 · 도전', 'Zen · Täglich · Rang')}
                          </span>
                        )}
                      </div>
                      {stats.dailyClearedToday && (
                        <div className="inline-flex items-center gap-1 font-semibold text-[#1F7A54] dark:text-[#4FD19B]">
                          <Check className="h-3 w-3" />
                          {tr(locale, 'Daily cleared', '데일리 완료', 'Tages-Challenge gelöst')}
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => launchGame(game.id)}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#B45309] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#92400E] dark:bg-[#F59E0B] dark:text-[#0B0F17] dark:hover:bg-[#FBBF24]"
                    >
                      <Play className="h-3.5 w-3.5" />
                      {t(locale, 'games.play')}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* QUICK KANA QUIZ */}
        <article className="app-card p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50">
                {tr(locale, 'Quick Kana Quiz', '빠른 가나 퀴즈', 'Schnelles Kana-Quiz')}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {pickLocalized(locale, selectedQuizMeta.description)}
              </p>
            </div>
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FEF3C7] text-[#B45309] dark:bg-[#F59E0B]/15 dark:text-[#F59E0B]">
              <Gamepad2 className="h-4 w-4" />
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {QUIZ_TOPIC_IDS.map((topicId) => {
              const active = selectedQuizTopic === topicId;
              const shortLabel = QUIZ_TOPIC_SHORT_LABELS[topicId];
              return (
                <button
                  key={topicId}
                  type="button"
                  onClick={() => setSelectedQuizTopic(topicId)}
                  className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'border-[#B45309] bg-[#B45309] text-white dark:border-[#F59E0B] dark:bg-[#F59E0B] dark:text-[#0B0F17]'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-[#B45309]/45 hover:bg-[#FEF3C7]/60 hover:text-slate-900 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-300 dark:hover:border-[#F59E0B]/50 dark:hover:text-slate-50'
                  }`}
                >
                  {shortLabel ? pickLocalized(locale, shortLabel) : topicId}
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3.5 dark:border-slate-800">
            <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {pickLocalized(locale, selectedQuizMeta.title)} ·{' '}
              {selectedQuizBest
                ? `${tr(locale, 'Best', '최고', 'Bestwert')}: ${selectedQuizBest.score} (${Math.round((selectedQuizBest.correct / Math.max(1, selectedQuizBest.total)) * 100)}%)`
                : tr(locale, 'Not played yet', '기록 없음', 'Noch nicht gespielt')}
            </span>
            <button
              type="button"
              onClick={() => launchGame(selectedQuizMeta.id)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#B45309] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#92400E] dark:bg-[#F59E0B] dark:text-[#0B0F17] dark:hover:bg-[#FBBF24]"
            >
              <Play className="h-3.5 w-3.5" />
              {tr(locale, 'Start Quiz', '퀴즈 시작', 'Quiz starten')}
            </button>
          </div>
        </article>

        {/* INTERACTIVE BOARD / PUZZLE GAMES */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {boardGames.map((g) => {
            const best = state.games
              .filter((r) => r.gameId === g.id)
              .sort((a, b) => b.score - a.score)[0];

            return (
              <article
                key={g.id}
                className="app-card flex flex-col justify-between p-5 transition-all hover:-translate-y-0.5 hover:border-[#B45309]/40 hover:shadow-md dark:hover:border-[#F59E0B]/45"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-medium text-[#B45309] dark:text-[#F59E0B]">
                      {pickLocalized(locale, g.skillFocus)}
                    </span>
                    <Gamepad2 className="h-4 w-4 text-[#B45309] dark:text-[#F59E0B]" />
                  </div>
                  <h3 className="mt-2 text-base font-bold text-slate-900 dark:text-slate-50">
                    {pickLocalized(locale, g.title)}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {pickLocalized(locale, g.description)}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3.5 dark:border-slate-800">
                  <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    {best
                      ? `${tr(locale, 'Best', '최고', 'Bestwert')}: ${best.score}`
                      : tr(locale, 'New', '신규', 'Neu')}
                  </span>
                  <button
                    type="button"
                    onClick={() => launchGame(g.id)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#B45309] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#92400E] dark:bg-[#F59E0B] dark:text-[#0B0F17] dark:hover:bg-[#FBBF24]"
                  >
                    <Play className="h-3.5 w-3.5" />
                    {t(locale, 'games.play')}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    );
  }

  // ACTIVE GAME HEADER + COMPLETION SCREEN
  return (
    <div className={embedded ? 'mx-auto max-w-3xl space-y-5' : 'mx-auto max-w-3xl space-y-5 px-4 py-6 sm:px-6'}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={exitGame}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {t(locale, 'games.backArcade')}
          </button>
          <h1 className="font-display text-lg font-bold text-slate-900 dark:text-slate-50">
            {pickLocalized(locale, activeMeta.title)}
          </h1>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono tabular-nums">
          <span className="font-semibold text-[#254E8A] dark:text-[#6EA3F2]">
            {t(locale, 'games.score')}: {score}
          </span>
          {timedMode && state.settings.enableTimedActivities && !finished && (
            <span className="font-semibold text-[#D14334] dark:text-[#F27B6D]">
              {timeLeft}s
            </span>
          )}
        </div>
      </div>

      {finished ? (
        <div className="app-card space-y-5 p-8 text-center">
          <p className="text-xs font-semibold text-[#1F7A54] dark:text-[#4FD19B]">
            {gameSaveStatus==='saving'?tr(locale,'Saving result…','결과 저장 중…','Ergebnis wird gespeichert…'):gameSaveStatus==='failed'?tr(locale,'Game result could not be saved','게임 결과를 저장하지 못했습니다','Spielergebnis konnte nicht gespeichert werden'):tr(locale, 'Game Complete', '게임 완료', 'Spiel abgeschlossen')}
          </p>
          <h2 className="font-sans text-3xl font-bold text-slate-900 dark:text-slate-50 tabular-nums">
            {score} {tr(locale, 'pts', '점', 'Pkt.')}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 tabular-nums">
            {t(locale, 'games.accuracy')}:{' '}
            {Math.round((correctCount / Math.max(1, totalAnswered)) * 100)}% ({correctCount}/
            {Math.max(1, totalAnswered)})
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => launchGame(activeMeta.id)}
              disabled={gameSaveStatus==='saving'}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#254E8A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D3F73] dark:bg-[#6EA3F2] dark:text-[#0B0F17] dark:hover:bg-[#86B4F6]"
            >
              <RotateCcw className="h-4 w-4" />
              {t(locale, 'games.playAgain')}
            </button>
            <button
              type="button"
              onClick={exitGame}
              disabled={gameSaveStatus==='saving'}
              className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {t(locale, 'games.backArcade')}
            </button>
          </div>
        </div>
      ) : (
        <div className="app-card p-6 sm:p-8">
          {/* MECHANIC 1: QUIZ GAMES (8 games) */}
          {activeMeta.mechanic === 'quiz' && quizQuestions[qIdx] && (
            <div className="space-y-6">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                <span className="font-mono">
                  {qIdx + 1} / {quizQuestions.length}
                </span>
                {quizQuestions[qIdx].audioText && (
                  <button
                    type="button"
                    onClick={() => playAudio(quizQuestions[qIdx].audioText!)}
                    className="inline-flex items-center gap-1 font-medium text-[#254E8A] hover:underline dark:text-[#6EA3F2]"
                  >
                    <Volume2 className="h-4 w-4" />
                    {t(locale, 'common.listen')}
                  </button>
                )}
              </div>

              <div className="rounded-2xl bg-slate-50 px-6 py-8 text-center dark:bg-[#1A2232]">
                {quizQuestions[qIdx].prompt.length <= 2 && quizQuestions[qIdx].promptIsJa ? (
                  <div
                    lang="ja"
                    className={`mx-auto flex h-28 w-28 items-center justify-center rounded-2xl border border-slate-200 bg-white text-6xl font-medium text-slate-900 shadow-xs dark:border-slate-700/80 dark:bg-[#131924] dark:text-slate-50 ${quizQuestions[qIdx].fontClass ?? 'font-jp-sans'}`}
                  >
                    {quizQuestions[qIdx].prompt}
                  </div>
                ) : (
                  <p
                    lang={quizQuestions[qIdx].promptIsJa ? 'ja' : undefined}
                    className={`${
                      quizQuestions[qIdx].prompt.length <= 2 ? 'text-6xl' : 'text-3xl'
                    } font-medium text-slate-900 dark:text-slate-50 ${quizQuestions[qIdx].fontClass ?? 'font-jp-sans'}`}
                  >
                    {quizQuestions[qIdx].prompt}
                  </p>
                )}
                {quizQuestions[qIdx].subText && (
                  <p className="mt-2.5 text-xs text-slate-600 dark:text-slate-300">
                    {quizQuestions[qIdx].subText}
                  </p>
                )}
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {quizQuestions[qIdx].options.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={Boolean(feedback)}
                    onClick={() => {
                      const q = quizQuestions[qIdx];
                      const ok = opt.id === q.correctId;
                      const nextScore = score + (ok ? (timedMode ? 15 : 10) : 0);
                      const nextCor = correctCount + (ok ? 1 : 0);
                      const nextTot = totalAnswered + 1;
                      setScore(nextScore);
                      setCorrectCount(nextCor);
                      setTotalAnswered(nextTot);
                      const correctOpt = q.options.find((o) => o.id === q.correctId);
                      setFeedback({ ok, answer: correctOpt?.label ?? '' });
                      scheduleTimeout(() => {
                        setFeedback(null);
                        if (qIdx + 1 >= quizQuestions.length) {
                          void completeGame(nextScore, nextCor, nextTot);
                        } else {
                          setQIdx((i) => i + 1);
                        }
                      }, 550);
                    }}
                    className="min-h-[54px] rounded-xl border border-slate-200 bg-white px-4 py-3 text-left text-base font-semibold text-slate-900 transition-all hover:border-[#254E8A] hover:bg-[#EFF5FF] disabled:opacity-65 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-50 dark:hover:border-[#6EA3F2] dark:hover:bg-[#6EA3F2]/15"
                  >
                    <span lang={opt.isJa ? 'ja' : undefined} className={opt.isJa ? 'text-2xl' : ''}>
                      {opt.label}
                    </span>
                  </button>
                ))}
              </div>

              {feedback && (
                <div
                  className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold ${
                    feedback.ok
                      ? 'bg-[#ECFDF5] text-[#1F7A54] dark:bg-[#4FD19B]/15 dark:text-[#4FD19B]'
                      : 'bg-[#FEF2F2] text-[#D14334] dark:bg-[#F27B6D]/15 dark:text-[#F27B6D]'
                  }`}
                >
                  {feedback.ok ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                  {feedback.ok
                    ? tr(locale, 'Correct!', '정답!', 'Richtig!')
                    : `${tr(locale, 'Answer', '정답', 'Antwort')}: ${feedback.answer}`}
                </div>
              )}
            </div>
          )}

          {/* MECHANIC 2: KANA MATCH */}
          {activeMeta.mechanic === 'match' && (
            <div className="space-y-4">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {tr(
                  locale,
                  'Select a kana on the left, then pick its matching reading on the right.',
                  '왼쪽 가나를 선택한 뒤 오른쪽에서 일치하는 발음을 고르세요.',
                  'Wähle links ein Kana und klicke rechts auf die passende Lesung.'
                )}
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  {matchPairs.left.map((k) => {
                    const done = matchedIds.includes(k.id);
                    const sel = matchLeftSel === k.id;
                    return (
                      <button
                        key={k.id}
                        type="button"
                        disabled={done}
                        onClick={() => setMatchLeftSel(k.id)}
                        className={`w-full rounded-xl border py-3 text-2xl font-medium transition-colors ${
                          done
                            ? 'border-[#1F7A54]/25 bg-[#ECFDF5] opacity-40 dark:border-[#4FD19B]/25 dark:bg-[#4FD19B]/10'
                            : sel
                              ? 'border-[#254E8A] bg-[#254E8A] text-white dark:border-[#6EA3F2] dark:bg-[#6EA3F2] dark:text-[#0B0F17]'
                              : 'border-slate-200 bg-white text-slate-900 hover:border-[#254E8A] hover:bg-[#EFF5FF] dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-50 dark:hover:border-[#6EA3F2]'
                        }`}
                      >
                        <span lang="ja">{k.char}</span>
                      </button>
                    );
                  })}
                </div>
                <div className="space-y-2">
                  {matchPairs.right.map((k) => {
                    const done = matchedIds.includes(k.id);
                    return (
                      <button
                        key={k.id}
                        type="button"
                        disabled={done || !matchLeftSel}
                        onClick={() => {
                          if (!matchLeftSel) return;
                          const nextTot = totalAnswered + 1;
                          setTotalAnswered(nextTot);
                          if (matchLeftSel === k.id) {
                            const nextMatched = [...matchedIds, k.id];
                            const nextScore = score + 15;
                            const nextCor = correctCount + 1;
                            setMatchedIds(nextMatched);
                            setMatchLeftSel(null);
                            setScore(nextScore);
                            setCorrectCount(nextCor);
                            if (nextMatched.length >= matchPairs.left.length) {
                              void completeGame(nextScore, nextCor, nextTot);
                            }
                          } else {
                            setMatchMistakes((m) => m + 1);
                            setMatchLeftSel(null);
                          }
                        }}
                        className={`w-full rounded-xl border py-3 font-mono text-lg font-semibold transition-colors ${
                          done
                            ? 'border-[#1F7A54]/25 bg-[#ECFDF5] opacity-40 dark:border-[#4FD19B]/25 dark:bg-[#4FD19B]/10'
                            : 'border-slate-200 bg-white text-slate-900 hover:border-[#254E8A] hover:bg-[#EFF5FF] dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-50 dark:hover:border-[#6EA3F2]'
                        }`}
                      >
                        {k.romaji}
                      </button>
                    );
                  })}
                </div>
              </div>
              {matchMistakes > 0 && (
                <p className="text-xs text-[#D14334] dark:text-[#F27B6D] tabular-nums">
                  {tr(locale, `Mismatches: ${matchMistakes}`, `오답 시도: ${matchMistakes}`, `Fehlversuche: ${matchMistakes}`)}
                </p>
              )}
            </div>
          )}

          {/* MECHANIC 3: MEMORY PAIRS */}
          {activeMeta.mechanic === 'memory' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                <span>
                  {tr(
                    locale,
                    'Match Hiragana with Katakana counterparts',
                    '히라가나와 대응 가타카나 쌍을 찾으세요',
                    'Finde passende Hiragana- und Katakana-Paare'
                  )}
                </span>
                <span className="font-mono">
                  {tr(locale, `Moves: ${memoryMoves}`, `시도: ${memoryMoves}`, `Züge: ${memoryMoves}`)}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
                {memoryDeck.map((card, idx) => {
                  const isSolved = memorySolvedIds.includes(card.pairId);
                  const isFlipped = isSolved || flippedIndices.includes(idx);
                  return (
                    <button
                      key={`${card.pairId}-${idx}`}
                      type="button"
                      disabled={isFlipped || flippedIndices.length >= 2}
                      onClick={() => {
                        const nextFlip = [...flippedIndices, idx];
                        setFlippedIndices(nextFlip);
                        if (nextFlip.length === 2) {
                          const [a, b] = nextFlip;
                          const nextMoves = memoryMoves + 1;
                          setMemoryMoves(nextMoves);
                          setTotalAnswered(nextMoves);
                          if (memoryDeck[a].pairId === memoryDeck[b].pairId) {
                            const nextSolved = [...memorySolvedIds, memoryDeck[a].pairId];
                            const nextScore = score + 20;
                            const nextCor = correctCount + 1;
                            setMemorySolvedIds(nextSolved);
                            setScore(nextScore);
                            setCorrectCount(nextCor);
                            setFlippedIndices([]);
                            if (nextSolved.length >= 6) {
                              void completeGame(nextScore, nextCor, nextMoves);
                            }
                          } else {
                            scheduleTimeout(() => setFlippedIndices([]), 650);
                          }
                        }
                      }}
                      className={`flex h-20 flex-col items-center justify-center rounded-xl border text-2xl font-semibold transition-colors ${
                        isSolved
                          ? 'border-[#1F7A54]/35 bg-[#ECFDF5] text-[#1F7A54] dark:border-[#4FD19B]/35 dark:bg-[#4FD19B]/15 dark:text-[#4FD19B]'
                          : isFlipped
                            ? 'border-[#254E8A] bg-white text-slate-900 dark:border-[#6EA3F2] dark:bg-[#1A2232] dark:text-slate-50'
                            : 'border-slate-200 bg-slate-50 text-slate-400 hover:border-[#254E8A] hover:bg-[#EFF5FF] dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-500 dark:hover:border-[#6EA3F2]'
                      }`}
                    >
                      {isFlipped ? (
                        <>
                          <span lang="ja">{card.label}</span>
                          <span className="text-[10px] font-normal opacity-75">
                            {card.script === 'hiragana'
                              ? tr(locale, 'Hira', '히라', 'Hira')
                              : tr(locale, 'Kata', '가타', 'Kata')}
                          </span>
                        </>
                      ) : (
                        <span className="text-base">?</span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* MECHANIC 4: WORD FORGE */}
          {activeMeta.mechanic === 'word_forge' && forgeWords[forgeIdx] && (
            <div className="space-y-5">
              <div className="text-center">
                <p className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  {forgeIdx + 1} / {forgeWords.length}
                </p>
                <p className="mt-2 font-sans text-2xl font-bold text-[#254E8A] dark:text-[#6EA3F2]">
                  {forgeWords[forgeIdx].word.romaji}
                </p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  {formatMeaning(forgeWords[forgeIdx].word.meaning, state.settings.translationDisplay, locale) ??
                    pickLocalized(locale, forgeWords[forgeIdx].word.meaning)}
                </p>
              </div>

              <div className="flex min-h-[56px] flex-wrap items-center justify-center gap-2 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-3 dark:border-slate-700 dark:bg-[#1A2232]">
                {forgePicked.map((tIdx, oIdx) => (
                  <button
                    key={`${tIdx}-${oIdx}`}
                    type="button"
                    lang="ja"
                    disabled={Boolean(feedback)}
                    onClick={() => setForgePicked((prev) => prev.filter((_, i) => i !== oIdx))}
                    className="rounded-xl bg-[#254E8A] px-3.5 py-1.5 text-xl text-white disabled:opacity-60 dark:bg-[#6EA3F2] dark:text-[#0B0F17]"
                  >
                    {forgeWords[forgeIdx].tiles[tIdx]}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap justify-center gap-2">
                {forgeWords[forgeIdx].tiles.map((tile, idx) => (
                  <button
                    key={`${tile}-${idx}`}
                    type="button"
                    lang="ja"
                    disabled={Boolean(feedback) || forgePicked.includes(idx)}
                    onClick={() => setForgePicked((prev) => [...prev, idx])}
                    className="min-w-[52px] rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xl font-medium text-slate-900 transition-colors hover:border-[#254E8A] hover:bg-[#EFF5FF] disabled:opacity-30 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-50 dark:hover:border-[#6EA3F2]"
                  >
                    {tile}
                  </button>
                ))}
              </div>

              <div className="flex justify-center gap-3">
                <button
                  type="button"
                  disabled={Boolean(feedback)}
                  onClick={() => setForgePicked([])}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 disabled:opacity-40 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  {t(locale, 'common.clear')}
                </button>
                <button
                  type="button"
                  disabled={Boolean(feedback) || forgePicked.length === 0}
                  onClick={() => {
                    if (feedback) return;
                    const item = forgeWords[forgeIdx];
                    const built = forgePicked.map((i) => item.tiles[i]).join('');
                    const ok = built === item.word.kana;
                    const nextScore = score + (ok ? 20 : 0);
                    const nextCor = correctCount + (ok ? 1 : 0);
                    const nextTot = totalAnswered + 1;
                    setScore(nextScore);
                    setCorrectCount(nextCor);
                    setTotalAnswered(nextTot);
                    setFeedback({ ok, answer: item.word.kana });
                    scheduleTimeout(() => {
                      setFeedback(null);
                      setForgePicked([]);
                      if (forgeIdx + 1 >= forgeWords.length) {
                        void completeGame(nextScore, nextCor, nextTot);
                      } else {
                        setForgeIdx((i) => i + 1);
                      }
                    }, 650);
                  }}
                  className="rounded-xl bg-[#254E8A] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1D3F73] disabled:opacity-40 dark:bg-[#6EA3F2] dark:text-[#0B0F17]"
                >
                  {t(locale, 'session.check')}
                </button>
              </div>

              {feedback && (
                <p className={`text-center text-xs font-semibold ${feedback.ok ? 'text-[#1F7A54] dark:text-[#4FD19B]' : 'text-[#D14334] dark:text-[#F27B6D]'}`}>
                  {feedback.ok ? '✓' : `${tr(locale, 'Answer', '정답', 'Antwort')}: ${feedback.answer}`}
                </p>
              )}
            </div>
          )}

          {/* MECHANIC 5: KANA HUNT (4x4 VISUAL SCANNING) */}
          {activeMeta.mechanic === 'hunt' && huntRounds[huntIdx] && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                  {tr(locale, 'Find all 4 instances of: ', '모두 찾으세요: ', 'Finde alle 4 Vorkommen von: ')}
                  <span lang="ja" className="text-2xl text-[#254E8A] dark:text-[#6EA3F2]">
                    {huntRounds[huntIdx].target.char}
                  </span>{' '}
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    ({huntRounds[huntIdx].target.romaji})
                  </span>
                </p>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  {huntIdx + 1} / {huntRounds.length}
                </span>
              </div>

              <div className="grid grid-cols-4 gap-2.5">
                {(() => {
                  const round = huntRounds[huntIdx];
                  const roundSolved =
                    huntClicked.filter((ci) => round.grid[ci]?.id === round.target.id).length >= 4;
                  return round.grid.map((cell, idx) => {
                    const clicked = huntClicked.includes(idx);
                    const isTarget = cell.id === round.target.id;
                    return (
                      <button
                        key={`${cell.id}-${idx}`}
                        type="button"
                        disabled={clicked || roundSolved}
                        onClick={() => {
                          if (clicked || roundSolved) return;
                          const nextClicked = [...huntClicked, idx];
                          setHuntClicked(nextClicked);
                          const nextTot = totalAnswered + 1;
                          setTotalAnswered(nextTot);
                          const nextCor = correctCount + (isTarget ? 1 : 0);
                          const nextScore = score + (isTarget ? 10 : 0);
                          setCorrectCount(nextCor);
                          setScore(nextScore);

                          const foundTargets = nextClicked.filter(
                            (ci) => round.grid[ci].id === round.target.id
                          ).length;
                          if (foundTargets >= 4) {
                            scheduleTimeout(() => {
                              setHuntClicked([]);
                              if (huntIdx + 1 >= huntRounds.length) {
                                void completeGame(nextScore, nextCor, nextTot);
                              } else {
                                setHuntIdx((i) => i + 1);
                              }
                            }, 450);
                          }
                        }}
                        className={`flex h-16 items-center justify-center rounded-xl border text-2xl font-medium transition-colors ${
                          clicked
                            ? isTarget
                              ? 'border-[#1F7A54] bg-[#ECFDF5] text-[#1F7A54] dark:border-[#4FD19B] dark:bg-[#4FD19B]/15 dark:text-[#4FD19B]'
                              : 'border-[#D14334] bg-[#FEF2F2] text-[#D14334] opacity-50 dark:border-[#F27B6D] dark:bg-[#F27B6D]/15 dark:text-[#F27B6D]'
                            : 'border-slate-200 bg-white text-slate-900 hover:border-[#254E8A] hover:bg-[#EFF5FF] disabled:opacity-60 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-50 dark:hover:border-[#6EA3F2]'
                        }`}
                      >
                        <span lang="ja">{cell.char}</span>
                      </button>
                    );
                  });
                })()}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
