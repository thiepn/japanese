import React, { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Languages, Layers, Sparkles } from 'lucide-react';
import {
  localizeDifficulty,
  localizeGrammarTag,
  localizeRegister,
  localizeTopic,
} from '../data/bilingualGlossary';
import { getSentenceTranslation } from '../data/sentences';
import { useLocale, useLocalePack } from '../contexts/LocaleContext';
import { SentenceItem, UiLanguage } from '../types/curriculum';
import { getLanguageBridgeName, getNativeLanguageName, t3 } from '../utils/i18n';
import {
  analyzeSentenceBreakdown,
  getSentenceLanguageBridge,
  localizeParticleGuide,
} from '../utils/linguistics';
import { FuriganaText } from './FuriganaText';
import { ContextualLexicalPanel } from '../convergence/ContextualLexicalLookup';

interface SentenceLabPanelProps {
  sentence: SentenceItem;
  showFurigana: boolean;
  uiLanguage?: UiLanguage;
  defaultKoreanOpen?: boolean;
  onInspectToken?: (text: string, reading?: string) => void;
  onOpenUnitGrammar?: (unitId: string) => void;
}

type LabLayer =
  | 'surface'
  | 'lexical'
  | 'grammar'
  | 'structure'
  | 'meaning'
  | 'comparative'
  | 'transform';

interface ConstrainedTransformResult {
  supported: boolean;
  label: string;
  transformedJa?: string;
  note: string;
}

const PAST_TIME_WORDS = ['昨日', 'きのう', '先週', '先月', '去年', 'さっき', '昔'];

/**
 * Constrained deterministic sentence transformation helper.
 * Explicitly refuses unsafe temporal/voice fabrications rather than inventing unnatural Japanese.
 */
