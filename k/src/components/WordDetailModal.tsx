import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeftRight, Bookmark, EyeOff, Flag, GitBranch, Plus, Shuffle, X } from 'lucide-react';
import { useKotoba } from '../context/KotobaContext';
import {usageForLexeme} from '../data/collocationR115';
import { AudioButton } from './AudioButton';
import { contentService } from '../services/contentLoader';
import { getKnowledgeState } from '../engine/fsrsEngine';
import { toRomajiSafe } from '../engine/normalize';
import { conjugateLexeme, segmentMorae } from '../engine/deinflect';
import { TRANSITIVITY_PATTERN_META, findTransitivityPairForWord } from '../engine/transitivityPairs';
import { findIPlusOneSentences } from '../engine/vocabRetention';
import type { PersonalNoteCategory } from '../types/learner';

const RELATION_LABELS: Record<string, { en: string; ko: string }> = {
  'transitivity-pair': { en: 'Transitivity pair', ko: '자·타동사 짝' },
  'near-synonym': { en: 'Near synonym', ko: '유의어' },
  homophone: { en: 'Homophone', ko: '동음이의어' },
  'false-friend': { en: 'False friend', ko: '가짜 동계어' },
  'same-kanji-family': { en: 'Same kanji family', ko: '동일 한자 어족' },
  antonym: { en: 'Antonym', ko: '반의어' },
  'register-pair': { en: 'Register pair', ko: '문체·경어 대조' },
};

