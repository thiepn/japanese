import { HIRAGANA_WORDS, KATAKANA_WORDS, MIXED_SCRIPT_READINGS, PRONUNCIATION_EXAMPLES } from '../data/corpus';
import { getLessonsForPath } from '../data/curriculum';
import { BASIC_HIRAGANA, BASIC_KATAKANA, KANA_BY_ID } from '../data/kanaInventory';
import type {
  ConfusionPairStat,
  ExerciseItem,
  JapaneseFontStyle,
  KanaIdentity,
  LearnerSettings,
  LessonDefinition,
  LessonProgressRecord,
  LocalizedText,
  MemoryTargetState,
  SessionPurpose,
} from '../domain/types';
import {
  buildAudioRecognitionExercise,
  buildIndependentRetrievalExercise,
  buildMoraCountExercise,
  buildRecognitionExercise,
  buildScriptCorrespondenceExercise,
  buildSoundToScriptExercise,
  buildWordConstructionExercise,
  buildWordReadingExercise,
  createSeededRng,
  shuffleSeeded,
} from './exerciseEngine';
import { isTargetDue, isTargetOverdue } from './fsrsEngine';

export interface DailyPlanRecommendation {
  dueCount: number;
  overdueCount: number;
  isBacklog: boolean;
  backlogMessage?: LocalizedText;
  recommendedNextLesson: LessonDefinition | null;
  topConfusionIds: string[];
  estimatedMinutes: number;
  headline: LocalizedText;
  subline: LocalizedText;
  primaryPurpose: SessionPurpose;
}