function computeConstrainedTransforms(
  sentence: SentenceItem,
  lang: UiLanguage
): ConstrainedTransformResult[] {
  const ja = sentence.japanese.trim();
  const hasPastAdverb = PAST_TIME_WORDS.some((w) => ja.includes(w));
  const results: ConstrainedTransformResult[] = [];

  if (ja.endsWith('ます。')) {
    results.push({
      supported: true,
      label: t3(
        lang,
        'Polite Negative (〜ません)',
        '정중 부정형 (〜ません)',
        'Höfliche Verneinung (〜ません)'
      ),
      transformedJa: ja.replace(/ます。$/, 'ません。'),
      note: t3(
        lang,
        'Flips the polite non-past predicate polarity while preserving all particles and topic framing.',
        '조사와 화제 틀은 그대로 유지하면서 정중 비과거 서술어의 극성만 부정으로 전환합니다.',
        'Kehrt die Polarität des höflichen Nicht-Vergangenheitsprädikats um, während Partikeln und Thema unverändert bleiben.'
      ),
    });
    results.push({
      supported: true,
      label: t3(lang, 'Polite Past (〜ました)', '정중 과거형 (〜ました)', 'Höfliche Vergangenheit (〜ました)'),
      transformedJa: ja.replace(/ます。$/, 'ました。'),
      note: t3(
        lang,
        'Shifts non-past polite ます into completed past ました.',
        '비과거 정중형 ます를 완료된 과거형 ました로 전환합니다.',
        'Wandelt das höfliche Nicht-Vergangenheits-ます in die abgeschlossene Vergangenheit ました um.'
      ),
    });
  } else if (ja.endsWith('ました。')) {
    results.push({
      supported: true,
      label: t3(
        lang,
        'Polite Negative Past (〜ませんでした)',
        '정중 과거 부정형 (〜ませんでした)',
        'Höfliche verneinte Vergangenheit (〜ませんでした)'
      ),
      transformedJa: ja.replace(/ました。$/, 'ませんでした。'),
      note: t3(
        lang,
        'Negates the completed polite past predicate.',
        '완료된 정중 과거 서술어를 부정형으로 전환합니다.',
        'Verneint das abgeschlossene höfliche Vergangenheitsprädikat.'
      ),
    });
    if (hasPastAdverb) {
      results.push({
        supported: false,
        label: t3(
          lang,
          'Non-Past Shift (Blocked for Temporal Consistency)',
          '비과거 전환 (시제 일관성 보호로 차단됨)',
          'Wechsel ins Präsens/Futur (Zeitkonsistenz geschützt)'
        ),
        note: t3(
          lang,
          'Contains a past time adverb (e.g. 昨日/先週). Mechanically shifting to non-past would produce a temporal mismatch — edit the time expression first.',
          '과거 시간 부사(예: 昨日·先週)가 포함되어 있습니다. 기계적으로 비과거로 바꾸면 시제 모순이 생기므로 먼저 시간 표현을 수정해야 합니다.',
          'Enthält ein Vergangenheitsadverb (z. B. 昨日/先週). Ein mechanischer Tempuswechsel würde einen Zeitwiderspruch erzeugen — passe zuerst die Zeitangabe an.'
        ),
      });
    } else {
      results.push({
        supported: true,
        label: t3(
          lang,
          'Polite Non-Past (〜ます)',
          '정중 비과거형 (〜ます)',
          'Höfliche Nicht-Vergangenheit (〜ます)'
        ),
        transformedJa: ja.replace(/ました。$/, 'ます。'),
        note: t3(
          lang,
          'Converts completed past into habitual or future non-past.',
          '완료된 과거 서술어를 습관·미래의 비과거형으로 전환합니다.',
          'Überführt die abgeschlossene Vergangenheit in die gewohnheitsmäßige oder zukünftige Nicht-Vergangenheit.'
        ),
      });
    }
  } else if (ja.endsWith('です。') && !ja.endsWith('ではありません。') && !ja.endsWith('じゃないです。')) {
    results.push({
      supported: true,
      label: t3(
        lang,
        'Polite Negative Copula (〜ではありません)',
        '정중 부정 계사 (〜ではありません)',
        'Höfliche verneinte Kopula (〜ではありません)'
      ),
      transformedJa: ja.replace(/です。$/, 'ではありません。'),
      note: t3(
        lang,
        'Formal polite negation for noun/な-adjective copula predicates (note: い-adjectives require くありません instead).',
        '명사·な형용사 계사 서술어의 격식 정중 부정형입니다(참고: い형용사는 〜くありません 형태를 씁니다).',
        'Förmlich-höfliche Verneinung für Nomen und な-Adjektive (Hinweis: い-Adjektive verwenden stattdessen 〜くありません).'
      ),
    });
    results.push({
      supported: true,
      label: t3(lang, 'Polite Question (〜ですか)', '정중 의문형 (〜ですか)', 'Höfliche Frage (〜ですか)'),
      transformedJa: ja.replace(/です。$/, 'ですか。'),
      note: t3(
        lang,
        'Adds question particle か while retaining polite register.',
        '정중체를 유지하면서 의문 종조사 か를 결합합니다.',
        'Fügt die Fragepartikel か hinzu und behält das höfliche Register bei.'
      ),
    });
  } else {
    results.push({
      supported: false,
      label: t3(
        lang,
        'Automatic Register / Voice Shift Unavailable',
        '자동 문체·태 전환 미지원',
        'Automatische Register-/Diathese-Umwandlung nicht verfügbar'
      ),
      note: t3(
        lang,
        'This sentence uses a complex, literary, or multi-clause predicate where mechanical ending swaps risk altering participant roles or nuance. Study its authored structure in the Grammar Academy.',
        '복문·문어체 또는 다중 절 구조를 포함한 문장이므로 기계적 어미 교체 시 행위자 관계나 뉘앙스가 왜곡될 수 있습니다. 문법 아카데미에서 원문 구조를 학습하세요.',
        'Dieser Satz enthält ein komplexes, schriftsprachliches oder mehrteiliges Prädikat, bei dem ein mechanischer Endungstausch Rollen oder Nuancen verfälschen würde. Lerne die Struktur direkt in der Grammatik-Akademie.'
      ),
    });
  }

  return results;
}