export const WordDetailModal: React.FC = () => {
  const {
    inspectedWordId,
    setInspectedWordId,
    setInspectedKanjiLiteral,
    openWordFamilyFor,
    getLexemeById,
    intelligence,
    memoryTargets,
    personalDecks,
    personalNotes,
    preferences,
    t,
    activateEntityForStudy,
    addItemToDeck,
    upsertPersonalNote,
    submitContentFlag,
    toggleIgnoreLexeme,
    launchStudy,
    addPersonalCorrection,
    removePersonalCorrection,
    openPracticeLab,
  } = useKotoba();

  const [noteText, setNoteText] = useState('');
  const [noteCategory, setNoteCategory] = useState<PersonalNoteCategory>('usage');
  const [noteMnemonic, setNoteMnemonic] = useState('');
  const [selectedDeckId, setSelectedDeckId] = useState(personalDecks[0]?.id || 'deck-inbox');
  const [flagOpen, setFlagOpen] = useState(false);
  const [flagDetails, setFlagDetails] = useState('');
  const [aliasInput, setAliasInput] = useState('');
  const [showParadigm, setShowParadigm] = useState(false);
  const [feedbackBanner, setFeedbackBanner] = useState<string | null>(null);

  const entry = inspectedWordId ? getLexemeById(inspectedWordId) : undefined;
  const existingNote = inspectedWordId ? personalNotes.find((n) => n.entityId === inspectedWordId) : undefined;

  useEffect(() => {
    setNoteText(existingNote?.note || '');
    setNoteCategory(existingNote?.category || 'usage');
    setNoteMnemonic(existingNote?.personalMnemonic || '');
    setFlagOpen(false);
    setFlagDetails('');
    setAliasInput('');
    setShowParadigm(false);
    setFeedbackBanner(null);
  }, [inspectedWordId, existingNote?.note, existingNote?.category, existingNote?.personalMnemonic]);

  const moraInfo = useMemo(() => (entry ? segmentMorae(entry.primaryReading) : null), [entry]);
  const paradigm = useMemo(
    () => (entry ? conjugateLexeme(entry.primaryForm, entry.primaryReading, entry.senses[entry.instructionSense??0]?.pos || []) : null),
    [entry]
  );
  const matchedPitchGroup = useMemo(() => {
    if (!entry || !intelligence) return null;
    return (
      intelligence.pitchContrasts.find(
        (g) => g.items.some((it) => it.lexemeId === entry.id || (it.form === entry.primaryForm && (it.reading || g.reading) === entry.primaryReading))
      ) || null
    );
  }, [entry, intelligence]);

  const transitivityMatch = useMemo(
    () => (entry ? findTransitivityPairForWord(entry.primaryForm, entry.primaryReading) : null),
    [entry]
  );

  const iPlusOneBySentence = useMemo(() => {
    if (!entry) return new Map<string, { isStrict: boolean; unknownCount: number }>();
    const hits = findIPlusOneSentences({
      vocabList: contentService.getAllLoadedVocab(),
      targets: memoryTargets,
      focusLexemeId: entry.id,
      maxResults: 6,
    });
    const m = new Map<string, { isStrict: boolean; unknownCount: number }>();
    for (const h of hits) {
      m.set(h.sentenceJa, { isStrict: h.isStrictIPlusOne, unknownCount: h.unknownCount });
    }
    return m;
  }, [entry, memoryTargets]);

  if (!inspectedWordId || !entry) return null;

  const primaryForm = entry.primaryForm;
  const primaryReading = entry.primaryReading;
  const targetsForWord = memoryTargets.filter((m) => m.entityId === inspectedWordId);
  const explanation=window.studyOptions?.read().explanation??preferences.uiLanguage;
  const isKo = preferences.uiLanguage === 'ko';
  const isIgnored = (preferences.ignoredLexemeIds || []).includes(inspectedWordId);

  const handleSaveNote = async () => {
    await upsertPersonalNote({
      entityId: inspectedWordId,
      entityType: 'lexeme',
      note: noteText,
      category: noteCategory,
      personalMnemonic: noteMnemonic.trim() || undefined,
      bookmarked: existingNote?.bookmarked ?? true,
      favorite: existingNote?.favorite ?? false,
      tags: existingNote?.tags ?? [],
      encounterContexts: existingNote?.encounterContexts ?? [],
      updatedAt: new Date().toISOString(),
    });
    setFeedbackBanner(isKo ? '개인 어휘 노트에 저장했습니다.' : 'Saved to Personal Lexical Notebook.');
  };

  const handleToggleBookmark = async () => {
    await upsertPersonalNote({
      entityId: inspectedWordId,
      entityType: 'lexeme',
      note: existingNote?.note ?? noteText,
      bookmarked: !(existingNote?.bookmarked ?? false),
      favorite: existingNote?.favorite ?? false,
      tags: existingNote?.tags ?? [],
      encounterContexts: existingNote?.encounterContexts ?? [],
      updatedAt: new Date().toISOString(),
    });
  };

  const handleAddToStudy = async () => {
    await activateEntityForStudy('lexeme', inspectedWordId);
    await addItemToDeck(selectedDeckId, inspectedWordId);
    setFeedbackBanner(isKo ? 'FSRS 학습 및 선택한 단어장에 추가했습니다.' : 'Added to FSRS study & selected deck.');
  };

  const handleSubmitFlag = async () => {
    if (!flagDetails.trim()) return;
    await submitContentFlag({
      entityId: inspectedWordId,
      entityType: 'lexeme',
      reason: 'learner-report',
      details: flagDetails.trim(),
    });
    setFlagOpen(false);
    setFlagDetails('');
    setFeedbackBanner(isKo ? '로컬 오류 신고함에 기록되었습니다.' : 'Recorded in local content issue log.');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      role="dialog" data-reference-detail="" data-reference-id={entry?.id ?? inspectedWordId}
      aria-modal="true"
      aria-label={primaryForm}
      onClick={() => setInspectedWordId(null)}
    >
      <div
        className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-[#E5E1D9] bg-white p-6 shadow-2xl dark:border-[#2C313E] dark:bg-[#1A1D24]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E5E1D9] pb-4 dark:border-[#2C313E]">
          <div>
            <div className="flex flex-wrap items-baseline gap-3">
              <h2 lang="ja" className="font-jp jp-scaled text-3xl font-bold text-[#1C1B19] dark:text-[#F2F0EC]">
                {primaryForm}
              </h2>
              <span lang="ja" className="font-jp text-lg text-[#5C5952] dark:text-[#A4A9B4]">
                {[primaryReading,...(entry.readingAlternatives??[])].join(' / ')}
              </span>
              {preferences.showRomaji && (
                <span className="font-mono-nums text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                  {toRomajiSafe(primaryReading)}
                </span>
              )}
            </div>
            <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
              <span>
                {entry.level
                  ? `CEFR ${entry.level}`
                  : entry.isReferencePromoted
                    ? `${t.dictionary.referenceBadge} (JMdict)`
                    : t.dictionary.referenceBadge}
              </span>
              {entry.jlptEstimate && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>Est. {entry.jlptEstimate}</span>
                </>
              )}
              {entry.verbClass && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{entry.verbClass}</span>
                </>
              )}
              {entry.transitivity && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{entry.transitivity}</span>
                </>
              )}
              {entry.register && entry.register !== 'neutral' && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{entry.register}</span>
                </>
              )}
              {entry.irregularReading && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#C83E2B] dark:text-[#E45A45]">
                    {isKo ? '숙자훈(전체 독음)' : 'Whole-word irregular reading'}
                  </span>
                </>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <AudioButton text={primaryForm} reading={primaryReading} size="sm" />
            <button
              type="button"
              onClick={handleToggleBookmark}
              aria-label={t.common.bookmark}
              className={`rounded-lg border p-2 transition-colors ${
                existingNote?.bookmarked
                  ? 'border-[#C83E2B] bg-[#C83E2B]/10 text-[#C83E2B]'
                  : 'border-[#E5E1D9] text-[#5C5952] hover:text-[#1C1B19] dark:border-[#2C313E] dark:text-[#A4A9B4]'
              }`}
            >
              <Bookmark className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setInspectedWordId(null)}
              aria-label={t.common.close}
              className="rounded-lg border border-[#E5E1D9] p-2 text-[#5C5952] hover:bg-[#F2EFEA] dark:border-[#2C313E] dark:text-[#A4A9B4] dark:hover:bg-[#222630]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {feedbackBanner && (
          <div className="mt-4 rounded-lg bg-[#2E7D5B]/12 px-3 py-2 text-xs font-medium text-[#2E7D5B] dark:text-[#4FB286]">
            {feedbackBanner}
          </div>
        )}

        {entry.grammarLinks?.map(id=><button type="button" className="mt-3 mr-2 rounded-lg border px-3 py-2 text-sm" key={id}
          onClick={()=>{setInspectedWordId(null);window.japaneseNavigate('/?module=bunshou&section=grammar&entity='+id)}}>
          {isKo?'관련 문법':preferences.uiLanguage==='de'?'Grammatik':'Related grammar'} · {id}
        </button>)}
        {/* Senses with honest Korean quality indicator */}
        <div className="mt-5 space-y-3">
          <h3 className="text-sm font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">{t.dictionary.sensesTitle}</h3>
          <ol className="space-y-2.5">
            {[...entry.senses].sort((a,b)=>Number(b.index===(entry.instructionSense??0))-Number(a.index===(entry.instructionSense??0))).map((s) => (
              <li key={s.index} className="rounded-lg bg-[#F9F8F6] p-3 dark:bg-[#222630]">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-sm font-medium text-[#1C1B19] dark:text-[#F2F0EC]">
                    {s.index===(entry.instructionSense??0)?(isKo?'학습 의미 · ':preferences.uiLanguage==='de'?'Lernbedeutung · ':'Course sense · '):''}{s.index+1}. {s.teachingForm && s.teachingForm+' · '}{explanation==='de' ? s.de || 'EN · '+s.en.join('; '):s.en.join('; ')}
                  </span>
                  <span className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">{s.pos.join(', ')}</span>
                </div>
                {explanation==='ko' && s.usageNoteKo && <p className="text-sm" lang="ko">{s.usageNoteKo}</p>}
                {explanation==='ko' && s.ko.length > 0 && (
                  <div className="mt-1 flex flex-wrap items-baseline justify-between gap-2">
                    <p lang="ko" className="font-ko text-sm text-[#27496D] dark:text-[#6B9FD4]">
                      {s.ko.join(', ')}
                    </p>
                    <span
                      className={`text-[11px] ${
                        s.koGradable === false
                          ? 'text-[#5C5952] dark:text-[#A4A9B4]'
                          : 'text-[#2E7D5B] dark:text-[#4EA87E]'
                      }`}
                    >
                      {s.koGradable === false
                        ? isKo
                          ? '참고용(미검증)'
                          : 'Reference only (unverified)'
                        : s.koQualityStatus === 'curated-override'
                          ? isKo
                            ? '큐레이션 검증'
                            : 'Curated'
                          : isKo
                            ? '학습용 번역'
                            : 'Course translation'}
                    </span>
                  </div>
                )}
              </li>
            ))}
          </ol>
          {entry.isReferencePromoted && (
            <p className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">
              {isKo
                ? 'JMdict 60,000어 참조 사전 항목입니다. 정규 ID 그대로 FSRS 학습·단어장 추가·바로 연습이 가능합니다.'
                : 'Promoted JMdict reference dictionary entry. You can study, practice, and schedule it directly under its canonical lexeme ID.'}
            </p>
          )}
        </div>

        {/* Hanja Bridge */}
        {preferences.hanjaBridgeEnabled && explanation==='ko' && entry.hanjaLink && (
          <div className="mt-5 rounded-lg border border-[#E5E1D9] bg-[#F9F8F6] p-4 dark:border-[#2C313E] dark:bg-[#222630]">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-[#27496D] dark:text-[#6B9FD4]">
                {t.dictionary.hanjaBridgeTitle}
              </h3>
              <span className="text-xs font-medium text-[#5C5952] dark:text-[#A4A9B4]">
                {entry.hanjaLink.relation}
              </span>
            </div>
            <p className="mt-1.5 text-sm font-medium text-[#1C1B19] dark:text-[#F2F0EC]">
              <span lang="ko" className="font-ko">{entry.hanjaLink.koreanWord}</span>{' '}
              {entry.hanjaLink.hanja && <span lang="ja" className="font-jp">({entry.hanjaLink.hanja})</span>}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#5C5952] dark:text-[#A4A9B4]">
              {isKo ? entry.hanjaLink.noteKo : entry.hanjaLink.noteEn}
            </p>
          </div>
        )}

        {/* Mora & Pronunciation Intelligence + Curated Tokyo Pitch Contrast (if attested) */}
        {moraInfo && moraInfo.moraCount > 0 && (
          <div className="mt-5 rounded-lg border border-[#E5E1D9] bg-[#F9F8F6] p-3.5 dark:border-[#2C313E] dark:bg-[#222630]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xs font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                {isKo ? '박자(모라) · 발음 구조' : 'Mora & Pronunciation Structure'}
              </h3>
              <span className="font-mono-nums text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                {moraInfo.moraCount} {isKo ? '모라' : 'morae'} · {moraInfo.morae.join(' · ')}
              </span>
            </div>
            {(isKo ? moraInfo.notesKo : moraInfo.notesEn).length > 0 && (
              <ul className="mt-1.5 space-y-0.5 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                {(isKo ? moraInfo.notesKo : moraInfo.notesEn).map((n, i) => (
                  <li key={i}>· {n}</li>
                ))}
              </ul>
            )}
            {matchedPitchGroup && (
              <div className="mt-2.5 border-t border-[#E5E1D9] pt-2.5 dark:border-[#2C313E]">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#C83E2B] dark:text-[#E86F5B]">
                    {isKo ? '큐레이션 도쿄 표준어 피치 대조' : 'Curated Standard Tokyo Pitch Contrast'}
                  </span>
                  <span className="text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
                    {matchedPitchGroup.items
                      .map((it) => `${it.form} (${it.patternType ?? it.pattern ?? 'heiban'}, ↓${it.dropAfterMora ?? it.accentDrop ?? 0})`)
                      .join(' · ')}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                  {isKo ? matchedPitchGroup.noteKo : matchedPitchGroup.noteEn}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Deterministic Inflection Paradigm Preview (Verbs & Adjectives) */}
        {paradigm && (
          <div className="mt-4 rounded-lg border border-[#E5E1D9] bg-white p-3.5 dark:border-[#2C313E] dark:bg-[#222630]">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                {isKo ? `활용 패러다임 (${paradigm.labelKo})` : `Inflection Paradigm (${paradigm.labelEn})`}
              </span>
              <button
                type="button"
                onClick={() => setShowParadigm((v) => !v)}
                className="text-xs font-medium text-[#27496D] hover:underline dark:text-[#6B9FD4]"
              >
                {showParadigm ? (isKo ? '접기' : 'Hide') : (isKo ? '활용표 펼치기' : 'Show Forms')}
              </button>
            </div>
            {showParadigm && (
              <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
                {paradigm.forms.map((f) => (
                  <div key={f.key} className="rounded bg-[#F9F8F6] px-2.5 py-1.5 text-xs dark:bg-[#1A1D24]">
                    <div className="text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
                      {isKo ? f.labelKo : f.labelEn}
                    </div>
                    <div lang="ja" className="font-jp font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                      {f.form}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Transitivity Verb-Pair Contrast Card (Intransitive が ↔ Transitive を) */}
        {transitivityMatch && (() => {
          const { pair, side } = transitivityMatch;
          const patternInfo = TRANSITIVITY_PATTERN_META[pair.pattern];
          const partnerSide = side === 'intransitive' ? pair.transitive : pair.intransitive;
          const partnerLexeme = contentService
            .getAllLoadedVocab()
            .find((v) => v.primaryForm === partnerSide.form || v.primaryReading === partnerSide.reading);
          return (
            <div
              data-testid="word-transitivity-card"
              className="mt-4 rounded-xl border border-[#E5E1D9] bg-[#F9F8F6] p-4 dark:border-[#2C313E] dark:bg-[#222630]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <ArrowLeftRight className="h-4 w-4 text-[#27496D] dark:text-[#6B9FD4]" aria-hidden="true" />
                  <h3 className="text-xs font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                    {isKo ? '자동사(が) ↔ 타동사(を) 짝 대조' : 'Intransitive (が) ↔ Transitive (を) Pair'}
                  </h3>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[11px] font-medium text-[#5C5952] dark:text-[#A4A9B4]">
                    {isKo ? patternInfo.labelKo : patternInfo.labelEn}
                  </span>
                  <button
                    type="button"
                    onClick={() => openPracticeLab('transitivity')}
                    className="text-xs font-semibold text-[#27496D] hover:underline dark:text-[#6B9FD4] whitespace-nowrap"
                  >
                    {isKo ? '자·타동사 훈련 →' : 'Drill Pairs →'}
                  </button>
                </div>
              </div>

              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                <div
                  className={`rounded-lg border p-3 ${
                    side === 'intransitive'
                      ? 'border-[#27496D] bg-white dark:border-[#6B9FD4] dark:bg-[#1A1D24]'
                      : 'border-[#E5E1D9] bg-white/80 dark:border-[#2C313E] dark:bg-[#1A1D24]/70'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-[#27496D] dark:text-[#6B9FD4]">
                      {isKo ? '자동사 · 〜が (저절로)' : 'Intransitive · 〜が (on its own)'}
                    </span>
                    {side !== 'intransitive' && partnerLexeme && (
                      <button
                        type="button"
                        onClick={() => setInspectedWordId(partnerLexeme.id)}
                        className="text-[11px] font-medium text-[#27496D] hover:underline dark:text-[#6B9FD4]"
                      >
                        {isKo ? '열기' : 'Inspect'}
                      </button>
                    )}
                  </div>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span lang="ja" className="font-jp text-lg font-bold text-[#1C1B19] dark:text-[#F2F0EC]">
                      {pair.intransitive.form}
                    </span>
                    <span lang="ja" className="font-jp text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                      {pair.intransitive.reading}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                    {isKo ? pair.intransitive.meaningKo : pair.intransitive.meaningEn}
                  </p>
                  <p lang="ja" className="font-jp mt-1.5 text-xs text-[#1C1B19] dark:text-[#F2F0EC]">
                    {pair.intransitive.exampleJa}
                  </p>
                </div>

                <div
                  className={`rounded-lg border p-3 ${
                    side === 'transitive'
                      ? 'border-[#C83E2B] bg-white dark:border-[#E56A57] dark:bg-[#1A1D24]'
                      : 'border-[#E5E1D9] bg-white/80 dark:border-[#2C313E] dark:bg-[#1A1D24]/70'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-[#C83E2B] dark:text-[#E56A57]">
                      {isKo ? '타동사 · 〜を (누군가가)' : 'Transitive · 〜を (agent acts)'}
                    </span>
                    {side !== 'transitive' && partnerLexeme && (
                      <button
                        type="button"
                        onClick={() => setInspectedWordId(partnerLexeme.id)}
                        className="text-[11px] font-medium text-[#27496D] hover:underline dark:text-[#6B9FD4]"
                      >
                        {isKo ? '열기' : 'Inspect'}
                      </button>
                    )}
                  </div>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span lang="ja" className="font-jp text-lg font-bold text-[#1C1B19] dark:text-[#F2F0EC]">
                      {pair.transitive.form}
                    </span>
                    <span lang="ja" className="font-jp text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                      {pair.transitive.reading}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                    {isKo ? pair.transitive.meaningKo : pair.transitive.meaningEn}
                  </p>
                  <p lang="ja" className="font-jp mt-1.5 text-xs text-[#1C1B19] dark:text-[#F2F0EC]">
                    {pair.transitive.exampleJa}
                  </p>
                </div>
              </div>
              <p className="mt-2.5 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                {isKo ? pair.noteKo : pair.noteEn}
              </p>
            </div>
          );
        })()}

        {/* Structured Collocations (V3 enriched with register & naturalness notes) */}
        {entry.collocations && entry.collocations.length > 0 && (
          <div className="mt-5 space-y-2">
            <h3 className="text-sm font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
              {isKo ? '자주 쓰이는 연어·결합 표현' : 'Natural Collocations'}
            </h3>
            <div className="grid gap-2 sm:grid-cols-2">
              {entry.collocations.map((col, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border border-[#E5E1D9] bg-[#F9F8F6] p-3 dark:border-[#2C313E] dark:bg-[#222630]"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p lang="ja" className="font-jp text-sm font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                        {col.ja}
                      </p>
                      {(col.reading || col.source || (col.register && col.register !== 'neutral')) && (
                        <p lang="ja" className="font-jp text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
                          {[
                            col.reading,
                            col.register && col.register !== 'neutral' ? col.register : null,
                            col.source === 'tatoeba-attested'
                              ? isKo ? '예문 검증' : 'Tatoeba-attested'
                              : col.source === 'kotoba-curated' || col.source === 'kotoba-curated-v4' || col.source === 'curated'
                                ? isKo ? '큐레이션' : 'Curated'
                                : null,
                          ]
                            .filter(Boolean)
                            .join(' · ')}
                        </p>
                      )}
                    </div>
                    <AudioButton text={col.ja} reading={col.reading} compact />
                  </div>
                  <p className="mt-1 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                    {isKo ? col.ko || col.en : preferences.uiLanguage==='de'?col.de||col.en:col.en}
                  </p>
                  {col.exampleJa && (
                    <p lang="ja" className="font-jp mt-1 text-[11px] text-[#1C1B19]/85 dark:text-[#F2F0EC]/85">
                      {col.exampleJa}
                    </p>
                  )}
                  {col.category==='contextual-usage'&&<><p className="text-sm">{preferences.uiLanguage==='ko'?'의미':preferences.uiLanguage==='de'?'Bedeutung':'Sense'} {(col.senseIndex??0)+1} · {preferences.uiLanguage==='ko'?entry.senses.find(s=>s.index===col.senseIndex)?.ko?.[0]:entry.senses.find(s=>s.index===col.senseIndex)?.en?.[0]}</p>{col.exampleJa&&<p className="text-sm">{preferences.uiLanguage==='ko'?col.exampleKo:preferences.uiLanguage==='de'?col.exampleDe:col.exampleEn}</p>}{usageForLexeme(entry.id).find(u=>u.collocation===col.ja)&&<button type="button" className="text-sm font-semibold underline" onClick={()=>{const u=usageForLexeme(entry.id).find(u=>u.collocation===col.ja)!;setInspectedWordId(null);window.japaneseNavigate('/?module=kotoba&section=practice&tab=context&natural=1&contextItem='+u.id)}}>{preferences.uiLanguage==='ko'?'이 표현 연습':preferences.uiLanguage==='de'?'Ausdruck üben':'Practice this expression'}</button>}</>}
                  {(col.naturalnessNoteKo || col.naturalnessNoteEn) && (
                    <p className="mt-1 text-[11px] leading-relaxed text-[#27496D] dark:text-[#6B9FD4]">
                      {isKo ? col.naturalnessNoteKo || col.naturalnessNoteEn : preferences.uiLanguage==='de'?col.naturalnessNoteDe||col.naturalnessNoteEn:col.naturalnessNoteEn || col.naturalnessNoteKo}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Clickable Typed Lexical Relations (V2) */}
        {entry.relations && entry.relations.length > 0 && (
          <div className="mt-5 space-y-2">
            <h3 className="text-sm font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
              {isKo ? '연관 어휘 네트워크' : 'Related Words & Contrasts'}
            </h3>
            <div className="flex flex-wrap gap-2">
              {entry.relations.slice(0, 12).map((rel, idx) => {
                const targetLex = getLexemeById(rel.targetId);
                if (!targetLex) return null;
                const relLabel = RELATION_LABELS[rel.type];
                return (
                  <button
                    key={`${rel.targetId}-${idx}`}
                    type="button"
                    onClick={() => setInspectedWordId(targetLex.id)}
                    className="rounded-lg border border-[#E5E1D9] bg-white px-3 py-1.5 text-left transition-colors hover:border-[#27496D] dark:border-[#2C313E] dark:bg-[#222630]"
                  >
                    <span lang="ja" className="font-jp text-sm font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                      {targetLex.primaryForm}
                    </span>
                    <span className="ml-1.5 text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
                      {relLabel ? (isKo ? relLabel.ko : relLabel.en) : rel.type}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Constituent Kanji */}
        {entry.constituentKanji.length > 0 && (
          <div className="mt-5">
            <h3 className="text-sm font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
              {t.dictionary.constituentKanji}
            </h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {entry.constituentKanji.map((lit) => {
                const kObj = contentService.kanjiByLiteral.get(lit);
                return (
                  <button
                    key={lit}
                    type="button"
                    onClick={() => setInspectedKanjiLiteral(lit)}
                    className="flex items-center gap-2 rounded-lg border border-[#E5E1D9] bg-white px-3 py-2 text-left hover:border-[#27496D] dark:border-[#2C313E] dark:bg-[#222630]"
                  >
                    <span lang="ja" className="font-jp text-xl font-bold text-[#1C1B19] dark:text-[#F2F0EC]">
                      {lit}
                    </span>
                    <div className="text-xs">
                      <div className="font-medium text-[#1C1B19] dark:text-[#F2F0EC]">
                        {kObj ? (isKo && kObj.meaningsKo[0] ? kObj.meaningsKo[0] : kObj.meaningsEn[0]) : ''}
                      </div>
                      {preferences.hanjaBridgeEnabled && explanation==='ko' && kObj?.koreanHangul[0] && (
                        <div className="text-[#5C5952] dark:text-[#A4A9B4]">
                          {isKo ? `한자음: ${kObj.koreanHangul[0]}` : `KR: ${kObj.koreanHangul[0]}`}
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Examples with i+1 Comprehensibility Indicators */}
        {entry.examples.length > 0 && (
          <div data-testid="word-iplusone-section" className="mt-5 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">{t.dictionary.examplesTitle}</h3>
              {entry.examples.length > 1 && (
                <span className="font-mono-nums text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
                  {isKo
                    ? `복습 시 ${entry.examples.length}개 예문이 자동 순환 출제됩니다`
                    : `Rotates across ${entry.examples.length} contexts during FSRS review`}
                </span>
              )}
            </div>
            {entry.examples.filter(e=>!e.referenceOnly).map((ex) => {
              const iScore = iPlusOneBySentence.get(ex.ja.trim());
              return (
                <div key={ex.id} className="rounded-lg border border-[#E5E1D9] p-3 dark:border-[#2C313E]">
                  <div className="flex items-start justify-between gap-2">
                    <p lang="ja" className="font-jp text-base text-[#1C1B19] dark:text-[#F2F0EC]">
                      <small>{(ex.senseIndex??0)+1} · </small>{ex.ja}
                    </p>
                    <AudioButton text={ex.ja} size="sm" />
                  </div>
                  <p className="mt-1 text-xs text-[#5C5952] dark:text-[#A4A9B4]">{explanation==='de'? ex.de || 'EN · '+ex.en:ex.en}</p>
                  {explanation==='ko' && ex.ko && (
                    <p lang="ko" className="font-ko mt-0.5 text-xs text-[#27496D] dark:text-[#6B9FD4]">
                      {ex.ko}
                    </p>
                  )}
                  <div className="mt-1 flex flex-wrap items-center gap-2 font-mono-nums text-[10px] text-[#5C5952] dark:text-[#A4A9B4]">
                    <span>
                      {ex.difficultyLevel ? `${ex.difficultyLevel} · ` : ''}
                      {ex.source === 'kotoba-authored'
                        ? isKo ? 'Kotoba 집필 예문' : 'Kotoba authored'
                        : ex.source === 'tatoeba-jmdict'
                          ? isKo ? 'JMdict·Tatoeba 원문' : 'JMdict · Tatoeba'
                          : isKo ? 'Tatoeba 코퍼스 원문' : 'Tatoeba corpus'}
                    </span>
                    {iScore && (
                      <span className={iScore.isStrict ? 'font-semibold text-[#2E7D5B] dark:text-[#4FB286]' : 'text-[#27496D] dark:text-[#6B9FD4]'}>
                        · {iScore.isStrict ? 'i+1' : isKo ? `미지 어휘 ${iScore.unknownCount}개` : `Near i+1 (${iScore.unknownCount} new)`}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Learning Evidence & Deck Controls */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E1D9] pt-4 dark:border-[#2C313E]">
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={selectedDeckId}
              onChange={(e) => setSelectedDeckId(e.target.value)}
              aria-label={t.dictionary.addToDeck}
              className="rounded-lg border border-[#E5E1D9] bg-white px-3 py-2 text-xs text-[#1C1B19] dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#F2F0EC]"
            >
              {personalDecks.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={handleAddToStudy}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#C83E2B] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#AE3120]"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              {t.common.addToStudy}
            </button>
            <button
              type="button"
              onClick={() => {
                const id = inspectedWordId;
                setInspectedWordId(null);
                launchStudy({
                  mode: 'practice-no-schedule',
                  titleEn: `Practice: ${primaryForm}`,
                  titleKo: `집중 연습: ${primaryForm}`,
                  entityType: 'lexeme',
                  entryIds: [id],
                  practiceOnly: true,
                });
              }}
              className="rounded-lg border border-[#E5E1D9] px-3 py-2 text-xs font-medium text-[#1C1B19] hover:bg-[#F2EFEA] dark:border-[#2C313E] dark:text-[#F2F0EC] dark:hover:bg-[#222630]"
            >
              {isKo ? '바로 연습하기' : 'Practice Now'}
            </button>
            {entry.examples.length > 0 && (
              <button
                type="button"
                onClick={() => openPracticeLab('scramble', entry.id)}
                className="inline-flex items-center gap-1 rounded-lg border border-[#E5E1D9] px-3 py-2 text-xs font-medium text-[#1C1B19] hover:bg-[#F2EFEA] dark:border-[#2C313E] dark:text-[#F2F0EC] dark:hover:bg-[#222630]"
              >
                <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                {isKo ? '문장 조립' : 'Scramble'}
              </button>
            )}
            <button
              type="button"
              onClick={() => openWordFamilyFor(inspectedWordId)}
              className="inline-flex items-center gap-1 rounded-lg border border-[#E5E1D9] px-3 py-2 text-xs font-medium text-[#27496D] hover:bg-[#F2EFEA] dark:border-[#2C313E] dark:text-[#6B9FD4] dark:hover:bg-[#222630]"
            >
              <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
              {isKo ? '어휘 가족 탐색' : 'Word Family'}
            </button>
            <button
              type="button"
              onClick={async () => {
                await toggleIgnoreLexeme(inspectedWordId);
                setFeedbackBanner(
                  isIgnored
                    ? isKo
                      ? '추천 목록 제외를 해제했습니다.'
                      : 'Restored to active recommendations.'
                    : isKo
                      ? '추천 목록에서 제외(무시) 표시했습니다.'
                      : 'Marked as ignored for recommendations.'
                );
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-[#E5E1D9] px-2.5 py-2 text-xs font-medium text-[#5C5952] hover:bg-[#F2EFEA] dark:border-[#2C313E] dark:text-[#A4A9B4] dark:hover:bg-[#222630]"
            >
              <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
              {isIgnored ? (isKo ? '제외 해제' : 'Unignore') : (isKo ? '추천 제외' : 'Ignore')}
            </button>
          </div>

          <div className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">
            {targetsForWord.length > 0
              ? targetsForWord.map((mt) => `${mt.ability.replace('vocab-', '')}: ${getKnowledgeState(mt)}`).join(' · ')
              : isKo
                ? '미학습 항목'
                : 'Not yet in FSRS'}
          </div>
        </div>

        {/* Personal Lexical Notebook Entry & Encounter Contexts */}
        <div className="mt-5 space-y-2 border-t border-[#E5E1D9] pt-4 dark:border-[#2C313E]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label htmlFor="word-personal-note" className="block text-xs font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
              {t.dictionary.personalNotesTitle}
            </label>
            <select
              value={noteCategory}
              onChange={(e) => setNoteCategory(e.target.value as PersonalNoteCategory)}
              aria-label={isKo ? '노트 분류' : 'Note category'}
              className="rounded border border-[#E5E1D9] bg-white px-2 py-1 text-xs text-[#1C1B19] dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#F2F0EC]"
            >
              <option value="usage">{isKo ? '용법·뉘앙스' : 'Usage & Nuance'}</option>
              <option value="mnemonic">{isKo ? '암기법' : 'Mnemonic'}</option>
              <option value="mistake">{isKo ? '실수·혼동 기록' : 'Mistake / Confusion'}</option>
              <option value="comparison">{isKo ? '비교 메모' : 'Comparison'}</option>
              <option value="collocation">{isKo ? '연어 메모' : 'Collocation'}</option>
              <option value="excerpt">{isKo ? '독해 발췌' : 'Reading Excerpt'}</option>
            </select>
          </div>
          <textarea
            id="word-personal-note"
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            rows={2}
            placeholder={isKo ? '나만의 예문, 암기 팁, 문맥 메모...' : 'Add personal notes, mnemonics, or usage tips...'}
            className="w-full rounded-lg border border-[#E5E1D9] bg-[#F9F8F6] p-2.5 text-sm text-[#1C1B19] dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#F2F0EC]"
          />
          <input
            type="text"
            value={noteMnemonic}
            onChange={(e) => setNoteMnemonic(e.target.value)}
            placeholder={isKo ? '선택: 나만의 연상 기억법 한 줄' : 'Optional: personal mnemonic hook'}
            className="w-full rounded-lg border border-[#E5E1D9] bg-white px-2.5 py-1.5 text-xs text-[#1C1B19] dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#F2F0EC]"
          />
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={handleSaveNote}
              className="rounded-lg bg-[#27496D] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#1E3A57]"
            >
              {t.dictionary.saveNote}
            </button>
            <button
              type="button"
              onClick={() => setFlagOpen((v) => !v)}
              className="inline-flex items-center gap-1 text-xs text-[#5C5952] hover:text-[#C83E2B] dark:text-[#A4A9B4]"
            >
              <Flag className="h-3 w-3" aria-hidden="true" />
              {t.common.flagIssue}
            </button>
          </div>

          {existingNote && existingNote.encounterContexts.length > 0 && (
            <div className="mt-2 space-y-1">
              <p className="text-xs font-medium text-[#5C5952] dark:text-[#A4A9B4]">
                {isKo ? '채굴된 원문 문맥' : 'Captured Encounter Contexts'}
              </p>
              {existingNote.encounterContexts.slice(-3).map((ctx, i) => (
                <p key={i} lang="ja" className="font-jp rounded bg-[#F9F8F6] px-2.5 py-1.5 text-xs text-[#1C1B19] dark:bg-[#222630] dark:text-[#F2F0EC]">
                  {ctx.text}
                </p>
              ))}
            </div>
          )}

          {flagOpen && (
            <div className="mt-2 space-y-2 rounded-lg border border-[#E5E1D9] p-3 dark:border-[#2C313E]">
              <input
                type="text"
                value={flagDetails}
                onChange={(e) => setFlagDetails(e.target.value)}
                placeholder={isKo ? '오류 내용(뜻, 독음, 예문 등)을 입력하세요' : 'Describe suspected error (meaning, reading, example)...'}
                className="w-full rounded border border-[#E5E1D9] bg-white px-2.5 py-1.5 text-xs dark:border-[#2C313E] dark:bg-[#222630]"
              />
              <button
                type="button"
                onClick={async () => {
                  const detail = flagDetails.trim();
                  await handleSubmitFlag();
                  if (detail) {
                    await addPersonalCorrection({
                      lexemeId: inspectedWordId,
                      primaryForm,
                      senseIndex: entry.instructionSense??0,
                      kind: 'editorial-flag',
                      language: isKo ? 'ko' : 'en',
                      acceptedAliases: [],
                      note: detail,
                    });
                  }
                }}
                className="rounded bg-[#C83E2B] px-3 py-1 text-xs font-medium text-white"
              >
                {t.common.save}
              </button>
            </div>
          )}

          {/* V4 Learner-Owned Personal Accepted Answer Layer (strictly separate from canonical dictionary) */}
          <div className="mt-3 rounded-lg border border-[#E5E1D9] bg-[#F9F8F6] p-3 dark:border-[#2C313E] dark:bg-[#222630]">
            <p className="text-xs font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
              {isKo ? '개인 정답 별칭 추가 (학습자 전용 계층)' : 'Personal Accepted Answer Alias (Learner-Owned)'}
            </p>
            <p className="mt-0.5 text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
              {isKo
                ? '정규 사전 데이터는 변경되지 않으며, 내 타이핑 복습 시에만 추가 정답으로 인정됩니다.'
                : 'Never modifies canonical dictionary data; recognized transparently only during your typed recalls.'}
            </p>
            <div className="mt-2 flex gap-2">
              <input
                type="text"
                value={aliasInput}
                onChange={(e) => setAliasInput(e.target.value)}
                data-testid="personal-alias-input"
                placeholder={isKo ? '예: 나만의 자연스러운 한국어·영어 뜻' : 'e.g. your preferred synonym gloss'}
                className="flex-1 rounded border border-[#E5E1D9] bg-white px-2.5 py-1.5 text-xs text-[#1C1B19] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#F2F0EC]"
              />
              <button
                type="button"
                data-testid="add-personal-alias-btn"
                onClick={async () => {
                  const val = aliasInput.trim();
                  if (!val) return;
                  const targetLang: 'ko' | 'en' = /[가-힣ㄱ-ㅎㅏ-ㅣᄀ-ᇿ]/.test(val) ? 'ko' : 'en';
                  const selected = entry.senses[entry.instructionSense??0];
                  const koBlocked = targetLang === 'ko' && (!selected?.koGradable || selected.senseKind==='reference-aggregate');
                  await addPersonalCorrection({
                    lexemeId: inspectedWordId,
                    primaryForm,
                    senseIndex: entry.instructionSense??0,
                    senseKind: selected?.senseKind ?? (entry.isReferencePromoted ? 'reference-aggregate' : 'curated'),
                    kind: 'accepted-answer',
                    language: targetLang,
                    ability: 'vocab-meaning',
                    evaluationMode: 'bilingual-meaning',
                    scopeStatus: 'scoped',
                    acceptedAliases: [val],
                    note: '',
                  });
                  setAliasInput('');
                  setFeedbackBanner(
                    koBlocked
                      ? isKo
                        ? `개인 별칭 "${val}"이 저장되었습니다. 단, 참조 전용(비채점) 한국어 어의 제한은 우회되지 않습니다.`
                        : `Saved alias "${val}". Note: canonical Korean reference-only grading restrictions are never bypassed.`
                      : isKo
                        ? `개인 정답 별칭 "${val}"이 저장되었습니다 (의미 회상 전용 범위).`
                        : `Saved scoped personal alias "${val}" (sense 0 · meaning recall).`
                  );
                }}
                className="whitespace-nowrap rounded bg-[#27496D] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#1E3A57]"
              >
                {isKo ? '별칭 저장' : 'Save Alias'}
              </button>
            </div>
            {(preferences.personalCorrections ?? []).filter(
              (c) => c.lexemeId === inspectedWordId && c.kind === 'accepted-answer'
            ).length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {(preferences.personalCorrections ?? [])
                  .filter((c) => c.lexemeId === inspectedWordId && c.kind === 'accepted-answer')
                  .map((c) => {
                    const isLegacyUnscoped = !c.ability || !c.evaluationMode || c.scopeStatus === 'legacy-unscoped';
                    return (
                      <span
                        key={c.id}
                        className="inline-flex items-center gap-1.5 rounded border border-[#E5E1D9] bg-white px-2 py-0.5 text-xs text-[#1C1B19] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#F2F0EC]"
                      >
                        <span>{c.acceptedAliases.join(', ') || c.note}</span>
                        <span className="text-[10px] text-[#5C5952] dark:text-[#A4A9B4]">
                          {isLegacyUnscoped
                            ? isKo
                              ? '(이전 기록·범위 미지정)'
                              : '(legacy · unscoped)'
                            : `${(c.senseIndex??0)+1} · ${c.language}`}
                        </span>
                        <button
                          type="button"
                          onClick={() => removePersonalCorrection(c.id)}
                          aria-label={isKo ? '삭제' : 'Remove'}
                          className="text-[#5C5952] hover:text-[#C83E2B]"
                        >
                          ×
                        </button>
                      </span>
                    );
                  })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