export function buildDailyRecommendation(params: {
  targets: MemoryTargetState[];
  lessonProgress: Record<string, LessonProgressRecord>;
  confusions: ConfusionPairStat[];
  settings: LearnerSettings;
  now: Date;
}): DailyPlanRecommendation {
  const { targets, lessonProgress, confusions, settings, now } = params;
  const activeTargets = targets.filter((t) => !t.suspended && (settings.includeHandwriting || t.skill !== 'handwriting'));
  const dueTargets = activeTargets.filter((t) => isTargetDue(t, now));
  const overdueTargets = activeTargets.filter((t) => isTargetOverdue(t, now));
  const isBacklog = overdueTargets.length >= 15 || dueTargets.length >= 25;

  const pathLessons = getLessonsForPath(settings.preferredPath);
  const recommendedNextLesson =
    pathLessons.find((l) => lessonProgress[l.id]?.status !== 'completed') ??
    pathLessons[pathLessons.length - 1] ??
    null;

  const topConfusionIds = confusions
    .filter((c) => !c.dismissed && c.errorCount >= 2 && c.errorCount > c.resolvedCount)
    .sort((a, b) => b.errorCount - a.errorCount)
    .slice(0, 4)
    .flatMap((c) => [c.expectedId, c.chosenId])
    .filter((v, i, a) => a.indexOf(v) === i);

  if (isBacklog) {
    return {
      dueCount: dueTargets.length,
      overdueCount: overdueTargets.length,
      isBacklog: true,
      backlogMessage: {
        en: `You have ${dueTargets.length} due reviews (${overdueTargets.length} overdue). Take a calm catch-up session first—we paused automatic new characters while keeping all your review dates intact.`,
        ko: `복습할 항목이 ${dueTargets.length}개(지연 ${overdueTargets.length}개) 쌓여 있습니다. 부담 없이 정리할 수 있는 캐치업 세션을 먼저 추천하며, 새 글자 자동 추가는 잠시 줄였습니다.`,
        de: `Du hast ${dueTargets.length} fällige Wiederholungen (${overdueTargets.length} überfällig). Starte entspannt mit einer Aufhol-Sitzung – neue Zeichen wurden vorübergehend pausiert, ohne deine Termine zu verändern.`,
      },
      recommendedNextLesson,
      topConfusionIds,
      estimatedMinutes: Math.min(settings.dailyGoalMinutes, 10),
      headline: {
        en: 'Calm Catch-Up Review',
        ko: '부담 없는 복습 정리',
        de: 'Entspannte Aufhol-Wiederholung',
      },
      subline: {
        en: `Focus on ${Math.min(15, dueTargets.length)} high-priority due items without penalty.`,
        ko: `우선순위가 높은 ${Math.min(15, dueTargets.length)}개 복습부터 차분하게 시작하세요.`,
        de: `Konzentriere dich ganz ohne Druck auf die ${Math.min(15, dueTargets.length)} wichtigsten fälligen Karten.`,
      },
      primaryPurpose: 'due_reviews',
    };
  }

  if (dueTargets.length > 0) {
    const est = Math.max(3, Math.min(settings.dailyGoalMinutes, Math.ceil(dueTargets.length * 0.45) + 2));
    return {
      dueCount: dueTargets.length,
      overdueCount: overdueTargets.length,
      isBacklog: false,
      recommendedNextLesson,
      topConfusionIds,
      estimatedMinutes: est,
      headline: {
        en: 'Smart Daily Practice',
        ko: '스마트 일일 학습',
        de: 'Smartes Tages-Training',
      },
      subline: {
        en: `${dueTargets.length} due review${dueTargets.length === 1 ? '' : 's'}${topConfusionIds.length > 0 ? ' + confusion drills' : ''}${recommendedNextLesson ? ` + ${recommendedNextLesson.title.en}` : ''}`,
        ko: `복습 ${dueTargets.length}개${topConfusionIds.length > 0 ? ' + 혼동 문자 보강' : ''}${recommendedNextLesson ? ` + ${recommendedNextLesson.title.ko}` : ''}`,
        de: `${dueTargets.length} fällige Wiederholung${dueTargets.length === 1 ? '' : 'en'}${topConfusionIds.length > 0 ? ' + Verwechslungsdrill' : ''}${recommendedNextLesson ? ` + ${recommendedNextLesson.title.de ?? recommendedNextLesson.title.en}` : ''}`,
      },
      primaryPurpose: 'smart_daily',
    };
  }

  if (recommendedNextLesson) {
    return {
      dueCount: 0,
      overdueCount: 0,
      isBacklog: false,
      recommendedNextLesson,
      topConfusionIds,
      estimatedMinutes: recommendedNextLesson.estimatedMinutes,
      headline: {
        en: `Continue: ${recommendedNextLesson.title.en}`,
        ko: `이어하기: ${recommendedNextLesson.title.ko}`,
        de: `Fortsetzen: ${recommendedNextLesson.title.de ?? recommendedNextLesson.title.en}`,
      },
      subline: recommendedNextLesson.objective,
      primaryPurpose: 'lesson',
    };
  }

  return {
    dueCount: 0,
    overdueCount: 0,
    isBacklog: false,
    recommendedNextLesson: null,
    topConfusionIds,
    estimatedMinutes: 5,
    headline: {
      en: 'Mixed Fluency & Reading Session',
      ko: '혼합 유창성 & 읽기 연습',
      de: 'Gemischte Lesefluss-Sitzung',
    },
    subline: {
      en: 'Keep kana recognition sharp across fonts and unfamiliar words.',
      ko: '다양한 폰트와 새 단어로 가나 읽기 감각을 유지하세요.',
      de: 'Halte deine Kana-Erkennung über verschiedene Schriftarten und neue Wörter hinweg scharf.',
    },
    primaryPurpose: 'reading',
  };
}

export interface PlannedSessionConfig {
  purpose: SessionPurpose;
  targets: MemoryTargetState[];
  confusions: ConfusionPairStat[];
  settings: LearnerSettings;
  audioAvailable: boolean;
  now: Date;
  seed?: number;
  customKanaIds?: string[];
  scriptFilter?: 'all' | 'hiragana' | 'katakana';
  maxItems?: number;
  fontPool?: JapaneseFontStyle[];
}

/**
 * Generates an ordered, leak-free adaptive exercise sequence respecting:
 * - Selected session purpose (does not hijack free practice with overdue reviews)
 * - Optional handwriting exclusion
 * - Audio availability exclusion
 * - Backlog intake reduction
 * - Anti-answer-leakage ordering
 */