export const SentenceLabPanel: React.FC<SentenceLabPanelProps> = ({
  sentence,
  showFurigana,
  uiLanguage = 'en',
  defaultKoreanOpen = false,
  onInspectToken,
  onOpenUnitGrammar,
}) => {
  const [activeLayer, setActiveLayer] = useState<LabLayer>(
    defaultKoreanOpen ? 'comparative' : 'lexical'
  );
  const [selectedToken, setSelectedToken] = useState<{ surface: string; reading?: string } | null>(
    null
  );
  const { comparisonLang, version } = useLocale();
  useLocalePack('sentences');

  const bridgeName = getLanguageBridgeName(uiLanguage);
  const breakdown = useMemo(() => analyzeSentenceBreakdown(sentence), [sentence]);
  const languageBridgeText = useMemo(
    () => getSentenceLanguageBridge(sentence, uiLanguage),
    [sentence, uiLanguage, version]
  );
  const transforms = useMemo(
    () => computeConstrainedTransforms(sentence, uiLanguage),
    [sentence, uiLanguage]
  );

  const primaryTranslation = getSentenceTranslation(sentence, uiLanguage);
  const comparisonTranslation = comparisonLang
    ? getSentenceTranslation(sentence, comparisonLang)
    : null;

  const layers: Array<{ id: LabLayer; label: string }> = [
    { id: 'surface', label: t3(uiLanguage, 'Surface', '표면·읽기', 'Oberfläche') },
    { id: 'lexical', label: t3(uiLanguage, 'Lexical', '어휘 분해', 'Wörter') },
    { id: 'grammar', label: t3(uiLanguage, 'Grammar', '문법·조사', 'Grammatik') },
    { id: 'structure', label: t3(uiLanguage, 'Structure', '문장 구조', 'Satzbau') },
    { id: 'meaning', label: t3(uiLanguage, 'Meaning', '의미', 'Bedeutung') },
    {
      id: 'comparative',
      label: t3(uiLanguage, 'EN–JP Bridge', '한국어 비교', 'DE–JP-Brücke'),
    },
    { id: 'transform', label: t3(uiLanguage, 'Transform', '문형 변환', 'Umformung') },
  ];

  return (
    <div className="rounded-xl border border-[#DFD6C7] dark:border-slate-800 bg-[#FCFBF7]/90 dark:bg-slate-900/80 p-3.5 space-y-3 text-left">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-stone-500 dark:text-slate-400">
          <Layers className="w-3.5 h-3.5 text-[#C83E2B]" />
          <span>
            {t3(
              uiLanguage,
              'Sentence Laboratory · 7 Progressive Layers',
              '문장 분석실 · 7단계 심층 층위',
              'Satzlabor · 7 Analyseebenen'
            )}
          </span>
        </div>
        {onOpenUnitGrammar && (
          <button
            type="button"
            onClick={() => onOpenUnitGrammar(sentence.unitId)}
            className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#C83E2B] dark:text-rose-400 hover:underline cursor-pointer"
          >
            <BookOpen className="w-3 h-3" />
            <span>{t3(uiLanguage, 'Open Grammar Lesson', '문법 강의 열기', 'Grammatiklektion öffnen')}</span>
          </button>
        )}
      </div>

      {/* Layer Switcher */}
      <div
        className="flex flex-wrap gap-1"
        role="tablist"
        aria-label={t3(uiLanguage, 'Sentence laboratory layers', '문장 분석실 단계 탭', 'Satzlabor-Ebenen')}
      >
        {layers.map((l) => (
          <button
            key={l.id}
            type="button"
            role="tab"
            aria-selected={activeLayer === l.id}
            onClick={() => setActiveLayer(l.id)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
              activeLayer === l.id
                ? 'bg-[#C83E2B] text-white'
                : 'bg-[#F3ECE0] dark:bg-slate-800 text-stone-700 dark:text-slate-300 hover:bg-[#E7DEC8]'
            }`}
          >
            {l.label}
          </button>
        ))}
      </div>

      {/* Layer Content */}
      {activeLayer === 'surface' && (
        <div className="space-y-1.5 text-xs">
          <div lang="ja" className="font-jp text-lg text-stone-900 dark:text-white leading-relaxed">
            <FuriganaText
              segments={sentence.segments}
              showFurigana={showFurigana}
              highlightParticles={true}
            />
          </div>
          <div className="font-jp text-stone-500 dark:text-slate-400">
            {t3(uiLanguage, 'Contextual Kana:', '문맥 가나 읽기:', 'Kontext-Kana:')}{' '}
            {sentence.readingKana}
          </div>
          <div className="text-stone-500 dark:text-slate-400">
            {t3(uiLanguage, 'Course:', '코스:', 'Kurs:')} {sentence.level} ·{' '}
            {t3(uiLanguage, 'Register:', '문체:', 'Register:')}{' '}
            {localizeRegister(sentence.register || 'polite', uiLanguage)} ·{' '}
            {t3(uiLanguage, 'Role:', '역할:', 'Rolle:')}{' '}
            {sentence.isAnchor === false
              ? t3(uiLanguage, 'Reinforcement Example', '강화 예문', 'Vertiefungsbeispiel')
              : t3(uiLanguage, 'Essential Anchor', '핵심 기준 문장', 'Zentraler Ankersatz')}
          </div>
        </div>
      )}

      {activeLayer === 'lexical' && (
        <div className="space-y-2">
          <div className="text-[11px] text-stone-500 dark:text-slate-400">
            {t3(
              uiLanguage,
              'Click any token chip to inspect kanji readings and particle roles:',
              '토큰 칩을 클릭하면 한자 읽기·뜻과 조사 역할을 바로 확인할 수 있습니다:',
              'Klicke auf ein Element, um Kanji-Lesungen und Partikelfunktionen anzusehen:'
            )}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {breakdown.tokens.map((tok, i) => (
              <button
                key={`${tok.surface}-${i}`}
                type="button"
                onClick={() => {
                  setSelectedToken({ surface: tok.surface, reading: tok.reading });
                  onInspectToken?.(tok.surface, tok.reading);
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-jp border transition-colors cursor-pointer ${
                  tok.kind === 'particle'
                    ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-[#C83E2B] dark:text-rose-300 font-bold'
                    : 'bg-white dark:bg-slate-950 border-[#DFD6C7] dark:border-slate-700 text-stone-800 dark:text-slate-200 hover:border-[#C83E2B]'
                }`}
              >
                <span>{tok.surface}</span>
                {tok.reading && tok.reading !== tok.surface && (
                  <span className="ml-1 text-[10px] opacity-70">({tok.reading})</span>
                )}
              </button>
            ))}
          </div>
          {selectedToken && (
            <ContextualLexicalPanel
              compact
              surface={selectedToken.surface}
              reading={selectedToken.reading}
              contextSentence={sentence.japanese}
              uiLanguage={uiLanguage}
              assistedDuringExercise={true}
              unitId={sentence.unitId}
            />
          )}
        </div>
      )}

      {activeLayer === 'grammar' && (
        <div className="space-y-2 text-xs text-stone-700 dark:text-slate-300">
          {breakdown.unitGrammarSummary.length > 0 && (
            <div>
              <strong>{t3(uiLanguage, 'Unit Focus:', '단원 핵심 문법:', 'Lektionsfokus:')}</strong>{' '}
              <span className="font-jp font-semibold text-stone-900 dark:text-white">
                {breakdown.unitGrammarSummary.join(' · ')}
              </span>
            </div>
          )}
          <div className="flex flex-wrap gap-1.5">
            {sentence.grammarTargetIds?.map((gid) => (
              <span
                key={gid}
                className="px-2 py-0.5 rounded bg-rose-50 dark:bg-rose-950/40 text-[#C83E2B] dark:text-rose-300 border border-rose-200 dark:border-rose-800 text-[11px] font-mono-tabular font-semibold"
              >
                {gid}
              </span>
            ))}
            {sentence.grammarTags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded bg-[#F3ECE0] dark:bg-slate-800 text-[11px] font-mono-tabular"
              >
                {localizeGrammarTag(tag, uiLanguage)}
              </span>
            ))}
          </div>
          {breakdown.particlesFound.length > 0 && (
            <div className="space-y-1 pt-1">
              {breakdown.particlesFound.map((p) => {
                const localized = localizeParticleGuide(p, uiLanguage);
                return (
                  <div key={p.particle}>
                    <span className="font-jp font-bold text-[#C83E2B] dark:text-rose-400">
                      {localized.particle}
                    </span>{' '}
                    — <strong>{localized.roleTitle}:</strong> {localized.explanation}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {activeLayer === 'structure' && (
        <div className="space-y-1.5 text-xs text-stone-700 dark:text-slate-300">
          <div className="font-semibold text-stone-900 dark:text-white">
            {t3(
              uiLanguage,
              'SOV Clause Flow & Modification Order',
              'SOV 어순 흐름 및 수식 구조',
              'SOV-Satzstellung & Modifikationsfolge'
            )}
          </div>
          <p>
            {uiLanguage === 'ko' ? (
              <>
                일본어는 한국어와 마찬가지로 화제와 수식어를 핵심 명사 앞에 두고 문장 끝에 주 서술어(
                <span className="font-jp font-semibold">
                  {breakdown.tokens[breakdown.tokens.length - 1]?.surface || '서술어'}
                </span>
                )가 옵니다. 문법 조사는 자신이 지배하는 구 바로 뒤에 후치사로 결합합니다.
              </>
            ) : uiLanguage === 'de' ? (
              <>
                Anders als im deutschen Hauptsatz (Verb-Zweit-Stellung) steht das Hauptprädikat im
                Japanischen immer am Satzende (
                <span className="font-jp font-semibold">
                  {breakdown.tokens[breakdown.tokens.length - 1]?.surface || 'Prädikat'}
                </span>
                ) — vergleichbar mit deutschen Nebensätzen. Partikeln folgen als Postpositionen
                direkt hinter der Phrase, deren Funktion sie markieren.
              </>
            ) : (
              <>
                Japanese places topic and modifiers before the head noun and concludes with the main
                predicate (
                <span className="font-jp font-semibold">
                  {breakdown.tokens[breakdown.tokens.length - 1]?.surface || 'predicate'}
                </span>
                ). Grammatical particles attach immediately to the right of the phrase they govern.
              </>
            )}
          </p>
          <div className="text-[11px] text-stone-500 dark:text-slate-400">
            {t3(uiLanguage, 'Topic tag:', '주제:', 'Thema:')} {localizeTopic(sentence.topic, uiLanguage)} ·{' '}
            {t3(uiLanguage, 'Difficulty tier:', '난이도:', 'Schwierigkeitsstufe:')}{' '}
            {localizeDifficulty(sentence.difficulty, uiLanguage)}
            {uiLanguage === 'en'
              ? sentence.situation
                ? ` · Context: ${sentence.situation}`
                : ''
              : sentence.register
                ? ` · ${t3(uiLanguage, 'Register:', '문체:', 'Register:')} ${localizeRegister(sentence.register, uiLanguage)}`
                : ''}
          </div>
        </div>
      )}

      {activeLayer === 'meaning' && (
        <div className="space-y-1.5 text-xs">
          <div lang={uiLanguage} className="text-sm font-semibold text-stone-900 dark:text-white">
            {primaryTranslation}
          </div>
          {comparisonLang && comparisonTranslation && comparisonTranslation !== primaryTranslation && (
            <div lang={comparisonLang} className="text-xs text-indigo-800 dark:text-indigo-300">
              <span className="font-semibold opacity-75 mr-1">
                {getNativeLanguageName(comparisonLang)}:
              </span>
              {comparisonTranslation}
            </div>
          )}
          <p className="text-stone-600 dark:text-slate-400">
            {breakdown.unitGrammarSummary.join(' · ') ||
              sentence.grammarTags.map((g) => localizeGrammarTag(g, uiLanguage)).join(' · ')}
          </p>
        </div>
      )}

      {activeLayer === 'comparative' && (
        <div className="p-3 rounded-lg bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800 space-y-1.5 text-xs text-indigo-950 dark:text-indigo-200">
          <div className="inline-flex items-center gap-1.5 font-bold">
            <Languages className="w-3.5 h-3.5" />
            <span>{bridgeName}</span>
          </div>
          <div lang={uiLanguage} className="font-semibold text-indigo-950 dark:text-white">
            {t3(
              uiLanguage,
              'Natural English:',
              '자연스러운 한국어역:',
              'Natürliches Deutsch:'
            )}{' '}
            {primaryTranslation}
          </div>
          <p>{languageBridgeText}</p>
          <div className="text-[11px] opacity-80">
            {t3(
              uiLanguage,
              'Note: Cross-linguistic comparisons highlight structural contrasts and traps — never assume 1:1 word or particle equivalence.',
              '참고: 구조적 유사성과 부정적 전이(간섭) 경계를 함께 제시합니다 — 조사를 1:1 기계적으로 치환하지 마세요.',
              'Hinweis: Sprachvergleiche verdeutlichen strukturelle Kontraste und typische Fehlerquellen — Partikeln und Kasus lassen sich nicht 1:1 ersetzen.'
            )}
          </div>
        </div>
      )}

      {activeLayer === 'transform' && (
        <div className="space-y-2 text-xs">
          <div className="inline-flex items-center gap-1 text-[11px] font-semibold text-stone-500 dark:text-slate-400">
            <Sparkles className="w-3 h-3 text-[#C83E2B]" />
            <span>
              {t3(
                uiLanguage,
                'Constrained Predicate Transformations (Safe Rules Only)',
                '제약 기반 서술어 문형 변환 (안전 규칙만 적용)',
                'Kontrollierte Prädikat-Umformungen (nur sichere Regeln)'
              )}
            </span>
          </div>
          {transforms.map((tr) => (
            <div
              key={tr.label}
              className={`p-2.5 rounded-lg border ${
                tr.supported
                  ? 'bg-white dark:bg-slate-950 border-[#DFD6C7] dark:border-slate-700'
                  : 'bg-amber-50/60 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800'
              }`}
            >
              <div className="font-semibold text-stone-900 dark:text-white flex items-center gap-1.5">
                <ArrowRight className="w-3 h-3 text-[#C83E2B]" />
                <span>{tr.label}</span>
              </div>
              {tr.transformedJa && (
                <div lang="ja" className="mt-1 font-jp text-sm font-bold text-[#C83E2B] dark:text-rose-400">
                  {tr.transformedJa}
                </div>
              )}
              <p className="mt-1 text-[11px] text-stone-600 dark:text-slate-400">{tr.note}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
