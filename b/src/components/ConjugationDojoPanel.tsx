import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Dumbbell,
  RefreshCw,
  Table2,
  Volume2,
  XCircle,
} from 'lucide-react';
import { useLocale } from '../contexts/LocaleContext';
import { MistakeEntry, PersistedAppState, UiLanguage } from '../types/curriculum';
import { playJapaneseChime, speakJapaneseSentence } from '../utils/audio';
import { getNativeLanguageName, t3 } from '../utils/i18n';
import {
  ADJECTIVE_FORM_LABELS,
  CONJUGATION_ADJECTIVE_BANK,
  CONJUGATION_VERB_BANK,
  ConjugationDrillQuestion,
  VERB_FORM_LABELS,
  VerbFormKey,
  conjugateAdjective,
  conjugateVerb,
  generateConjugationDrill,
  localizeAdjectiveFormMeta,
  localizeAdjectiveMeaning,
  localizeConjugationDrill,
  localizeVerbFormMeta,
  localizeVerbMeaning,
} from '../utils/conjugation';

interface ConjugationDojoPanelProps {
  appState: PersistedAppState;
  showKoreanBridge: boolean;
  onRecordAttempt: (correct: boolean) => void;
  onRecordMistake: (mistake: Omit<MistakeEntry, 'id' | 'timestamp' | 'resolved'>) => void;
}