export function buildAdaptiveSessionExercises(config: PlannedSessionConfig): ExerciseItem[] {
  const {
    purpose,
    targets,
    confusions,
    settings,
    audioAvailable,
    now,
    seed = Date.now() % 100000,
    customKanaIds,
    scriptFilter = 'all',
    maxItems,
    fontPool = ['sans', 'serif', 'brush'],
  } = config;

  const rng = createSeededRng(seed);
  const limit = maxItems ?? (purpose === 'short_practice' ? 6 : Math.min(20, Math.max(8, settings.reviewLimitPerSession)));
  const items: ExerciseItem[] = [];

  const eligibleTargets = targets.filter((t) => {
    if (t.suspended) return false;
    if (!settings.includeHandwriting && t.skill === 'handwriting') return false;
    if (!audioAvailable && t.skill === 'audio_discrimination') return false;
    const kana = KANA_BY_ID[t.kanaId];
    if (!kana) return false;
    if (scriptFilter !== 'all' && kana.script !== scriptFilter) return false;
    return true;
  });

  const dueTargets = eligibleTargets
    .filter((t) => isTargetDue(t, now))
    .sort((a, b) => new Date(a.card.dueAt).getTime() - new Date(b.card.dueAt).getTime());

  const makeExerciseForTarget = (target: MemoryTargetState, idx: number): ExerciseItem | null => {
    const kana = KANA_BY_ID[target.kanaId];
    if (!kana) return null;
    const font: JapaneseFontStyle =
      target.independentCorrectCount >= 2 ? fontPool[idx % fontPool.length] : 'sans';

    if (target.skill === 'character_to_sound') {
      return buildIndependentRetrievalExercise(kana, purpose, rng, font);
    }
    if (target.skill === 'sound_to_script') {
      return buildSoundToScriptExercise(kana, purpose, rng, 'multiple_choice');
    }
    if (target.skill === 'audio_discrimination' && audioAvailable) {
      return buildAudioRecognitionExercise(kana, purpose, rng);
    }
    return buildRecognitionExercise(kana, purpose, rng, font, target.incorrectCount > 0);
  };

  if (purpose === 'due_reviews') {
    for (let i = 0; i < Math.min(limit, dueTargets.length); i++) {
      const ex = makeExerciseForTarget(dueTargets[i], i);
      if (ex) items.push(ex);
    }
    return items;
  }

  if (purpose === 'weakness') {
    const customPool = customKanaIds?.length
      ? Array.from(new Set(customKanaIds))
          .map((id) => KANA_BY_ID[id])
          .filter((k): k is KanaIdentity => Boolean(k))
      : [];

    let pool: KanaIdentity[];
    if (customPool.length > 0) {
      pool = customPool;
    } else {
      const weakKanaIds = new Set<string>();
      for (const c of confusions.filter((x) => !x.dismissed && x.errorCount > x.resolvedCount)) {
        weakKanaIds.add(c.expectedId);
        weakKanaIds.add(c.chosenId);
      }
      for (const t of eligibleTargets.filter((x) => x.incorrectCount > 0)) {
        weakKanaIds.add(t.kanaId);
      }
      pool = Array.from(weakKanaIds)
        .map((id) => KANA_BY_ID[id])
        .filter((k): k is KanaIdentity => Boolean(k));
    }
    const fallback = pool.length > 0 ? pool : [KANA_BY_ID['kata:shi'], KANA_BY_ID['kata:tsu'], KANA_BY_ID['kata:so'], KANA_BY_ID['kata:n'], KANA_BY_ID['hira:nu'], KANA_BY_ID['hira:me']].filter(Boolean);
    for (let i = 0; i < Math.min(limit, fallback.length * 2); i++) {
      const k = fallback[i % fallback.length];
      items.push(
        i % 2 === 0
          ? buildRecognitionExercise(k, 'weak', rng, fontPool[i % fontPool.length], true)
          : buildIndependentRetrievalExercise(k, 'weak', rng, 'sans')
      );
    }
    return items.slice(0, limit);
  }

  if (purpose === 'listening') {
    if (!audioAvailable) return [];
    const ambiguousAudioIds = new Set(['hira:di', 'hira:du', 'kata:di', 'kata:du', 'hira:wo', 'kata:wo']);
    const pool = (customKanaIds?.length
      ? customKanaIds.map((id) => KANA_BY_ID[id]).filter((k): k is KanaIdentity => Boolean(k))
      : eligibleTargets.length >= 4
        ? eligibleTargets.map((t) => KANA_BY_ID[t.kanaId]).filter((k): k is KanaIdentity => Boolean(k))
        : scriptFilter === 'katakana'
          ? BASIC_KATAKANA
          : BASIC_HIRAGANA
    ).filter((k) => !ambiguousAudioIds.has(k.id));

    for (const k of shuffleSeeded(pool, rng).slice(0, limit)) {
      items.push(buildAudioRecognitionExercise(k, 'listen', rng));
    }
    return items;
  }

  if (purpose === 'reading') {
    const wordPool =
      scriptFilter === 'hiragana'
        ? HIRAGANA_WORDS
        : scriptFilter === 'katakana'
          ? KATAKANA_WORDS
          : [...MIXED_SCRIPT_READINGS, ...HIRAGANA_WORDS.slice(0, 40), ...KATAKANA_WORDS.slice(0, 40)];
    const shuffledWords = shuffleSeeded(wordPool, rng);
    for (let i = 0; i < Math.min(limit, shuffledWords.length); i++) {
      const w = shuffledWords[i];
      items.push(buildWordReadingExercise(w, 'read', rng, fontPool[i % fontPool.length], i % 2 === 1));
    }
    return items;
  }

  if (purpose === 'free_practice' || purpose === 'practice_no_schedule' || purpose === 'script_review') {
    const pool = customKanaIds?.length
      ? customKanaIds.map((id) => KANA_BY_ID[id]).filter((k): k is KanaIdentity => Boolean(k))
      : scriptFilter === 'katakana'
        ? BASIC_KATAKANA
        : scriptFilter === 'hiragana'
          ? BASIC_HIRAGANA
          : [...BASIC_HIRAGANA.slice(0, 20), ...BASIC_KATAKANA.slice(0, 20)];

    const selected = shuffleSeeded(pool, rng).slice(0, limit);
    selected.forEach((k, idx) => {
      const mode = idx % 3;
      if (mode === 0) items.push(buildRecognitionExercise(k, purpose, rng, fontPool[idx % fontPool.length], true));
      else if (mode === 1) items.push(buildIndependentRetrievalExercise(k, purpose, rng, 'sans'));
      else {
        const pair = buildScriptCorrespondenceExercise(k, purpose, rng);
        items.push(pair ?? buildSoundToScriptExercise(k, purpose, rng, 'multiple_choice'));
      }
    });
    return items;
  }

  // Smart Daily Practice or Short Practice
  // 1. Prioritize urgent due reviews (up to 70% of budget so variety remains unless backlog)
  const isBacklog = dueTargets.filter((t) => isTargetOverdue(t, now)).length >= 15;
  const dueBudget = isBacklog ? limit : Math.min(dueTargets.length, Math.ceil(limit * 0.65));
  const usedKanaInSession = new Set<string>();

  for (let i = 0; i < dueBudget; i++) {
    const t = dueTargets[i];
    if (usedKanaInSession.has(t.kanaId)) continue; // Reduce answer leakage within same session
    const ex = makeExerciseForTarget(t, i);
    if (ex) {
      items.push(ex);
      usedKanaInSession.add(t.kanaId);
    }
  }

  // 2. Add confusion remediation if budget allows
  if (items.length < limit) {
    const activeConf = confusions
      .filter((c) => !c.dismissed && c.errorCount >= 2 && c.errorCount > c.resolvedCount)
      .slice(0, 2);
    for (const c of activeConf) {
      const k = KANA_BY_ID[c.expectedId];
      if (k && !usedKanaInSession.has(k.id) && items.length < limit) {
        items.push(buildRecognitionExercise(k, 'smart_conf', rng, 'sans', true));
        usedKanaInSession.add(k.id);
      }
    }
  }

  // 3. Add contextual reading / mora / starter items if learner is brand new or has remaining budget
  if (items.length < limit && !isBacklog) {
    const remaining = limit - items.length;
    const starterPool =
      settings.preferredPath === 'katakana-first' ? BASIC_KATAKANA.slice(0, 10) : BASIC_HIRAGANA.slice(0, 10);
    const unseen = starterPool.filter((k) => !usedKanaInSession.has(k.id));
    for (const k of shuffleSeeded(unseen, rng).slice(0, Math.min(remaining, Math.max(2, settings.newItemsPerSession)))) {
      items.push(buildRecognitionExercise(k, 'smart_new', rng, 'sans', false));
      usedKanaInSession.add(k.id);
    }
  }

  if (items.length < limit) {
    const word = shuffleSeeded(HIRAGANA_WORDS.slice(0, 25), rng)[0];
    if (word) items.push(buildWordConstructionExercise(word, 'smart_word', rng));
  }
  if (items.length < limit) {
    const pron = shuffleSeeded(PRONUNCIATION_EXAMPLES.slice(0, 20), rng)[0];
    if (pron) items.push(buildMoraCountExercise(pron, 'smart_mora', rng));
  }

  return items.slice(0, limit);
}
