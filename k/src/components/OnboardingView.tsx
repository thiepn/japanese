import React, { useState } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import type { CEFRLevel, LearningLanguageMode, UILanguage } from '../types/content';
import type { LearningProfile } from '../types/learner';
import { useKotoba } from '../context/KotobaContext';
import { ECOSYSTEM_LINKS } from '../config/ecosystem';
import heroStudioImg from '../assets/images/hero_kotoba_studio_1795269971304.jpg';

const HERO_IMG = heroStudioImg;

export const OnboardingView: React.FC = () => {
  const { preferences, updatePreferences, t, manifest } = useKotoba();
  const [uiLang, setUiLang] = useState<UILanguage>(preferences.uiLanguage);
  const [meaningLang, setMeaningLang] = useState<LearningLanguageMode>(preferences.learningLanguage);
  const [level, setLevel] = useState<CEFRLevel>(preferences.selectedLevel);
  const [profile, setProfile] = useState<LearningProfile>(preferences.learningProfile);
  const [hanja, setHanja] = useState<boolean>(preferences.hanjaBridgeEnabled);

  const handleLanguageChange = async (lang: UILanguage) => {
    setUiLang(lang);
    await updatePreferences({ uiLanguage: lang });
  };

  const handleComplete = async () => {
    await updatePreferences({
      onboardingCompleted: true,
      uiLanguage: uiLang,
      learningLanguage: meaningLang,
      selectedLevel: level,
      selectedKanjiBand: level,
      learningProfile: profile,
      hanjaBridgeEnabled: hanja,
    });
  };

  const handleSkip = async () => {
    await updatePreferences({ onboardingCompleted: true });
  };

  return (
    <div className="min-h-screen bg-[#F9F8F6] text-[#1C1B19] dark:bg-[#111318] dark:text-[#F2F0EC]">
      <div className="mx-auto max-w-6xl px-6 py-10 lg:py-16">
        <div className="mb-8 flex max-sm:flex-col max-sm:items-start max-sm:gap-3 items-center justify-between border-b border-[#E5E1D9] pb-4 dark:border-[#2C313E]">
          <div className="flex items-baseline gap-2.5">
            <span className="font-display text-2xl font-semibold tracking-tight text-[#1C1B19] dark:text-[#F2F0EC]">
              Kotoba
            </span>
            <span lang="ja" className="font-jp text-lg font-medium text-[#C83E2B] dark:text-[#E45A45]">
              言葉
            </span>
          </div>
          <div className="flex max-sm:flex-wrap items-center gap-4">
            <div className="inline-flex rounded-lg bg-[#F2EFEA] p-1 dark:bg-[#222630]" role="group" aria-label={t.onboarding.chooseInterface}>
              <button
                type="button"
                onClick={() => handleLanguageChange('en')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  uiLang === 'en'
                    ? 'bg-white text-[#1C1B19] shadow-sm dark:bg-[#1A1D24] dark:text-[#F2F0EC]'
                    : 'text-[#5C5952] dark:text-[#A4A9B4]'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => handleLanguageChange('ko')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  uiLang === 'ko'
                    ? 'bg-white text-[#1C1B19] shadow-sm dark:bg-[#1A1D24] dark:text-[#F2F0EC]'
                    : 'text-[#5C5952] dark:text-[#A4A9B4]'
                }`}
              >
                한국어
              </button>
              <button
                type="button"
                onClick={() => handleLanguageChange('de')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  uiLang === 'de'
                    ? 'bg-white text-[#1C1B19] shadow-sm dark:bg-[#1A1D24] dark:text-[#F2F0EC]'
                    : 'text-[#5C5952] dark:text-[#A4A9B4]'
                }`}
              >
                Deutsch
              </button>
            </div>
            <button
              type="button"
              onClick={handleSkip}
              className="text-sm font-medium text-[#5C5952] underline-offset-4 hover:text-[#1C1B19] hover:underline dark:text-[#A4A9B4] dark:hover:text-[#F2F0EC] sm:whitespace-nowrap"
            >
              {t.onboarding.skipAction}
            </button>
          </div>
        </div>

        <div className="grid items-stretch gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-between space-y-6 lg:col-span-6">
            <div className="space-y-4">
              <p className="text-xs font-medium text-[#27496D] dark:text-[#6B9FD4]">
                {manifest
                  ? `${manifest.counts.curatedVocabTotal.toLocaleString()} A1–C1 vocabulary · ${manifest.counts.joyoKanji.toLocaleString()} Jōyō kanji · ${manifest.counts.referenceDictionaryTotal.toLocaleString()} dictionary entries`
                  : '11,000 A1–C1 vocabulary · 2,136 Jōyō kanji · Offline-first FSRS'}
              </p>
              <h1 className="font-display text-3xl font-semibold leading-tight text-[#1C1B19] dark:text-[#F2F0EC] sm:text-4xl [text-wrap:balance]">
                {t.onboarding.title}
              </h1>
              <p className="text-base leading-relaxed text-[#5C5952] dark:text-[#A4A9B4]">
                {t.onboarding.subtitle}
              </p>
            </div>

            <div className="overflow-hidden rounded-xl border border-[#E5E1D9] bg-white dark:border-[#2C313E] dark:bg-[#1A1D24]">
              <img
                src={HERO_IMG}
                alt="Sunlit Kyoto Japanese study desk with notebook, fountain pen, matcha cup, and vermilion stamp"
                referrerPolicy="no-referrer"
                className="aspect-video w-full scale-[1.45] object-cover object-center"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E5E1D9] pt-4 text-xs text-[#5C5952] dark:border-[#2C313E] dark:text-[#A4A9B4]">
              <span>{t.onboarding.kanaNote}</span>
              <a
                href={ECOSYSTEM_LINKS.thiepnJapanese.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[#27496D] hover:underline dark:text-[#6B9FD4]"
              >
                {t.onboarding.kanaLinkLabel}
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="rounded-xl border border-[#E5E1D9] bg-white p-6 dark:border-[#2C313E] dark:bg-[#1A1D24] lg:col-span-6 lg:p-8">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                  {t.onboarding.chooseMeaningLang}
                </label>
                <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {(
                    [
                      ['en', 'English'],
                      ['ko', '한국어'],
                      ['both', 'EN + 한국어'],
                      ['ja', '日本語'],
                    ] as const
                  ).map(([val, label]) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setMeaningLang(val)}
                      className={`rounded-lg border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                        meaningLang === val
                          ? 'border-[#C83E2B] bg-[#C83E2B]/10 text-[#C83E2B] dark:border-[#E45A45] dark:text-[#E45A45]'
                          : 'border-[#E5E1D9] text-[#5C5952] hover:border-[#1C1B19] dark:border-[#2C313E] dark:text-[#A4A9B4]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                  {t.onboarding.chooseLevel}
                </label>
                <p className="mt-0.5 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                  {uiLang === 'ko'
                    ? '모든 단계의 레슨은 잠금 없이 언제든 자유롭게 열 수 있습니다.'
                    : 'All curriculum levels remain freely accessible with no mandatory locks.'}
                </p>
                <div className="mt-2 grid grid-cols-5 gap-2">
                  {(['A1', 'A2', 'B1', 'B2', 'C1'] as CEFRLevel[]).map((lv) => (
                    <button
                      key={lv}
                      type="button"
                      onClick={() => setLevel(lv)}
                      className={`rounded-lg border py-2 text-center text-sm font-semibold transition-colors ${
                        level === lv
                          ? 'border-[#C83E2B] bg-[#C83E2B] text-white dark:border-[#E45A45] dark:bg-[#E45A45] dark:text-[#111318]'
                          : 'border-[#E5E1D9] text-[#1C1B19] hover:bg-[#F2EFEA] dark:border-[#2C313E] dark:text-[#F2F0EC] dark:hover:bg-[#222630]'
                      }`}
                    >
                      {lv}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                  {t.onboarding.chooseProfile}
                </label>
                <div className="mt-2 space-y-2">
                  {(['balanced', 'conversation', 'reading', 'jlpt'] as LearningProfile[]).map((pf) => (
                    <button
                      key={pf}
                      type="button"
                      onClick={() => setProfile(pf)}
                      className={`w-full rounded-lg border p-3 text-left transition-colors ${
                        profile === pf
                          ? 'border-[#27496D] bg-[#27496D]/8 dark:border-[#6B9FD4] dark:bg-[#6B9FD4]/10'
                          : 'border-[#E5E1D9] hover:bg-[#F9F8F6] dark:border-[#2C313E] dark:hover:bg-[#222630]'
                      }`}
                    >
                      <div className="text-sm font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                        {t.profiles[pf].name}
                      </div>
                      <div className="mt-0.5 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                        {t.profiles[pf].desc}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <label className="flex cursor-pointer items-center justify-between gap-3 rounded-lg border border-[#E5E1D9] p-3 dark:border-[#2C313E]">
                <span className="text-sm font-medium text-[#1C1B19] dark:text-[#F2F0EC]">
                  {t.onboarding.hanjaToggle}
                </span>
                <input
                  type="checkbox"
                  checked={hanja}
                  onChange={(e) => setHanja(e.target.checked)}
                  className="h-4 w-4 accent-[#C83E2B]"
                />
              </label>

              <button
                type="button"
                onClick={handleComplete}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#C83E2B] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#AE3120] dark:bg-[#E45A45] dark:text-[#111318] dark:hover:bg-[#F06D58]"
              >
                {t.onboarding.beginAction}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