export const ConjugationDojoPanel: React.FC<ConjugationDojoPanelProps> = ({
  appState,
  onRecordAttempt,
  onRecordMistake,
}) => {
  const lang: UiLanguage = appState.settings.uiLanguage || 'en';
  const { comparisonLang } = useLocale();
  const [subMode, setSubMode] = useState<'explorer' | 'dojo'>('explorer');
  const [wordCategory, setWordCategory] = useState<'verbs' | 'adjectives'>('verbs');
  const [selectedVerbId, setSelectedVerbId] = useState<string>(CONJUGATION_VERB_BANK[0].id);
  const [selectedAdjId, setSelectedAdjId] = useState<string>(CONJUGATION_ADJECTIVE_BANK[0].id);
  const [verbGroupFilter, setVerbGroupFilter] = useState<'all' | 'godan' | 'ichidan' | 'irregular'>('all');

  const [drillBand, setDrillBand] = useState<'ALL' | 'A1' | 'A2' | 'B1'>('ALL');
  const [drillSeed, setDrillSeed] = useState<number>(() => Math.floor(Date.now() % 10000));
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [sessionStreak, setSessionStreak] = useState<number>(0);

  const filteredVerbs = useMemo(
    () =>
      verbGroupFilter === 'all'
        ? CONJUGATION_VERB_BANK
        : CONJUGATION_VERB_BANK.filter((v) => v.group === verbGroupFilter),
    [verbGroupFilter]
  );

  const activeVerb = useMemo(
    () => filteredVerbs.find((v) => v.id === selectedVerbId) || filteredVerbs[0] || CONJUGATION_VERB_BANK[0],
    [filteredVerbs, selectedVerbId]
  );

  const activeAdjective = useMemo(
    () => CONJUGATION_ADJECTIVE_BANK.find((a) => a.id === selectedAdjId) || CONJUGATION_ADJECTIVE_BANK[0],
    [selectedAdjId]
  );

  const verbTable = useMemo(
    () => conjugateVerb(activeVerb.dictionary, activeVerb.group),
    [activeVerb]
  );
  const adjTable = useMemo(
    () => conjugateAdjective(activeAdjective.dictionary, activeAdjective.group),
    [activeAdjective]
  );

  const currentDrill: ConjugationDrillQuestion = useMemo(() => {
    const allowedFormKeys = (Object.keys(VERB_FORM_LABELS) as VerbFormKey[]).filter((k) => {
      if (k === 'dictionary') return false;
      if (drillBand === 'ALL') return true;
      return VERB_FORM_LABELS[k].minBand === drillBand;
    });
    const verbPool =
      drillBand === 'ALL'
        ? CONJUGATION_VERB_BANK
        : CONJUGATION_VERB_BANK.filter((v) => v.level.startsWith(drillBand));
    const safeVerbs = verbPool.length > 0 ? verbPool : CONJUGATION_VERB_BANK;
    const safeForms: VerbFormKey[] =
      allowedFormKeys.length > 0 ? allowedFormKeys : ['polite', 'teForm', 'negative', 'past'];
    const verb = safeVerbs[Math.abs(drillSeed) % safeVerbs.length];
    const form = safeForms[Math.abs(drillSeed * 7 + 3) % safeForms.length];
    return generateConjugationDrill(verb, form, drillSeed);
  }, [drillSeed, drillBand]);

  const localizedDrill = useMemo(
    () => localizeConjugationDrill(currentDrill, lang),
    [currentDrill, lang]
  );

  const activeVerbGroupLabel =
    activeVerb.group === 'godan'
      ? t3(lang, 'GODAN VERB', '5단 동사 (う동사)', 'GODAN-VERB (5-STUFEN)')
      : activeVerb.group === 'ichidan'
        ? t3(lang, 'ICHIDAN VERB', '1단 동사 (る동사)', 'ICHIDAN-VERB (1-STUFE)')
        : t3(lang, 'IRREGULAR VERB', '불규칙 동사', 'UNREGELMÄSSIGES VERB');

  const handleSpeak = (text: string) => {
    speakJapaneseSentence(
      text,
      appState.settings.audioSpeed,
      undefined,
      undefined,
      undefined,
      appState.settings.preferredVoiceURI
    );
  };

  const handleSelectOption = (option: string) => {
    if (selectedOption !== null) return;
    setSelectedOption(option);
    const isCorrect = option === currentDrill.correctAnswer;
    onRecordAttempt(isCorrect);
    if (isCorrect) {
      setSessionStreak((s) => s + 1);
      playJapaneseChime('correct', appState.settings.soundEffectsEnabled);
      handleSpeak(currentDrill.correctAnswer);
    } else {
      setSessionStreak(0);
      playJapaneseChime('again', appState.settings.soundEffectsEnabled);
      onRecordMistake({
        academy: 'conjugation',
        level: currentDrill.verb.level,
        sourceId: currentDrill.id,
        prompt: `${currentDrill.verb.dictionary} (${currentDrill.verb.reading}) → ${localizedDrill.targetLabel}`,
        userAnswer: option,
        expectedAnswer: currentDrill.correctAnswer,
        explanation: localizedDrill.explanation,
      });
    }
  };

  const handleNextDrill = () => {
    setSelectedOption(null);
    setDrillSeed((prev) => prev + 17);
  };

  const stats = appState.conjugationStats || { attempts: 0, correct: 0 };
  const accuracyPct = stats.attempts > 0 ? Math.round((stats.correct / stats.attempts) * 100) : 0;

  return (
    <section className="mt-6 space-y-5">
      {/* Mode Header */}
      <div className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-semibold text-[#C83E2B] dark:text-rose-400">
            {t3(
              lang,
              '活用表・活用道場 · Deterministic Japanese Conjugation Engine',
              '活用表・活用道場 · 일본어 활용 엔진',
              '活用表・活用道場 · Japanische Konjugations-Engine'
            )}
          </div>
          <h2 className="mt-1 font-display text-xl font-bold text-stone-900 dark:text-white">
            {t3(
              lang,
              'Conjugation Explorer & Interactive Dojo',
              '활용 탐색기 & 인터랙티브 활용 도장',
              'Konjugationstabellen & Interaktives Dojo'
            )}
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-stone-600 dark:text-slate-400">
            {t3(
              lang,
              'Inspect 14 inflections for 30 Godan, Ichidan, and Irregular verbs plus 10 forms for い/な adjectives, or sharpen speed in the 4-choice Dojo.',
              '5단·1단·불규칙 동사 30개의 14가지 활용형과 い/な형용사 10가지 활용을 탐색하거나 4지선다 도장에서 즉각 훈련하세요.',
              'Erkunde 14 Flexionsformen für 30 Godan-, Ichidan- und unregelmäßige Verben sowie 10 Formen für い-/な-Adjektive oder trainiere im 4-Optionen-Dojo.'
            )}
          </p>
        </div>

        <div className="flex flex-wrap min-w-0 max-w-full items-center p-1 bg-[#EFE9DC] dark:bg-slate-800 rounded-xl self-start md:self-center gap-1">
          <button
            type="button"
            onClick={() => setSubMode('explorer')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subMode === 'explorer'
                ? 'bg-[#FCFBF7] dark:bg-slate-900 text-stone-900 dark:text-white shadow-xs'
                : 'text-stone-600 dark:text-slate-400 hover:text-stone-900 dark:hover:text-white'
            }`}
          >
            <Table2 className="w-3.5 h-3.5" />
            <span>{t3(lang, 'Conjugation Explorer', '활용표 탐색기', 'Konjugationstabellen')}</span>
          </button>
          <button
            type="button"
            onClick={() => setSubMode('dojo')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subMode === 'dojo'
                ? 'bg-[#C83E2B] text-white shadow-xs'
                : 'text-stone-600 dark:text-slate-400 hover:text-stone-900 dark:hover:text-white'
            }`}
          >
            <Dumbbell className="w-3.5 h-3.5" />
            <span>{t3(lang, 'Conjugation Dojo', '활용 도장', 'Konjugations-Dojo')}</span>
          </button>
        </div>
      </div>

      {/* SUB-MODE 1: EXPLORER */}
      {subMode === 'explorer' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left Word Selector */}
          <div className="lg:col-span-4 bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-4 space-y-3">
            <div className="flex items-center gap-1.5 p-1 bg-[#EFE9DC] dark:bg-slate-800 rounded-xl">
              <button
                type="button"
                onClick={() => setWordCategory('verbs')}
                className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  wordCategory === 'verbs'
                    ? 'bg-[#FCFBF7] dark:bg-slate-900 text-stone-900 dark:text-white shadow-xs'
                    : 'text-stone-600 dark:text-slate-400'
                }`}
              >
                {t3(
                  lang,
                  `Verbs (${CONJUGATION_VERB_BANK.length})`,
                  `동사 (${CONJUGATION_VERB_BANK.length})`,
                  `Verben (${CONJUGATION_VERB_BANK.length})`
                )}
              </button>
              <button
                type="button"
                onClick={() => setWordCategory('adjectives')}
                className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  wordCategory === 'adjectives'
                    ? 'bg-[#FCFBF7] dark:bg-slate-900 text-stone-900 dark:text-white shadow-xs'
                    : 'text-stone-600 dark:text-slate-400'
                }`}
              >
                {t3(
                  lang,
                  `Adjectives (${CONJUGATION_ADJECTIVE_BANK.length})`,
                  `형용사 (${CONJUGATION_ADJECTIVE_BANK.length})`,
                  `Adjektive (${CONJUGATION_ADJECTIVE_BANK.length})`
                )}
              </button>
            </div>

            {wordCategory === 'verbs' && (
              <>
                <div className="flex flex-wrap gap-1.5">
                  {(['all', 'godan', 'ichidan', 'irregular'] as const).map((grp) => (
                    <button
                      key={grp}
                      type="button"
                      onClick={() => setVerbGroupFilter(grp)}
                      className={`px-2.5 py-1 text-[11px] font-semibold rounded-lg border transition-colors cursor-pointer ${
                        verbGroupFilter === grp
                          ? 'border-[#C83E2B] bg-[#C83E2B] text-white'
                          : 'border-[#DFD6C7] dark:border-slate-700 text-stone-600 dark:text-slate-300'
                      }`}
                    >
                      {grp === 'all'
                        ? t3(lang, 'All', '전체', 'Alle')
                        : grp === 'godan'
                          ? t3(lang, 'Godan (う)', '5단 (う)', 'Godan (う)')
                          : grp === 'ichidan'
                            ? t3(lang, 'Ichidan (る)', '1단 (る)', 'Ichidan (る)')
                            : t3(lang, 'Irregular', '불규칙', 'Unregelmäßig')}
                    </button>
                  ))}
                </div>

                <div className="space-y-1 max-h-[540px] overflow-y-auto pr-1">
                  {filteredVerbs.map((v) => {
                    const isSelected = v.id === activeVerb.id;
                    return (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => setSelectedVerbId(v.id)}
                        className={`w-full text-left px-3 py-2 rounded-xl flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#C83E2B] text-white'
                            : 'hover:bg-[#EFE9DC] dark:hover:bg-slate-800 text-stone-800 dark:text-slate-200'
                        }`}
                      >
                        <div>
                          <div className="font-jp text-sm font-bold">
                            {v.dictionary}{' '}
                            <span className={`text-xs font-normal ${isSelected ? 'text-rose-100' : 'text-stone-500 dark:text-slate-400'}`}>
                              ({v.reading})
                            </span>
                          </div>
                          <div className={`text-[11px] ${isSelected ? 'text-rose-100' : 'text-stone-500 dark:text-slate-400'}`}>
                            {localizeVerbMeaning(v, lang)}
                          </div>
                        </div>
                        <span className={`text-[10px] font-mono-tabular uppercase ${isSelected ? 'text-rose-100' : 'text-stone-400'}`}>
                          {v.level}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </>
            )}

            {wordCategory === 'adjectives' && (
              <div className="space-y-1">
                {CONJUGATION_ADJECTIVE_BANK.map((adj) => {
                  const isSelected = adj.id === activeAdjective.id;
                  return (
                    <button
                      key={adj.id}
                      type="button"
                      onClick={() => setSelectedAdjId(adj.id)}
                      className={`w-full text-left px-3 py-2.5 rounded-xl flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#C83E2B] text-white'
                          : 'hover:bg-[#EFE9DC] dark:hover:bg-slate-800 text-stone-800 dark:text-slate-200'
                      }`}
                    >
                      <div>
                        <div className="font-jp text-sm font-bold">
                          {adj.dictionary}{' '}
                          <span className={`text-xs font-normal ${isSelected ? 'text-rose-100' : 'text-stone-500 dark:text-slate-400'}`}>
                            ({adj.reading})
                          </span>
                        </div>
                        <div className={`text-[11px] ${isSelected ? 'text-rose-100' : 'text-stone-500 dark:text-slate-400'}`}>
                          {localizeAdjectiveMeaning(adj, lang)} ·{' '}
                          {adj.group === 'i_adj'
                            ? t3(lang, 'い-adjective', 'い형용사', 'い-Adjektiv')
                            : t3(lang, 'な-adjective', 'な형용사', 'な-Adjektiv')}
                        </div>
                      </div>
                      <span className={`text-[10px] font-mono-tabular ${isSelected ? 'text-rose-100' : 'text-stone-400'}`}>
                        {adj.level}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right Inflection Matrix */}
          <div className="lg:col-span-8 bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-6">
            {wordCategory === 'verbs' ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E6DEC8] dark:border-slate-800">
                  <div>
                    <div className="text-xs font-mono-tabular text-[#C83E2B] dark:text-rose-400 font-semibold">
                      {activeVerb.level} · {activeVerbGroupLabel}
                    </div>
                    <h3 className="mt-1 font-jp text-2xl font-bold text-stone-900 dark:text-white">
                      {activeVerb.dictionary}{' '}
                      <span className="text-base font-normal text-stone-500 dark:text-slate-400">
                        ({activeVerb.reading}) — {localizeVerbMeaning(activeVerb, lang)}
                      </span>
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleSpeak(activeVerb.dictionary)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#EFE9DC] dark:bg-slate-800 hover:bg-[#C83E2B] hover:text-white text-stone-800 dark:text-slate-200 text-xs font-semibold rounded-xl transition-colors cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>{t3(lang, 'Hear Base', '기본형 듣기', 'Grundform hören')}</span>
                  </button>
                </div>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(Object.keys(VERB_FORM_LABELS) as Array<keyof typeof VERB_FORM_LABELS>).map(
                    (formKey) => {
                      const meta = localizeVerbFormMeta(formKey, lang);
                      const formVal = verbTable[formKey];
                      return (
                        <div
                          key={formKey}
                          className="p-3.5 rounded-xl bg-[#F6F1E6]/80 dark:bg-slate-900 border border-[#E2D9C5] dark:border-slate-800 flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <div className="text-[11px] font-semibold text-stone-500 dark:text-slate-400">
                              {meta.label}{' '}
                              <span lang="ja" className="font-jp text-stone-400 dark:text-slate-500">
                                ({meta.jpLabel})
                              </span>
                            </div>
                            <div lang="ja" className="mt-0.5 font-jp text-base font-bold text-stone-900 dark:text-white">
                              {formVal}
                            </div>
                            <div className="text-[11px] text-stone-500 dark:text-slate-400">
                              {meta.usageHint}
                            </div>
                            {comparisonLang && (
                              <div lang={comparisonLang} className="mt-1 text-[11px] text-indigo-700 dark:text-indigo-300 font-medium">
                                {getNativeLanguageName(comparisonLang)}: {localizeVerbMeaning(activeVerb, comparisonLang)}
                              </div>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => handleSpeak(formVal)}
                            aria-label={t3(
                              lang,
                              `Pronounce ${formVal}`,
                              `${formVal} 발음 듣기`,
                              `${formVal} vorlesen`
                            )}
                            className="p-2 rounded-lg bg-[#FCFBF7] dark:bg-slate-800 border border-[#DFD6C7] dark:border-slate-700 text-stone-700 dark:text-slate-200 hover:bg-[#C83E2B] hover:text-white hover:border-[#C83E2B] transition-colors shrink-0 cursor-pointer"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      );
                    }
                  )}
                </div>
              </>
            ) : (
              <>
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E6DEC8] dark:border-slate-800">
                  <div>
                    <div className="text-xs font-mono-tabular text-[#C83E2B] dark:text-rose-400 font-semibold">
                      {activeAdjective.level} ·{' '}
                      {activeAdjective.group === 'i_adj'
                        ? t3(lang, 'い-ADJECTIVE', 'い형용사', 'い-ADJEKTIV')
                        : t3(lang, 'な-ADJECTIVE', 'な형용사', 'な-ADJEKTIV')}
                    </div>
                    <h3 className="mt-1 font-jp text-2xl font-bold text-stone-900 dark:text-white">
                      {activeAdjective.dictionary}{' '}
                      <span className="text-base font-normal text-stone-500 dark:text-slate-400">
                        ({activeAdjective.reading}) — {localizeAdjectiveMeaning(activeAdjective, lang)}
                      </span>
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleSpeak(activeAdjective.dictionary)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#EFE9DC] dark:bg-slate-800 hover:bg-[#C83E2B] hover:text-white text-stone-800 dark:text-slate-200 text-xs font-semibold rounded-xl transition-colors cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>{t3(lang, 'Hear Base', '기본형 듣기', 'Grundform hören')}</span>
                  </button>
                </div>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(Object.keys(ADJECTIVE_FORM_LABELS) as Array<keyof typeof ADJECTIVE_FORM_LABELS>).map(
                    (formKey) => {
                      const meta = localizeAdjectiveFormMeta(formKey, lang);
                      const formVal = adjTable[formKey];
                      return (
                        <div
                          key={formKey}
                          className="p-3.5 rounded-xl bg-[#F6F1E6]/80 dark:bg-slate-900 border border-[#E2D9C5] dark:border-slate-800 flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <div className="text-[11px] font-semibold text-stone-500 dark:text-slate-400">
                              {meta.label}{' '}
                              <span lang="ja" className="font-jp text-stone-400 dark:text-slate-500">
                                ({meta.jpLabel})
                              </span>
                            </div>
                            <div lang="ja" className="mt-0.5 font-jp text-base font-bold text-stone-900 dark:text-white">
                              {formVal}
                            </div>
                            <div className="text-[11px] text-stone-500 dark:text-slate-400">
                              {meta.usageHint}
                            </div>
                            {comparisonLang && (
                              <div lang={comparisonLang} className="mt-1 text-[11px] text-indigo-700 dark:text-indigo-300 font-medium">
                                {getNativeLanguageName(comparisonLang)}:{' '}
                                {localizeAdjectiveMeaning(activeAdjective, comparisonLang)}
                              </div>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => handleSpeak(formVal)}
                            aria-label={t3(
                              lang,
                              `Pronounce ${formVal}`,
                              `${formVal} 발음 듣기`,
                              `${formVal} vorlesen`
                            )}
                            className="p-2 rounded-lg bg-[#FCFBF7] dark:bg-slate-800 border border-[#DFD6C7] dark:border-slate-700 text-stone-700 dark:text-slate-200 hover:bg-[#C83E2B] hover:text-white hover:border-[#C83E2B] transition-colors shrink-0 cursor-pointer"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      );
                    }
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* SUB-MODE 2: INTERACTIVE CONJUGATION DOJO */}
      {subMode === 'dojo' && (
        <div className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-6 sm:p-8 max-w-3xl mx-auto space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E6DEC8] dark:border-slate-800">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-stone-500 dark:text-slate-400">
                {t3(lang, 'Drill Band:', '훈련 단계:', 'Übungsstufe:')}
              </span>
              {(['ALL', 'A1', 'A2', 'B1'] as const).map((band) => (
                <button
                  key={band}
                  type="button"
                  onClick={() => {
                    setDrillBand(band);
                    setSelectedOption(null);
                    setDrillSeed((s) => s + 11);
                  }}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                    drillBand === band
                      ? 'border-[#C83E2B] bg-[#C83E2B] text-white'
                      : 'border-[#DFD6C7] dark:border-slate-700 text-stone-600 dark:text-slate-300'
                  }`}
                >
                  {band === 'ALL' ? t3(lang, 'ALL', '전체', 'ALLE') : band}
                </button>
              ))}
            </div>

            <div className="text-xs font-mono-tabular text-stone-600 dark:text-slate-400">
              {t3(lang, 'Streak: ', '연속 정답: ', 'Serie: ')}
              <strong className="text-[#C83E2B] dark:text-rose-400">{sessionStreak}</strong>
              {' · '}
              {t3(lang, 'Lifetime: ', '누적: ', 'Gesamt: ')}
              <strong>{stats.correct}/{stats.attempts}</strong> ({accuracyPct}%)
            </div>
          </div>

          <div className="text-center space-y-2 py-2">
            <div className="text-xs font-mono-tabular text-stone-500 dark:text-slate-400">
              {currentDrill.verb.level} · {localizedDrill.groupLabel}
            </div>
            <div lang="ja" className="font-jp-serif text-3xl sm:text-4xl font-bold text-stone-900 dark:text-white">
              {currentDrill.verb.dictionary}
            </div>
            <div className="text-sm text-stone-500 dark:text-slate-400">
              ({currentDrill.verb.reading}) — “{localizeVerbMeaning(currentDrill.verb, lang)}”
              {comparisonLang &&
                ` · ${getNativeLanguageName(comparisonLang)}: ${localizeVerbMeaning(currentDrill.verb, comparisonLang)}`}
            </div>
            <div className="pt-2 text-base font-bold text-[#C83E2B] dark:text-rose-400">
              {t3(lang, 'Transform into: ', '변환 목표: ', 'Umformen in: ')}
              {localizedDrill.targetLabel}{' '}
              <span lang="ja" className="font-jp">({currentDrill.targetJpLabel})</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {currentDrill.options.map((opt: string) => {
              const isChosen = selectedOption === opt;
              const isCorrectOption = opt === currentDrill.correctAnswer;
              let btnStyle =
                'bg-[#F6F1E6] dark:bg-slate-900 border-[#DFD6C7] dark:border-slate-700 hover:border-[#C83E2B] text-stone-900 dark:text-white';
              if (selectedOption !== null) {
                if (isCorrectOption) {
                  btnStyle =
                    'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-900 dark:text-emerald-200';
                } else if (isChosen) {
                  btnStyle =
                    'bg-rose-50 dark:bg-rose-950/60 border-rose-500 text-rose-900 dark:text-rose-200';
                } else {
                  btnStyle =
                    'bg-[#F6F1E6]/40 dark:bg-slate-900/40 border-[#DFD6C7]/50 dark:border-slate-800 text-stone-400 dark:text-slate-500';
                }
              }

              return (
                <button
                  key={opt}
                  type="button"
                  disabled={selectedOption !== null}
                  onClick={() => handleSelectOption(opt)}
                  className={`p-4 rounded-xl border text-left font-jp text-lg font-bold transition-colors flex items-center justify-between gap-2 cursor-pointer disabled:cursor-default ${btnStyle}`}
                >
                  <span lang="ja">{opt}</span>
                  {selectedOption !== null && isCorrectOption && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  )}
                  {selectedOption !== null && isChosen && !isCorrectOption && (
                    <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {selectedOption !== null && (
            <div className="p-4 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#DFD6C7] dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-xs sm:text-sm text-stone-700 dark:text-slate-200">
                <div className="font-bold">
                  {selectedOption === currentDrill.correctAnswer
                    ? t3(lang, 'Correct inflection!', '정확한 활용입니다!', 'Richtige Beugung!')
                    : t3(
                        lang,
                        `Expected: ${currentDrill.correctAnswer} (logged to Mistake Notebook)`,
                        `정답: ${currentDrill.correctAnswer} (오답 노트에 기록됨)`,
                        `Erwartet: ${currentDrill.correctAnswer} (im Fehlerbuch gespeichert)`
                      )}
                </div>
                <p className="mt-1 text-xs text-stone-600 dark:text-slate-400">
                  {localizedDrill.explanation}
                </p>
              </div>
              <button
                type="button"
                onClick={handleNextDrill}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#C83E2B] hover:bg-[#B03221] text-white text-xs font-semibold rounded-xl transition-colors shrink-0 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>{t3(lang, 'Next Inflection', '다음 활용 문제', 'Nächste Form')}</span>
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
