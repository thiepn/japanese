import { TranslationLanguage, UiLanguage } from '../types/curriculum';

export interface UiDictionary {
  nav: {
    home: string;
    curriculum: string;
    grammar: string;
    reading: string;
    review: string;
    assessments: string;
    library: string;
    progress: string;
    settings: string;
    studyNow: string;
    search: string;
    searchPlaceholder: string;
    switchToKorean: string;
    switchToEnglish: string;
    switchToGerman: string;
    languageToggleLabel: string;
    selectLanguage: string;
    openMenu: string;
    closeMenu: string;
  };
  common: {
    returnToOrigin: string;
    close: string;
    save: string;
    saved: string;
    remove: string;
    delete: string;
    edit: string;
    done: string;
    next: string;
    previous: string;
    back: string;
    start: string;
    continue: string;
    submit: string;
    retry: string;
    clear: string;
    all: string;
    loading: string;
    search: string;
    filter: string;
    suspend: string;
    resume: string;
    undo: string;
    cancel: string;
    confirm: string;
    reset: string;
    exportBackup: string;
    importBackup: string;
    copy: string;
    copied: string;
    listen: string;
    slowAudio: string;
    playAudio: string;
    stopAudio: string;
    record: string;
    stopRecording: string;
    playRecording: string;
    showAnswer: string;
    hideAnswer: string;
    showHint: string;
    hideHint: string;
    sentences: string;
    readings: string;
    grammarTargets: string;
    units: string;
    courses: string;
    mastered: string;
    studied: string;
    due: string;
    unseen: string;
    difficult: string;
    notOfficialCefr: string;
  };
  home: {
    heroEyebrow: string;
    heroTitle: string;
    heroSubtitle: string;
    continueStudy: string;
    startReview: string;
    exploreCurriculum: string;
    dailyGoal: string;
    dailyNewLabel: string;
    dailyReviewLabel: string;
    streakLabel: string;
    daysUnit: string;
    todayComplete: string;
    threeAcademiesTitle: string;
    sentenceAcademyTitle: string;
    sentenceAcademyDesc: string;
    grammarAcademyTitle: string;
    grammarAcademyDesc: string;
    readingAcademyTitle: string;
    readingAcademyDesc: string;
    guidedPathTitle: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
    skillDrillsTitle: string;
    drillCloze: string;
    drillScramble: string;
    drillListening: string;
    drillConjugation: string;
    omikujiTitle: string;
    omikujiSubtitle: string;
    drawOmikuji: string;
    dailyFortuneDrawn: string;
    emaTitle: string;
    emaPlaceholder: string;
    emaSaved: string;
    openAcademy: string;
    dueCountBadge: string;
  };
  curriculum: {
    title: string;
    subtitle: string;
    tabUnits: string;
    tabDialogues: string;
    tabGrammar: string;
    tabKanaKanji: string;
    courseOverview: string;
    selectCourse: string;
    unitProgress: string;
    studyUnit: string;
    practiceUnit: string;
    unitQuickCheck: string;
    openGrammarLesson: string;
    canDoLabel: string;
    grammarFocusLabel: string;
    prerequisitesLabel: string;
    sentenceCountLabel: string;
    dialoguesTitle: string;
    dialoguesSubtitle: string;
    markDialogueComplete: string;
    dialogueCompleted: string;
    playDialogue: string;
    kanaKanjiTitle: string;
    kanaKanjiSubtitle: string;
    hiraganaTab: string;
    katakanaTab: string;
    kanjiTab: string;
    strokePractice: string;
    searchUnitsPlaceholder: string;
    noMatchingUnits: string;
  };
  study: {
    modeLearnNew: string;
    modeDailyReview: string;
    modeFreePractice: string;
    formatFlashcard: string;
    formatListening: string;
    formatCloze: string;
    formatScramble: string;
    revealAnswer: string;
    revealFurigana: string;
    hideFurigana: string;
    showTranslation: string;
    hideTranslation: string;
    translationHiddenNotice: string;
    rateAgain: string;
    rateHard: string;
    rateGood: string;
    rateEasy: string;
    rateAgainHint: string;
    rateHardHint: string;
    rateGoodHint: string;
    rateEasyHint: string;
    nextCard: string;
    sessionCompleteTitle: string;
    sessionCompleteSubtitle: string;
    cardsCompleted: string;
    accuracyLabel: string;
    returnHome: string;
    continueStudying: string;
    clozePrompt: string;
    clozeCheck: string;
    clozeCorrect: string;
    clozeIncorrect: string;
    scramblePrompt: string;
    scrambleReset: string;
    scrambleCheck: string;
    scrambleCorrect: string;
    scrambleIncorrect: string;
    listeningPrompt: string;
    listeningReveal: string;
    shadowingTitle: string;
    shadowingHint: string;
    micUnavailable: string;
    favoriteAdd: string;
    favoriteRemove: string;
    openSentenceLab: string;
    closeSentenceLab: string;
    cardProgress: string;
    noCardsTitle: string;
    noCardsBody: string;
    filtersTitle: string;
    filterAllLevels: string;
    filterAllUnits: string;
    filterAllTopics: string;
    filterFavoritesOnly: string;
    filterApply: string;
    keyboardHint: string;
  };
  sentenceLab: {
    title: string;
    translationEn: string;
    translationKo: string;
    translationDe: string;
    koreanStructuralNote: string;
    grammarTags: string;
    canonicalTargets: string;
    vocabBreakdown: string;
    tokenBreakdown: string;
    registerLabel: string;
    topicLabel: string;
    situationLabel: string;
    openInGrammar: string;
    anchorBadge: string;
  };
  grammar: {
    title: string;
    subtitle: string;
    tabExplorer: string;
    tabContrasts: string;
    tabConjugation: string;
    tabReview: string;
    searchPlaceholder: string;
    allLevels: string;
    lessonCountLabel: string;
    targetCountLabel: string;
    activateSrs: string;
    srsActive: string;
    markComplete: string;
    completed: string;
    saveLesson: string;
    savedLesson: string;
    formationRule: string;
    coreExplanation: string;
    keyTip: string;
    registerNote: string;
    koreanBridgeTitle: string;
    koreanPatternLabel: string;
    koreanComparisonLabel: string;
    koreanWarningLabel: string;
    examplesTitle: string;
    linkedTargetsTitle: string;
    contrastsTitle: string;
    contrastsSubtitle: string;
    contrastKoreanTitle: string;
    contrastRuleA: string;
    contrastRuleB: string;
    reviewTitle: string;
    reviewSubtitle: string;
    noGrammarDue: string;
    noGrammarDueBody: string;
    fsrsIntervalLabel: string;
    showLessonDetails: string;
  };
  workbench: {
    title: string;
    subtitle: string;
    selectTargetPrompt: string;
    searchTargetPlaceholder: string;
    tabLearn: string;
    tabKoreanBridge: string;
    tabGuidedPractice: string;
    tabIndependent: string;
    tabCorpusLinks: string;
    meaningLabel: string;
    formationLabel: string;
    restrictionsLabel: string;
    registerLabel: string;
    contrastLabel: string;
    commonMistakeLabel: string;
    koreanPatternLabel: string;
    koreanComparisonLabel: string;
    falseFriendLabel: string;
    guidedPromptLabel: string;
    guidedCheck: string;
    guidedCorrect: string;
    guidedIncorrect: string;
    guidedHint: string;
    independentPromptLabel: string;
    independentPlaceholder: string;
    independentSubmit: string;
    independentSelfCheck: string;
    independentModelLabel: string;
    independentChecklistLabel: string;
    independentPass: string;
    independentNeedsWork: string;
    linkedSentencesTitle: string;
    linkedReadingsTitle: string;
    openInReader: string;
    practiceInStudy: string;
    tierFilterAll: string;
    masteryBadge: string;
  };
  conjugation: {
    title: string;
    subtitle: string;
    modeExplorer: string;
    modeDrill: string;
    filterAllClasses: string;
    selectForm: string;
    dictionaryForm: string;
    targetForm: string;
    typeAnswerPlaceholder: string;
    checkAnswer: string;
    nextPrompt: string;
    showRuleHint: string;
    correctFeedback: string;
    incorrectFeedback: string;
    expectedAnswer: string;
    sessionScore: string;
    streakCount: string;
    conjugationTable: string;
  };
  reading: {
    title: string;
    subtitle: string;
    tabGraded: string;
    tabPersonal: string;
    allCollections: string;
    allLevels: string;
    searchPlaceholder: string;
    passagesCount: string;
    readPassage: string;
    completedBadge: string;
    savedBadge: string;
    minutesRead: string;
    showTranslations: string;
    hideTranslations: string;
    showFurigana: string;
    hideFurigana: string;
    vocabPanelTitle: string;
    grammarHighlightsTitle: string;
    quizTitle: string;
    quizSubtitle: string;
    quizQuestionCounter: string;
    quizSubmit: string;
    quizPassed: string;
    quizRetry: string;
    quizScoreSummary: string;
    quizExplanation: string;
    mineSentence: string;
    minedAlready: string;
    shadowingSection: string;
    shadowingInstruction: string;
    personalTitle: string;
    personalSubtitle: string;
    importTitlePlaceholder: string;
    importBodyPlaceholder: string;
    importAddButton: string;
    personalEmpty: string;
    backToPassages: string;
    settingLabel: string;
    nextPassage: string;
  };
  reviewHub: {
    title: string;
    subtitle: string;
    allDue: string;
    sentencesOnly: string;
    grammarOnly: string;
    weaknessClinic: string;
    sentenceQueueLabel: string;
    grammarQueueLabel: string;
    overdueLabel: string;
    fsrsBadge: string;
    sm2Badge: string;
    noDueTitle: string;
    noDueBody: string;
    startSentenceSession: string;
    startGrammarSession: string;
    clinicEmptyTitle: string;
    clinicEmptyBody: string;
    resolveMistake: string;
    dismissMistake: string;
    leechCardsTitle: string;
    recentMistakesTitle: string;
    reviewCountSummary: string;
    suspendedLabel: string;
  };
  assessments: {
    title: string;
    subtitle: string;
    placementTab: string;
    courseTab: string;
    historyTab: string;
    heldOutNotice: string;
    familiarRetakeBadge: string;
    unseenBadge: string;
    objectiveScoreLabel: string;
    selfAssessedLabel: string;
    startPlacement: string;
    retakePlacement: string;
    startCourseCheck: string;
    retakeCourseCheck: string;
    submitAssessment: string;
    objectiveSectionTitle: string;
    openSectionTitle: string;
    openResponsePlaceholder: string;
    rubricSelfEvalTitle: string;
    rubricRevealNotice: string;
    modelAnswerLabel: string;
    constraintsLabel: string;
    languageSwitchSafeNote: string;
    suggestedPlacementTitle: string;
    sentenceCourseLabel: string;
    grammarCourseLabel: string;
    readingCourseLabel: string;
    applyPlacement: string;
    placementApplied: string;
    noHistoryTitle: string;
    noHistoryBody: string;
    answerRequiredHint: string;
    correctLabel: string;
    incorrectLabel: string;
    yourAnswerLabel: string;
    explanationLabel: string;
    questionProgress: string;
  };
  library: {
    title: string;
    subtitle: string;
    tabFavorites: string;
    tabMined: string;
    tabGrammar: string;
    tabReadings: string;
    searchPlaceholder: string;
    emptyFavorites: string;
    emptyMined: string;
    emptyGrammar: string;
    emptyReadings: string;
    personalNoteLabel: string;
    personalNotePlaceholder: string;
    openSourceReading: string;
    studyFavorites: string;
    countLabel: string;
  };
  progress: {
    title: string;
    subtitle: string;
    overviewCardsTitle: string;
    totalStudied: string;
    totalMastered: string;
    currentStreak: string;
    readingsPassed: string;
    grammarCompleted: string;
    courseMasteryTitle: string;
    forecastTitle: string;
    forecastSubtitle: string;
    badgesTitle: string;
    activityLogTitle: string;
    conjugationAccuracy: string;
    dueNext30Days: string;
  };
  settings: {
    title: string;
    subtitle: string;
    uiLanguageLabel: string;
    uiLanguageHelp: string;
    translationLanguageLabel: string;
    translationLanguageHelp: string;
    translationOptionEn: string;
    translationOptionKo: string;
    translationOptionDe: string;
    translationOptionBoth: string;
    translationOptionHidden: string;
    presetsTitle: string;
    presetBeginner: string;
    presetBalanced: string;
    presetImmersion: string;
    presetListening: string;
    furiganaLabel: string;
    furiganaAlwaysOn: string;
    furiganaReveal: string;
    furiganaAlwaysOff: string;
    koreanBridgeLabel: string;
    koreanBridgeHelp: string;
    audioSectionTitle: string;
    autoPlayLabel: string;
    audioSpeedLabel: string;
    voiceLabel: string;
    voiceAuto: string;
    soundEffectsLabel: string;
    appearanceTitle: string;
    themeLight: string;
    themeDark: string;
    seasonalThemeLabel: string;
    seasonClassic: string;
    seasonSakura: string;
    seasonMomiji: string;
    seasonYuki: string;
    goalsTitle: string;
    dailyNewTargetLabel: string;
    dailyReviewCapLabel: string;
    weeklyDaysTargetLabel: string;
    anchorOnlyLabel: string;
    backupSectionTitle: string;
    backupHelp: string;
    importSuccess: string;
    importError: string;
    dangerZoneTitle: string;
    resetConfirmPrompt: string;
    resetAllProgress: string;
  };
  modals: {
    globalSearchTitle: string;
    globalSearchPlaceholder: string;
    globalSearchEmpty: string;
    globalSearchHint: string;
    shortcutsTitle: string;
    shortcutsSubtitle: string;
    shortcutSpace: string;
    shortcutRate: string;
    shortcutAudio: string;
    shortcutSearch: string;
    shortcutFurigana: string;
    pwaTitle: string;
    pwaBody: string;
    pwaInstall: string;
    pwaDismiss: string;
    offlineNotice: string;
    shodoTitle: string;
    shodoClear: string;
    shodoGuide: string;
    charPopoverTitle: string;
    charReading: string;
    charMeaning: string;
  };
}

const EN: UiDictionary = {
  nav: {
    home: 'Home',
    curriculum: 'Curriculum',
    grammar: 'Grammar',
    reading: 'Reading',
    review: 'Review',
    assessments: 'Assess',
    library: 'Library',
    progress: 'Progress',
    settings: 'Settings',
    studyNow: 'Study Now',
    search: 'Search',
    searchPlaceholder: 'Search sentences, grammar, readings…',
    switchToKorean: '한국어',
    switchToEnglish: 'English',
    switchToGerman: 'Deutsch',
    languageToggleLabel: 'Switch interface language',
    selectLanguage: 'Select language',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
  },
  common: {
    returnToOrigin: 'Return to previous view',
    close: 'Close',
    save: 'Save',
    saved: 'Saved',
    remove: 'Remove',
    delete: 'Delete',
    edit: 'Edit',
    done: 'Done',
    next: 'Next',
    previous: 'Previous',
    back: 'Back',
    start: 'Start',
    continue: 'Continue',
    submit: 'Submit',
    retry: 'Try Again',
    clear: 'Clear',
    all: 'All',
    loading: 'Loading…',
    search: 'Search',
    filter: 'Filter',
    suspend: 'Suspend',
    resume: 'Resume',
    undo: 'Undo Last Review',
    cancel: 'Cancel',
    confirm: 'Confirm',
    reset: 'Reset',
    exportBackup: 'Export JSON Backup',
    importBackup: 'Import JSON Backup',
    copy: 'Copy',
    copied: 'Copied',
    listen: 'Listen',
    slowAudio: 'Slow',
    playAudio: 'Play audio',
    stopAudio: 'Stop audio',
    record: 'Record voice',
    stopRecording: 'Stop recording',
    playRecording: 'Play recording',
    showAnswer: 'Show Answer',
    hideAnswer: 'Hide Answer',
    showHint: 'Show Hint',
    hideHint: 'Hide Hint',
    sentences: 'Sentences',
    readings: 'Readings',
    grammarTargets: 'Grammar Targets',
    units: 'Units',
    courses: 'Courses',
    mastered: 'Mastered',
    studied: 'Studied',
    due: 'Due',
    unseen: 'Unseen',
    difficult: 'Difficult',
    notOfficialCefr:
      'Internal Bunshō curriculum metrics — never official CEFR or JLPT certification.',
  },
  home: {
    heroEyebrow: 'Structured Japanese Mastery · A1.1–C1.2',
    heroTitle: 'Build real Japanese through sentences, grammar, and reading.',
    heroSubtitle:
      'Practice 5,420 curated sentences, 420 canonical grammar targets, and 260 graded readings with dual spaced-repetition engines.',
    continueStudy: 'Continue Studying',
    startReview: 'Open Review Hub',
    exploreCurriculum: 'Browse Curriculum',
    dailyGoal: 'Daily Goal',
    dailyNewLabel: 'New Today',
    dailyReviewLabel: 'Reviews Done',
    streakLabel: 'Study Streak',
    daysUnit: 'days',
    todayComplete: 'Daily target reached',
    threeAcademiesTitle: 'Three Integrated Academies',
    sentenceAcademyTitle: 'Sentence Academy',
    sentenceAcademyDesc: '5,420 contextual Japanese sentences with furigana, audio, SM-2 review, and sentence lab.',
    grammarAcademyTitle: 'Grammar Academy',
    grammarAcademyDesc: '112 structured lessons, 420 canonical targets, English–Japanese comparisons, and Conjugation Dojo.',
    readingAcademyTitle: 'Reading Academy',
    readingAcademyDesc: '260 graded passages across 8 collections with paragraph translations and comprehension checks.',
    guidedPathTitle: 'Recommended Daily Rhythm',
    step1Title: '1. Clear Due Reviews',
    step1Desc: 'Keep memory fresh across Sentence SM-2 and Grammar FSRS-4.5 queues.',
    step2Title: '2. Learn New Unit Sentences',
    step2Desc: 'Absorb grammar in context with interactive listening, cloze, and breakdown.',
    step3Title: '3. Read & Consolidate',
    step3Desc: 'Apply vocabulary and structures in a graded reading passage and short quiz.',
    skillDrillsTitle: 'Focused Skill Drills',
    drillCloze: 'Particle Cloze',
    drillScramble: 'Sentence Scramble',
    drillListening: 'Listening-First',
    drillConjugation: 'Conjugation Dojo',
    omikujiTitle: 'Daily Omikuji',
    omikujiSubtitle: 'Draw a study proverb for today’s session',
    drawOmikuji: 'Draw Fortune',
    dailyFortuneDrawn: 'Today’s Fortune',
    emaTitle: 'Study Vow (Ema)',
    emaPlaceholder: 'Write your Japanese learning goal…',
    emaSaved: 'Vow saved locally',
    openAcademy: 'Open',
    dueCountBadge: '{count} due',
  },
  curriculum: {
    title: 'Curriculum Roadmap',
    subtitle: '10 courses and 112 sequential units spanning A1.1 through C1.2.',
    tabUnits: 'Units',
    tabDialogues: 'Dialogues',
    tabGrammar: 'Grammar Map',
    tabKanaKanji: 'Kana & Kanji',
    courseOverview: 'Course Overview',
    selectCourse: 'Select Course',
    unitProgress: '{studied} / {total} studied',
    studyUnit: 'Study Unit',
    practiceUnit: 'Free Practice',
    unitQuickCheck: 'Unit Check',
    openGrammarLesson: 'Grammar Lesson',
    canDoLabel: 'Can-Do Objective',
    grammarFocusLabel: 'Grammar Focus',
    prerequisitesLabel: 'Prerequisites',
    sentenceCountLabel: '{count} sentences',
    dialoguesTitle: 'Situational Dialogues',
    dialoguesSubtitle: 'Listen to realistic conversations anchored to each proficiency stage.',
    markDialogueComplete: 'Mark Completed',
    dialogueCompleted: 'Completed',
    playDialogue: 'Play Dialogue',
    kanaKanjiTitle: 'Kana & Kanji Writing Studio',
    kanaKanjiSubtitle: 'Review kana readings, core kanji, and practice brush strokes.',
    hiraganaTab: 'Hiragana',
    katakanaTab: 'Katakana',
    kanjiTab: 'Core Kanji',
    strokePractice: 'Practice Brush',
    searchUnitsPlaceholder: 'Filter units by title, topic, or grammar…',
    noMatchingUnits: 'No units match your search.',
  },
  study: {
    modeLearnNew: 'Learn New',
    modeDailyReview: 'Daily Review',
    modeFreePractice: 'Free Practice',
    formatFlashcard: 'Flashcard',
    formatListening: 'Listening-First',
    formatCloze: 'Particle Cloze',
    formatScramble: 'Sentence Scramble',
    revealAnswer: 'Reveal Answer',
    revealFurigana: 'Show Furigana',
    hideFurigana: 'Hide Furigana',
    showTranslation: 'Show Translation',
    hideTranslation: 'Hide Translation',
    translationHiddenNotice: 'Translations are hidden (Immersion mode). Click to reveal temporarily.',
    rateAgain: 'Again',
    rateHard: 'Hard',
    rateGood: 'Good',
    rateEasy: 'Easy',
    rateAgainHint: 'Repeat soon',
    rateHardHint: 'Shorter interval',
    rateGoodHint: 'Standard SM-2',
    rateEasyHint: 'Longer interval',
    nextCard: 'Next Card',
    sessionCompleteTitle: 'Session Complete',
    sessionCompleteSubtitle: 'Great work — your local progress and review schedule have been updated.',
    cardsCompleted: 'Cards Reviewed',
    accuracyLabel: 'Recall Rate',
    returnHome: 'Return Home',
    continueStudying: 'Study Another Set',
    clozePrompt: 'Select the correct particle to complete the sentence:',
    clozeCheck: 'Check Particle',
    clozeCorrect: 'Correct! Notice how the particle links the phrase to the predicate.',
    clozeIncorrect: 'Not quite. Compare the target particle in the sentence breakdown.',
    scramblePrompt: 'Arrange the Japanese segments in natural word order:',
    scrambleReset: 'Reset Order',
    scrambleCheck: 'Check Order',
    scrambleCorrect: 'Natural Japanese word order!',
    scrambleIncorrect: 'Check the modifier-head and particle order, then try again.',
    listeningPrompt: 'Listen carefully before revealing the Japanese text.',
    listeningReveal: 'Reveal Japanese & Meaning',
    shadowingTitle: 'Shadowing Practice',
    shadowingHint: 'Record yourself repeating the sentence aloud to check rhythm and pitch.',
    micUnavailable: 'Microphone access is unavailable in this browser.',
    favoriteAdd: 'Save to Library',
    favoriteRemove: 'Remove from Library',
    openSentenceLab: 'Sentence Lab',
    closeSentenceLab: 'Hide Lab',
    cardProgress: 'Card {current} of {total}',
    noCardsTitle: 'No Cards Ready in This Queue',
    noCardsBody: 'Adjust your filters or select another unit to continue studying.',
    filtersTitle: 'Practice Filters',
    filterAllLevels: 'All Courses',
    filterAllUnits: 'All Units',
    filterAllTopics: 'All Topics',
    filterFavoritesOnly: 'Saved Favorites Only',
    filterApply: 'Apply Filters',
    keyboardHint: 'Space: Reveal · 1–4: Rate · R: Audio',
  },
  sentenceLab: {
    title: 'Sentence Lab & Breakdown',
    translationEn: 'English Meaning',
    translationKo: 'Korean Meaning',
    translationDe: 'German Meaning',
    koreanStructuralNote: 'English–Japanese Structural Bridge',
    grammarTags: 'Grammar Tags',
    canonicalTargets: 'Canonical Grammar Targets',
    vocabBreakdown: 'Key Vocabulary',
    tokenBreakdown: 'Reading & Furigana Segments',
    registerLabel: 'Register',
    topicLabel: 'Topic',
    situationLabel: 'Situation',
    openInGrammar: 'Inspect Grammar',
    anchorBadge: 'Core Anchor',
  },
  grammar: {
    title: 'Grammar Academy',
    subtitle: '112 structured lessons, 420 canonical targets (G001–G420), English–Japanese comparisons, and Conjugation Dojo.',
    tabExplorer: 'Lesson Explorer',
    tabContrasts: 'Contrastive Grammar',
    tabConjugation: 'Conjugation Dojo',
    tabReview: 'Grammar SRS (FSRS-4.5)',
    searchPlaceholder: 'Search lessons, patterns, or G001–G420…',
    allLevels: 'All Courses',
    lessonCountLabel: '{count} lessons',
    targetCountLabel: '{count} targets',
    activateSrs: 'Add to Grammar SRS',
    srsActive: 'In Grammar SRS',
    markComplete: 'Mark Lesson Studied',
    completed: 'Studied',
    saveLesson: 'Bookmark',
    savedLesson: 'Bookmarked',
    formationRule: 'Formation Pattern',
    coreExplanation: 'Core Explanation',
    keyTip: 'Key Learning Tip',
    registerNote: 'Register & Usage Nuance',
    koreanBridgeTitle: 'English–Japanese Comparative Bridge',
    koreanPatternLabel: 'English Structural Equivalent',
    koreanComparisonLabel: 'Structural Comparison',
    koreanWarningLabel: 'Transfer & False-Friend Caution',
    examplesTitle: 'Illustrated Examples',
    linkedTargetsTitle: 'Canonical Targets in This Unit',
    contrastsTitle: 'Contrastive Grammar Lab',
    contrastsSubtitle: 'Side-by-side comparisons of commonly confused Japanese expressions with clear usage distinctions.',
    contrastKoreanTitle: 'English–Japanese Comparison',
    contrastRuleA: 'Pattern A',
    contrastRuleB: 'Pattern B',
    reviewTitle: 'Grammar SRS Queue (FSRS-4.5)',
    reviewSubtitle: 'Active recall for activated grammar lessons using calibrated FSRS-4.5 memory scheduling.',
    noGrammarDue: 'No Grammar Reviews Due',
    noGrammarDueBody: 'Activate lessons in the Lesson Explorer to schedule them in your FSRS-4.5 queue.',
    fsrsIntervalLabel: 'Next FSRS interval',
    showLessonDetails: 'Reveal Explanation & Examples',
  },
  workbench: {
    title: 'Grammar Target Workbench',
    subtitle: 'Complete instructional depth for all 420 canonical grammar targets (G001–G420).',
    selectTargetPrompt: 'Select a grammar target',
    searchTargetPlaceholder: 'Filter G001–G420 by ID, pattern, or meaning…',
    tabLearn: 'Explanation',
    tabKoreanBridge: 'EN–JP Bridge',
    tabGuidedPractice: 'Guided Practice',
    tabIndependent: 'Independent Use',
    tabCorpusLinks: 'Corpus Links',
    meaningLabel: 'Core Meaning & Function',
    formationLabel: 'Formation & Connection',
    restrictionsLabel: 'Usage Restrictions',
    registerLabel: 'Register & Pragmatics',
    contrastLabel: 'Contrast with Similar Forms',
    commonMistakeLabel: 'Common Learner Mistake',
    koreanPatternLabel: 'English Counterpart',
    koreanComparisonLabel: 'English–Japanese Structural Comparison',
    falseFriendLabel: 'Common L1 Transfer Caution',
    guidedPromptLabel: 'Guided Recognition & Production Check',
    guidedCheck: 'Check Answer',
    guidedCorrect: 'Correct! You applied the target structure accurately.',
    guidedIncorrect: 'Review the formation rule and explanation below.',
    guidedHint: 'Show Grammar Hint',
    independentPromptLabel: 'Independent Application Prompt',
    independentPlaceholder: 'Write your own Japanese sentence using this target…',
    independentSubmit: 'Review Against Model',
    independentSelfCheck: 'Self-Evaluation Checklist',
    independentModelLabel: 'Reference Model Sentence',
    independentChecklistLabel: 'Check each criterion:',
    independentPass: 'I met the criteria',
    independentNeedsWork: 'Needs more practice',
    linkedSentencesTitle: 'Linked Core Sentences',
    linkedReadingsTitle: 'Linked Graded Readings',
    openInReader: 'Read in Context',
    practiceInStudy: 'Practice Sentence',
    tierFilterAll: 'All Tiers',
    masteryBadge: 'Target Mastered',
  },
  conjugation: {
    title: 'Conjugation Dojo',
    subtitle: 'Master Japanese verb and adjective inflections systematically.',
    modeExplorer: 'Table Explorer',
    modeDrill: 'Active Drill',
    filterAllClasses: 'All Word Classes',
    selectForm: 'Target Form',
    dictionaryForm: 'Dictionary Form',
    targetForm: 'Transform Into',
    typeAnswerPlaceholder: 'Type the conjugated Japanese form (kana or kanji)…',
    checkAnswer: 'Check Conjugation',
    nextPrompt: 'Next Word',
    showRuleHint: 'Show Formation Rule',
    correctFeedback: 'Exact match! Well conjugated.',
    incorrectFeedback: 'Compare your form with the expected conjugation:',
    expectedAnswer: 'Expected Form',
    sessionScore: 'Accuracy: {correct} / {attempts}',
    streakCount: 'Streak: {count}',
    conjugationTable: 'Full Conjugation Paradigm',
  },
  reading: {
    title: 'Reading Academy',
    subtitle: '260 graded Japanese passages from A1.1 to C1.2 with translations, vocabulary, and comprehension quizzes.',
    tabGraded: 'Graded Library (260)',
    tabPersonal: 'Personal Texts',
    allCollections: 'All Collections',
    allLevels: 'All Courses',
    searchPlaceholder: 'Search reading titles, topics, or Japanese text…',
    passagesCount: '{count} passages',
    readPassage: 'Read Passage',
    completedBadge: 'Passed',
    savedBadge: 'Saved',
    minutesRead: '{min} min read',
    showTranslations: 'Show Translations',
    hideTranslations: 'Hide Translations',
    showFurigana: 'Furigana On',
    hideFurigana: 'Furigana Off',
    vocabPanelTitle: 'Passage Vocabulary',
    grammarHighlightsTitle: 'Grammar Highlights',
    quizTitle: 'Comprehension Check',
    quizSubtitle: 'Verify your understanding of the passage before marking it complete.',
    quizQuestionCounter: 'Question {current} of {total}',
    quizSubmit: 'Submit Answers',
    quizPassed: 'Comprehension passed! Your score has been recorded.',
    quizRetry: 'Review the explanations below and try again.',
    quizScoreSummary: 'Score: {score} / {total}',
    quizExplanation: 'Explanation',
    mineSentence: 'Mine Sentence',
    minedAlready: 'Mined',
    shadowingSection: 'Audio & Shadowing',
    shadowingInstruction: 'Listen sentence by sentence, then record yourself reading aloud to build fluency.',
    personalTitle: 'Personal Imported Texts',
    personalSubtitle: 'Paste any Japanese article or notes to read offline in Bunshō’s calm reader.',
    importTitlePlaceholder: 'Text title…',
    importBodyPlaceholder: 'Paste Japanese text here…',
    importAddButton: 'Save Personal Text',
    personalEmpty: 'No personal texts imported yet.',
    backToPassages: 'All Passages',
    settingLabel: 'Context',
    nextPassage: 'Next Passage',
  },
  reviewHub: {
    title: 'Unified Review Hub',
    subtitle:
      'Two authoritative spaced-repetition systems in one calm workspace: original SM-2 for Sentences and genuine FSRS-4.5 for Grammar targets.',
    allDue: 'Review All Due',
    sentencesOnly: 'Sentences Only (SM-2)',
    grammarOnly: 'Grammar Only (FSRS-4.5)',
    weaknessClinic: 'Mistake & Leech Clinic',
    sentenceQueueLabel: 'Sentence SRS Due',
    grammarQueueLabel: 'Grammar SRS Due',
    overdueLabel: 'overdue',
    fsrsBadge: 'FSRS-4.5',
    sm2Badge: 'Native SM-2',
    noDueTitle: 'All Scheduled Reviews Complete',
    noDueBody:
      'Your Sentence SM-2 and Grammar FSRS-4.5 queues are clear. Explore new units, read graded passages, or activate grammar targets when ready.',
    startSentenceSession: 'Start Sentence Review',
    startGrammarSession: 'Start Grammar Review',
    clinicEmptyTitle: 'No Unresolved Mistakes or Leeches',
    clinicEmptyBody: 'Items missed during quizzes or repeated lapses will appear here for targeted remediation.',
    resolveMistake: 'Mark Resolved',
    dismissMistake: 'Dismiss',
    leechCardsTitle: 'High-Lapse Leech Cards',
    recentMistakesTitle: 'Recent Mistakes to Review',
    reviewCountSummary: '{count} items waiting',
    suspendedLabel: 'Suspended',
  },
  assessments: {
    title: 'Held-Out Assessments & Placement',
    subtitle:
      'Unseen transfer items reserved outside ordinary study discovery. Objective comprehension is strictly separated from rubric-guided self-assessment.',
    placementTab: 'Multidimensional Placement',
    courseTab: 'Course Transfer Checks (A1–C1)',
    historyTab: 'Attempt History',
    heldOutNotice:
      'Held-out items remain excluded from routine library search until attempted. Repeat attempts are transparently labeled as Familiar Reassessment.',
    familiarRetakeBadge: 'Familiar Reassessment',
    unseenBadge: 'Unseen Held-Out',
    objectiveScoreLabel: 'Objectively Scored',
    selfAssessedLabel: 'Rubric Self-Assessed',
    startPlacement: 'Begin Placement Diagnostic',
    retakePlacement: 'Retake Placement',
    startCourseCheck: 'Start Transfer Check',
    retakeCourseCheck: 'Retake Transfer Check',
    submitAssessment: 'Submit & Score',
    objectiveSectionTitle: 'Part 1 · Objective Transfer Items',
    openSectionTitle: 'Part 2 · Open Production & Self-Evaluation',
    openResponsePlaceholder: 'Write your Japanese response here before revealing the rubric and model answer…',
    rubricSelfEvalTitle: 'Post-Submission Rubric Self-Evaluation',
    rubricRevealNotice: 'Model answers and scoring criteria stay hidden until you submit your attempt.',
    modelAnswerLabel: 'Reference Model Answer',
    constraintsLabel: 'Task Constraints',
    languageSwitchSafeNote: 'Switching interface language preserves your active answers and never reveals hidden keys.',
    suggestedPlacementTitle: 'Suggested Starting Courses',
    sentenceCourseLabel: 'Sentence Academy',
    grammarCourseLabel: 'Grammar Academy',
    readingCourseLabel: 'Reading Academy',
    applyPlacement: 'Apply Suggested Focus',
    placementApplied: 'Course focus updated',
    noHistoryTitle: 'No Assessment Attempts Yet',
    noHistoryBody: 'Complete a placement diagnostic or course transfer check to record evidence here.',
    answerRequiredHint: 'Answer all objective questions before submitting.',
    correctLabel: 'Correct',
    incorrectLabel: 'Needs Review',
    yourAnswerLabel: 'Your Answer',
    explanationLabel: 'Explanation',
    questionProgress: '{answered} / {total} answered',
  },
  library: {
    title: 'Personal Study Library',
    subtitle: 'Your saved sentences, mined reading excerpts, bookmarked grammar lessons, and readings.',
    tabFavorites: 'Saved Sentences',
    tabMined: 'Mined Sentences',
    tabGrammar: 'Saved Grammar',
    tabReadings: 'Saved Readings',
    searchPlaceholder: 'Search your saved items and notes…',
    emptyFavorites: 'No saved sentences yet. Bookmark sentences during study to build your personal deck.',
    emptyMined: 'No mined sentences yet. Click “Mine Sentence” while reading passages to save useful lines.',
    emptyGrammar: 'No bookmarked grammar lessons yet.',
    emptyReadings: 'No bookmarked readings yet.',
    personalNoteLabel: 'Personal Note',
    personalNotePlaceholder: 'Add a personal reminder or mnemonic…',
    openSourceReading: 'Open Source Passage',
    studyFavorites: 'Practice Saved Sentences',
    countLabel: '{count} items',
  },
  progress: {
    title: 'Learning Progress & Analytics',
    subtitle: 'Track mastery across all 10 courses, review forecasts, and daily study habits.',
    overviewCardsTitle: 'Overall Snapshot',
    totalStudied: 'Sentences Studied',
    totalMastered: 'Mastered Cards',
    currentStreak: 'Current Streak',
    readingsPassed: 'Readings Passed',
    grammarCompleted: 'Grammar Studied',
    courseMasteryTitle: 'Course Mastery (A1.1–C1.2)',
    forecastTitle: '30-Day Review Forecast',
    forecastSubtitle: 'Projected upcoming SM-2 sentence and FSRS-4.5 grammar reviews.',
    badgesTitle: 'Milestones & Seals',
    activityLogTitle: 'Recent Study Activity',
    conjugationAccuracy: 'Conjugation Dojo Accuracy',
    dueNext30Days: '{count} scheduled in next 30 days',
  },
  settings: {
    title: 'Settings & Preferences',
    subtitle: 'Customize language, furigana, audio, study goals, and local backups.',
    uiLanguageLabel: 'Interface Language (UI)',
    uiLanguageHelp: 'Controls navigation, instructions, grammatical explanations, feedback, and assessment guidance.',
    translationLanguageLabel: 'Translation Display',
    translationLanguageHelp: 'Defaults to your active instructional language. Hide translations for immersion or enable explicit comparison.',
    translationOptionEn: 'English',
    translationOptionKo: 'Korean (한국어)',
    translationOptionDe: 'German (Deutsch)',
    translationOptionBoth: 'Multi-language Comparison',
    translationOptionHidden: 'Hidden (Immersion)',
    presetsTitle: 'Quick Assistance Presets',
    presetBeginner: 'Beginner Assisted',
    presetBalanced: 'Balanced',
    presetImmersion: 'Immersion',
    presetListening: 'Listening Focus',
    furiganaLabel: 'Furigana Reading Aids',
    furiganaAlwaysOn: 'Always On',
    furiganaReveal: 'Reveal on Demand',
    furiganaAlwaysOff: 'Always Off',
    koreanBridgeLabel: 'Show English–Japanese Language Bridge',
    koreanBridgeHelp: 'Display English–Japanese structural comparisons and transfer tips in Grammar & Sentence Lab.',
    audioSectionTitle: 'Audio & Speech Synthesis',
    autoPlayLabel: 'Auto-play Japanese audio on new cards',
    audioSpeedLabel: 'Playback Speed',
    voiceLabel: 'Japanese Voice',
    voiceAuto: 'Automatic (Best ja-JP voice)',
    soundEffectsLabel: 'Subtle Japanese chime effects',
    appearanceTitle: 'Appearance & Seasonal Atmosphere',
    themeLight: 'Washi Light',
    themeDark: 'Sumi Dark',
    seasonalThemeLabel: 'Seasonal Palette (四季)',
    seasonClassic: 'Classic Kyoto',
    seasonSakura: 'Sakura Spring',
    seasonMomiji: 'Momiji Autumn',
    seasonYuki: 'Yuki Winter',
    goalsTitle: 'Daily Goals & SRS Caps',
    dailyNewTargetLabel: 'Daily New Sentences',
    dailyReviewCapLabel: 'Daily Review Cap',
    weeklyDaysTargetLabel: 'Weekly Study Days Goal',
    anchorOnlyLabel: 'Prioritize Core Anchor Sentences in SRS',
    backupSectionTitle: 'Local Data & JSON Backup',
    backupHelp: 'All progress is stored locally in your browser. Export regularly to keep a personal backup.',
    importSuccess: 'Backup restored successfully.',
    importError: 'Could not read backup file. Please choose a valid Bunshō JSON export.',
    dangerZoneTitle: 'Reset Progress',
    resetConfirmPrompt: 'This clears all local review history, bookmarks, and assessments. Export a backup first.',
    resetAllProgress: 'Reset All Local Data',
  },
  modals: {
    globalSearchTitle: 'Quick Curriculum Search',
    globalSearchPlaceholder: 'Search Japanese, English, Korean, or grammar ID (e.g. G042)…',
    globalSearchEmpty: 'No matching sentences, grammar targets, or readings found.',
    globalSearchHint: 'Held-out unseen assessment items are never returned in general search.',
    shortcutsTitle: 'Keyboard Shortcuts',
    shortcutsSubtitle: 'Navigate and study smoothly from the keyboard.',
    shortcutSpace: 'Reveal card / check answer',
    shortcutRate: 'Rate card (1 Again · 2 Hard · 3 Good · 4 Easy)',
    shortcutAudio: 'Replay Japanese audio',
    shortcutSearch: 'Open global search',
    shortcutFurigana: 'Toggle furigana',
    pwaTitle: 'Install THIEPN Japanese for Offline Study',
    pwaBody: 'Add Bunshō to your device for faster launch and full offline access.',
    pwaInstall: 'Install App',
    pwaDismiss: 'Not Now',
    offlineNotice: 'Offline mode active — all local curriculum and SRS data remain available.',
    shodoTitle: 'Brush Writing Practice (Shodō)',
    shodoClear: 'Clear Canvas',
    shodoGuide: 'Trace the character steadily to reinforce stroke balance.',
    charPopoverTitle: 'Character Insight',
    charReading: 'Reading',
    charMeaning: 'Meaning',
  },
};

const KO: UiDictionary = {
  nav: {
    home: '홈',
    curriculum: '커리큘럼',
    grammar: '문법',
    reading: '독해',
    review: '복습',
    assessments: '평가',
    library: '서고',
    progress: '학습기록',
    settings: '설정',
    studyNow: '학습 시작',
    search: '검색',
    searchPlaceholder: '문장, 문법, 독해 지문 검색…',
    switchToKorean: '한국어',
    switchToEnglish: 'English',
    switchToGerman: 'Deutsch',
    languageToggleLabel: '인터페이스 언어 전환',
    selectLanguage: '학습 언어 선택',
    openMenu: '탐색 메뉴 열기',
    closeMenu: '탐색 메뉴 닫기',
  },
  common: {
    returnToOrigin: '이전 학습 화면으로 돌아가기',
    close: '닫기',
    save: '저장',
    saved: '저장됨',
    remove: '제거',
    delete: '삭제',
    edit: '편집',
    done: '완료',
    next: '다음',
    previous: '이전',
    back: '뒤로',
    start: '시작',
    continue: '계속하기',
    submit: '제출하기',
    retry: '다시 풀기',
    clear: '지우기',
    all: '전체',
    loading: '불러오는 중…',
    search: '검색',
    filter: '필터',
    suspend: '보류',
    resume: '재개',
    undo: '마지막 복습 되돌리기',
    cancel: '취소',
    confirm: '확인',
    reset: '초기화',
    exportBackup: 'JSON 백업 내보내기',
    importBackup: 'JSON 백업 불러오기',
    copy: '복사',
    copied: '복사됨',
    listen: '듣기',
    slowAudio: '느리게',
    playAudio: '음성 재생',
    stopAudio: '음성 정지',
    record: '음성 녹음',
    stopRecording: '녹음 중지',
    playRecording: '녹음 듣기',
    showAnswer: '정답 보기',
    hideAnswer: '정답 숨기기',
    showHint: '힌트 보기',
    hideHint: '힌트 숨기기',
    sentences: '문장',
    readings: '독해 지문',
    grammarTargets: '문법 항목',
    units: '단원',
    courses: '코스',
    mastered: '완전 숙달',
    studied: '학습 완료',
    due: '복습 대기',
    unseen: '미학습',
    difficult: '어려움',
    notOfficialCefr:
      '분쇼(Bunshō) 내부 커리큘럼 지표이며 공식 CEFR 또는 JLPT 자격 인증이 아닙니다.',
  },
  home: {
    heroEyebrow: '체계적 일본어 완성 · A1.1–C1.2',
    heroTitle: '문장·문법·독해로 실전 일본어 감각을 쌓으세요.',
    heroSubtitle:
      '5,420개의 핵심 문장, 420개의 정규 문법 항목, 260편의 단계별 독해 지문을 두 개의 간격 반복 엔진으로 학습합니다.',
    continueStudy: '학습 이어가기',
    startReview: '통합 복습 열기',
    exploreCurriculum: '커리큘럼 보기',
    dailyGoal: '오늘의 목표',
    dailyNewLabel: '오늘의 신규 문장',
    dailyReviewLabel: '완료한 복습',
    streakLabel: '연속 학습',
    daysUnit: '일',
    todayComplete: '오늘의 학습 목표 달성',
    threeAcademiesTitle: '세 가지 통합 아카데미',
    sentenceAcademyTitle: '문장 아카데미',
    sentenceAcademyDesc: '후리가나, 음성, SM-2 간격 반복, 문장 분석실이 결합된 5,420개의 실전 문장.',
    grammarAcademyTitle: '문법 아카데미',
    grammarAcademyDesc: '112개 체계적 단원 강의, 420개 핵심 문법, 한국어 비교 브리지, 활용 도장.',
    readingAcademyTitle: '독해 아카데미',
    readingAcademyDesc: '8개 주제 컬렉션의 260편 단계별 지문과 문단별 한국어 번역·이해력 퀴즈.',
    guidedPathTitle: '추천 일일 학습 루틴',
    step1Title: '1. 예정 복습 먼저 비우기',
    step1Desc: '문장 SM-2와 문법 FSRS-4.5 대기열을 정리해 장기 기억을 단단히 유지합니다.',
    step2Title: '2. 신규 단원 문장 익히기',
    step2Desc: '듣기·조사 빈칸·어순 배열과 한국어 구조 비교로 문맥 속 문법을 체화합니다.',
    step3Title: '3. 독해 지문으로 확장하기',
    step3Desc: '배운 어휘와 문법을 실제 글 속에서 읽고 독해 문제로 점검합니다.',
    skillDrillsTitle: '집중 스킬 훈련',
    drillCloze: '조사 빈칸 채우기',
    drillScramble: '문장 어순 배열',
    drillListening: '청해 우선 훈련',
    drillConjugation: '활용 도장',
    omikujiTitle: '오늘의 오미쿠지',
    omikujiSubtitle: '오늘의 일본어 학습 격언을 뽑아 보세요',
    drawOmikuji: '운세 뽑기',
    dailyFortuneDrawn: '오늘의 학습 격언',
    emaTitle: '학습 다짐 (에마)',
    emaPlaceholder: '일본어 학습 목표를 적어 두세요…',
    emaSaved: '다짐이 기기에 저장되었습니다',
    openAcademy: '열기',
    dueCountBadge: '{count}개 대기',
  },
  curriculum: {
    title: '커리큘럼 로드맵',
    subtitle: 'A1.1부터 C1.2까지 이어지는 10개 코스와 112개 순차 단원.',
    tabUnits: '단원 목록',
    tabDialogues: '상황별 회화',
    tabGrammar: '문법 지도',
    tabKanaKanji: '가나·한자',
    courseOverview: '코스 개요',
    selectCourse: '코스 선택',
    unitProgress: '{studied} / {total} 학습',
    studyUnit: '단원 학습',
    practiceUnit: '자유 연습',
    unitQuickCheck: '단원 점검',
    openGrammarLesson: '문법 강의',
    canDoLabel: '달성 목표 (Can-Do)',
    grammarFocusLabel: '핵심 문법',
    prerequisitesLabel: '선수 학습',
    sentenceCountLabel: '{count}개 문장',
    dialoguesTitle: '상황별 실전 회화',
    dialoguesSubtitle: '각 수준에 맞춘 자연스러운 대화를 들으며 억양과 흐름을 익히세요.',
    markDialogueComplete: '완료 표시',
    dialogueCompleted: '학습 완료',
    playDialogue: '대화 듣기',
    kanaKanjiTitle: '가나·한자 쓰기 연습실',
    kanaKanjiSubtitle: '히라가나·가타카나와 필수 한자의 음훈·획순을 익히세요.',
    hiraganaTab: '히라가나',
    katakanaTab: '가타카나',
    kanjiTab: '필수 한자',
    strokePractice: '붓글씨 연습',
    searchUnitsPlaceholder: '단원 제목, 주제, 문법으로 검색…',
    noMatchingUnits: '검색 조건에 맞는 단원이 없습니다.',
  },
  study: {
    modeLearnNew: '신규 학습',
    modeDailyReview: '일일 복습',
    modeFreePractice: '자유 연습',
    formatFlashcard: '플래시카드',
    formatListening: '청해 우선',
    formatCloze: '조사 빈칸',
    formatScramble: '어순 배열',
    revealAnswer: '정답 확인',
    revealFurigana: '후리가나 표시',
    hideFurigana: '후리가나 숨기기',
    showTranslation: '번역 보기',
    hideTranslation: '번역 숨기기',
    translationHiddenNotice: '몰입 모드에서 번역이 숨겨져 있습니다. 클릭하면 잠시 확인할 수 있습니다.',
    rateAgain: '다시',
    rateHard: '어려움',
    rateGood: '알맞음',
    rateEasy: '쉬움',
    rateAgainHint: '곧 다시 복습',
    rateHardHint: '짧은 간격',
    rateGoodHint: '표준 SM-2',
    rateEasyHint: '긴 간격',
    nextCard: '다음 카드',
    sessionCompleteTitle: '학습 세션 완료',
    sessionCompleteSubtitle: '수고하셨습니다! 복습 일정과 학습 기록이 기기에 안전하게 저장되었습니다.',
    cardsCompleted: '학습한 카드',
    accuracyLabel: '회상 성공률',
    returnHome: '홈으로 돌아가기',
    continueStudying: '한 세트 더 학습',
    clozePrompt: '문장을 완성하는 알맞은 조사를 선택하세요:',
    clozeCheck: '조사 확인',
    clozeCorrect: '정확합니다! 조사가 앞말과 서술어를 어떻게 연결하는지 확인해 보세요.',
    clozeIncorrect: '아쉽습니다. 문장 분석에서 목표 조사의 쓰임을 비교해 보세요.',
    scramblePrompt: '일본어 어절을 자연스러운 어순으로 배열하세요:',
    scrambleReset: '배열 초기화',
    scrambleCheck: '어순 확인',
    scrambleCorrect: '자연스러운 일본어 어순입니다!',
    scrambleIncorrect: '수식어 위치와 조사 결합을 다시 확인해 보세요.',
    listeningPrompt: '텍스트를 보기 전에 음성을 먼저 집중해서 들어 보세요.',
    listeningReveal: '일본어 문장·뜻 보기',
    shadowingTitle: '섀도잉 따라 말하기',
    shadowingHint: '문장을 소리 내어 녹음해 보고 억양과 리듬을 비교해 보세요.',
    micUnavailable: '이 브라우저에서는 마이크 녹음을 사용할 수 없습니다.',
    favoriteAdd: '서고에 저장',
    favoriteRemove: '서고에서 제거',
    openSentenceLab: '문장 분석실',
    closeSentenceLab: '분석실 닫기',
    cardProgress: '{total}개 중 {current}번째 카드',
    noCardsTitle: '현재 대기 중인 카드가 없습니다',
    noCardsBody: '필터를 조정하거나 다른 단원을 선택해 학습을 이어가세요.',
    filtersTitle: '자유 연습 필터',
    filterAllLevels: '전체 코스',
    filterAllUnits: '전체 단원',
    filterAllTopics: '전체 주제',
    filterFavoritesOnly: '저장한 즐겨찾기만',
    filterApply: '필터 적용',
    keyboardHint: 'Space: 확인 · 1–4: 평가 · R: 음성 듣기',
  },
  sentenceLab: {
    title: '문장 분석실',
    translationEn: '영어 번역',
    translationKo: '한국어 번역',
    translationDe: '독일어 번역',
    koreanStructuralNote: '한국어 구조 비교 노트',
    grammarTags: '문법 태그',
    canonicalTargets: '연결된 정규 문법 항목',
    vocabBreakdown: '핵심 어휘',
    tokenBreakdown: '읽기 및 후리가나 분절',
    registerLabel: '문체·격식',
    topicLabel: '주제',
    situationLabel: '상황',
    openInGrammar: '문법 자세히 보기',
    anchorBadge: '핵심 앵커',
  },
  grammar: {
    title: '문법 아카데미',
    subtitle: '112개 단원 문법 강의, 420개 정규 문법 항목(G001–G420), 한국어 비교 브리지, 활용 도장.',
    tabExplorer: '문법 강의 탐색',
    tabContrasts: '대조 문법',
    tabConjugation: '활용 도장',
    tabReview: '문법 복습 (FSRS-4.5)',
    searchPlaceholder: '문법 강의, 표현, G001–G420 검색…',
    allLevels: '전체 코스',
    lessonCountLabel: '{count}개 강의',
    targetCountLabel: '{count}개 문법 항목',
    activateSrs: '문법 복습에 추가',
    srsActive: '문법 복습 활성됨',
    markComplete: '강의 학습 완료',
    completed: '학습 완료',
    saveLesson: '북마크',
    savedLesson: '북마크됨',
    formationRule: '접속·형태 규칙',
    coreExplanation: '핵심 문법 설명',
    keyTip: '핵심 학습 팁',
    registerNote: '문체 및 사용 맥락',
    koreanBridgeTitle: '한국어 비교 브리지',
    koreanPatternLabel: '대응하는 한국어 표현',
    koreanComparisonLabel: '구조 비교 해설',
    koreanWarningLabel: '간섭·오적용 주의',
    examplesTitle: '핵심 예문',
    linkedTargetsTitle: '이 단원의 정규 문법 항목',
    contrastsTitle: '대조 문법 연구실',
    contrastsSubtitle: '자주 혼동되는 일본어 표현을 한국어 비교 관점과 함께 나란히 정리했습니다.',
    contrastKoreanTitle: '한국어 대조 해설',
    contrastRuleA: '표현 A',
    contrastRuleB: '표현 B',
    reviewTitle: '문법 간격 반복 복습 (FSRS-4.5)',
    reviewSubtitle: '활성화한 문법 강의를 FSRS-4.5 알고리즘으로 최적의 시점에 복습합니다.',
    noGrammarDue: '복습 대기 중인 문법이 없습니다',
    noGrammarDueBody: '문법 강의 탐색에서 원하는 단원을 FSRS-4.5 복습 대기열에 추가해 보세요.',
    fsrsIntervalLabel: '다음 FSRS 복습 간격',
    showLessonDetails: '해설 및 예문 확인하기',
  },
  workbench: {
    title: '문법 항목 심화 워크벤치',
    subtitle: '420개 전체 정규 문법 항목(G001–G420)에 대한 상세 해설·한국어 비교·단계별 연습.',
    selectTargetPrompt: '문법 항목 선택',
    searchTargetPlaceholder: 'G001–G420 번호, 문형, 의미 검색…',
    tabLearn: '상세 해설',
    tabKoreanBridge: '한국어 브리지',
    tabGuidedPractice: '유도 연습',
    tabIndependent: '자율 응용',
    tabCorpusLinks: '연계 예문·독해',
    meaningLabel: '핵심 의미 및 기능',
    formationLabel: '접속 및 활용 형태',
    restrictionsLabel: '사용 제약 및 주의점',
    registerLabel: '격식 및 화용 맥락',
    contrastLabel: '유사 문형과의 차이',
    commonMistakeLabel: '자주 하는 실수',
    koreanPatternLabel: '대응 한국어 문형',
    koreanComparisonLabel: '한국어 구조 전이 해설',
    falseFriendLabel: '오적용·간섭 경고',
    guidedPromptLabel: '유도 확인 문제',
    guidedCheck: '정답 확인',
    guidedCorrect: '정확합니다! 목표 문법을 알맞게 적용했습니다.',
    guidedIncorrect: '아래 접속 규칙과 해설을 다시 확인해 보세요.',
    guidedHint: '문법 힌트 보기',
    independentPromptLabel: '자율 작문·응용 과제',
    independentPlaceholder: '이 문법을 사용해 직접 일본어 문장을 작성해 보세요…',
    independentSubmit: '모범 답안과 비교하기',
    independentSelfCheck: '자기 점검 체크리스트',
    independentModelLabel: '참고 모범 문장',
    independentChecklistLabel: '각 기준을 직접 점검해 보세요:',
    independentPass: '기준을 충족했습니다',
    independentNeedsWork: '보완이 필요합니다',
    linkedSentencesTitle: '연계 핵심 문장',
    linkedReadingsTitle: '연계 독해 지문',
    openInReader: '독해에서 읽기',
    practiceInStudy: '문장 학습하기',
    tierFilterAll: '전체 등급',
    masteryBadge: '항목 숙달',
  },
  conjugation: {
    title: '활용 도장 (Conjugation Dojo)',
    subtitle: '일본어 동사·형용사의 활용 변화를 체계적으로 훈련합니다.',
    modeExplorer: '활용표 탐색',
    modeDrill: '실전 변환 드릴',
    filterAllClasses: '전체 품사',
    selectForm: '목표 활용형',
    dictionaryForm: '사전형',
    targetForm: '변환할 활용형',
    typeAnswerPlaceholder: '활용된 일본어 형태를 입력하세요 (가나/한자)…',
    checkAnswer: '활용 확인',
    nextPrompt: '다음 단어',
    showRuleHint: '변환 규칙 보기',
    correctFeedback: '정확합니다! 완벽한 활용입니다.',
    incorrectFeedback: '정답 활용형과 비교해 보세요:',
    expectedAnswer: '정답 활용형',
    sessionScore: '정답률: {correct} / {attempts}',
    streakCount: '연속 정답: {count}',
    conjugationTable: '전체 활용표',
  },
  reading: {
    title: '독해 아카데미',
    subtitle: 'A1.1–C1.2 단계별 260편의 일본어 지문과 문단별 한국어 번역·어휘·독해 문제.',
    tabGraded: '단계별 지문 (260)',
    tabPersonal: '내 지문 불러오기',
    allCollections: '전체 컬렉션',
    allLevels: '전체 코스',
    searchPlaceholder: '지문 제목, 주제, 일본어 본문 검색…',
    passagesCount: '{count}편의 지문',
    readPassage: '지문 읽기',
    completedBadge: '통과 완료',
    savedBadge: '저장됨',
    minutesRead: '약 {min}분 읽기',
    showTranslations: '번역 표시',
    hideTranslations: '번역 숨기기',
    showFurigana: '후리가나 켜기',
    hideFurigana: '후리가나 끄기',
    vocabPanelTitle: '지문 핵심 어휘',
    grammarHighlightsTitle: '핵심 문법 포인트',
    quizTitle: '독해 이해력 점검',
    quizSubtitle: '지문의 내용을 정확히 이해했는지 객관식 문제로 확인해 보세요.',
    quizQuestionCounter: '{total}문항 중 {current}번',
    quizSubmit: '답안 제출',
    quizPassed: '독해 점검을 통과했습니다! 기록이 저장되었습니다.',
    quizRetry: '아래 해설을 확인한 뒤 다시 도전해 보세요.',
    quizScoreSummary: '점수: {score} / {total}',
    quizExplanation: '해설',
    mineSentence: '문장 채집',
    minedAlready: '채집 완료',
    shadowingSection: '음성 듣기 & 섀도잉',
    shadowingInstruction: '문단별 음성을 들은 뒤 소리 내어 녹음하며 자연스러운 읽기 속도를 길러 보세요.',
    personalTitle: '개인 텍스트 읽기',
    personalSubtitle: '원하는 일본어 기사나 메모를 붙여넣어 오프라인 리더에서 편하게 읽어 보세요.',
    importTitlePlaceholder: '글 제목…',
    importBodyPlaceholder: '여기에 일본어 본문을 붙여넣으세요…',
    importAddButton: '내 서고에 저장',
    personalEmpty: '아직 등록한 개인 지문이 없습니다.',
    backToPassages: '지문 목록으로',
    settingLabel: '상황·배경',
    nextPassage: '다음 지문',
  },
  reviewHub: {
    title: '통합 복습 허브',
    subtitle:
      '두 개의 독립된 간격 반복 엔진을 한 화면에서 관리합니다: 기존 문장 SM-2와 문법 전용 FSRS-4.5.',
    allDue: '전체 복습 시작',
    sentencesOnly: '문장만 복습 (SM-2)',
    grammarOnly: '문법만 복습 (FSRS-4.5)',
    weaknessClinic: '오답·취약 클리닉',
    sentenceQueueLabel: '문장 복습 대기 (SM-2)',
    grammarQueueLabel: '문법 복습 대기 (FSRS-4.5)',
    overdueLabel: '기한 경과',
    fsrsBadge: 'FSRS-4.5 표준',
    sm2Badge: '기존 SM-2 보존',
    noDueTitle: '예정된 복습을 모두 마쳤습니다',
    noDueBody:
      '문장 SM-2와 문법 FSRS-4.5 복습 대기열이 모두 비었습니다. 새 단원을 학습하거나 독해 아카데미에서 지문을 읽어 보세요.',
    startSentenceSession: '문장 복습 시작',
    startGrammarSession: '문법 복습 시작',
    clinicEmptyTitle: '해결할 오답이나 취약 카드가 없습니다',
    clinicEmptyBody: '퀴즈 오답이나 반복적으로 잊은 문장이 생기면 이곳에서 집중 복습할 수 있습니다.',
    resolveMistake: '해결 완료',
    dismissMistake: '숨기기',
    leechCardsTitle: '반복 오답 취약 카드',
    recentMistakesTitle: '최근 오답 노트',
    reviewCountSummary: '{count}개 항목 대기',
    suspendedLabel: '보류됨',
  },
  assessments: {
    title: '비공개 전이 평가 & 레벨 진단',
    subtitle:
      '일반 학습 검색에서 분리된 평가 전용 문항으로 실력을 점검합니다. 객관식 이해 점수와 루브릭 기반 자기평가를 명확히 구분합니다.',
    placementTab: '다차원 레벨 진단',
    courseTab: '코스별 전이 평가 (A1–C1)',
    historyTab: '평가 응시 기록',
    heldOutNotice:
      '평가 문항은 최초 응시 전까지 일반 예문 검색에 노출되지 않으며, 재응시 시 "기출 재평가"로 투명하게 표시됩니다.',
    familiarRetakeBadge: '기출 재평가',
    unseenBadge: '미공개 전이 문항',
    objectiveScoreLabel: '객관식 평가',
    selfAssessedLabel: '루브릭 자기평가',
    startPlacement: '레벨 진단 시작',
    retakePlacement: '레벨 진단 다시 보기',
    startCourseCheck: '코스 평가 시작',
    retakeCourseCheck: '코스 평가 재응시',
    submitAssessment: '제출 및 채점',
    objectiveSectionTitle: '1부 · 객관식 전이 문항',
    openSectionTitle: '2부 · 서술형 산출 및 자기평가',
    openResponsePlaceholder: '루브릭과 모범 답안을 보기 전에 직접 일본어 답안을 작성하세요…',
    rubricSelfEvalTitle: '제출 후 루브릭 자기평가',
    rubricRevealNotice: '모범 답안과 채점 기준은 답안을 제출하기 전까지 비공개로 유지됩니다.',
    modelAnswerLabel: '참고 모범 답안',
    constraintsLabel: '과제 조건',
    languageSwitchSafeNote: '평가 도중 UI 언어를 바꿔도 작성 중인 답안은 유지되며 비공개 정답은 노출되지 않습니다.',
    suggestedPlacementTitle: '추천 시작 코스',
    sentenceCourseLabel: '문장 아카데미',
    grammarCourseLabel: '문법 아카데미',
    readingCourseLabel: '독해 아카데미',
    applyPlacement: '추천 코스 적용하기',
    placementApplied: '추천 학습 코스가 적용되었습니다',
    noHistoryTitle: '아직 응시한 평가 기록이 없습니다',
    noHistoryBody: '레벨 진단이나 코스별 전이 평가를 완료하면 이곳에 학습 근거가 누적됩니다.',
    answerRequiredHint: '제출하기 전에 모든 객관식 문항에 답해 주세요.',
    correctLabel: '정답',
    incorrectLabel: '복습 필요',
    yourAnswerLabel: '내 답안',
    explanationLabel: '해설',
    questionProgress: '{total}문항 중 {answered}문항 응답',
  },
  library: {
    title: '개인 학습 서고',
    subtitle: '저장한 문장, 독해에서 채집한 표현, 북마크한 문법 강의와 지문을 한곳에 모았습니다.',
    tabFavorites: '저장한 문장',
    tabMined: '채집한 문장',
    tabGrammar: '저장한 문법',
    tabReadings: '저장한 독해',
    searchPlaceholder: '저장한 항목이나 개인 메모 검색…',
    emptyFavorites: '저장한 문장이 아직 없습니다. 학습 중 별표를 눌러 나만의 복습 덱을 만들어 보세요.',
    emptyMined: '채집한 문장이 아직 없습니다. 독해 지문에서 “문장 채집”을 눌러 마음에 드는 문장을 저장하세요.',
    emptyGrammar: '북마크한 문법 강의가 아직 없습니다.',
    emptyReadings: '저장한 독해 지문이 아직 없습니다.',
    personalNoteLabel: '개인 메모',
    personalNotePlaceholder: '기억을 돕는 메모나 주의할 점을 남겨 두세요…',
    openSourceReading: '원본 지문 열기',
    studyFavorites: '저장한 문장 집중 연습',
    countLabel: '{count}개 항목',
  },
  progress: {
    title: '학습 통계 및 성취 기록',
    subtitle: '10개 코스 전체 숙달도, 30일 복습 예측, 일일 학습 습관을 확인합니다.',
    overviewCardsTitle: '전체 학습 현황',
    totalStudied: '학습한 문장',
    totalMastered: '숙달한 카드',
    currentStreak: '연속 학습일',
    readingsPassed: '통과한 독해',
    grammarCompleted: '완료한 문법',
    courseMasteryTitle: '코스별 숙달도 (A1.1–C1.2)',
    forecastTitle: '향후 30일 복습 예측',
    forecastSubtitle: '예정된 문장 SM-2 및 문법 FSRS-4.5 복습량 추이입니다.',
    badgesTitle: '학습 인장 및 마일스톤',
    activityLogTitle: '최근 학습 활동',
    conjugationAccuracy: '활용 도장 정답률',
    dueNext30Days: '향후 30일간 {count}개 예정',
  },
  settings: {
    title: '환경 설정',
    subtitle: '인터페이스 언어, 후리가나, 음성, 학습 목표 및 로컬 백업을 관리합니다.',
    uiLanguageLabel: '인터페이스 언어 (UI)',
    uiLanguageHelp: '메뉴, 학습 안내, 문법 해설, 피드백, 평가 지침의 표시 언어를 선택합니다.',
    translationLanguageLabel: '번역 표시 설정',
    translationLanguageHelp: '기본적으로 선택한 학습 언어 번역만 표시됩니다. 몰입 모드로 숨기거나 비교 표시를 선택할 수 있습니다.',
    translationOptionEn: '영어 (English)',
    translationOptionKo: '한국어',
    translationOptionDe: '독일어 (Deutsch)',
    translationOptionBoth: '다국어 비교 표시',
    translationOptionHidden: '숨김 (일본어 몰입)',
    presetsTitle: '학습 보조 프리셋',
    presetBeginner: '입문자 보조',
    presetBalanced: '균형 학습',
    presetImmersion: '일본어 몰입',
    presetListening: '청해 집중',
    furiganaLabel: '후리가나 읽기 보조',
    furiganaAlwaysOn: '항상 표시',
    furiganaReveal: '필요 시 표시',
    furiganaAlwaysOff: '항상 숨기기',
    koreanBridgeLabel: '한국어 비교 브리지 표시',
    koreanBridgeHelp: '문법 아카데미와 문장 분석실에 한국어 구조 비교 및 간섭 주의를 표시합니다.',
    audioSectionTitle: '음성 및 읽기 속도',
    autoPlayLabel: '새 카드에서 일본어 음성 자동 재생',
    audioSpeedLabel: '음성 재생 속도',
    voiceLabel: '일본어 음성 선택',
    voiceAuto: '자동 선택 (최적 일본어 음성)',
    soundEffectsLabel: '은은한 전통 효과음 사용',
    appearanceTitle: '화면 테마 및 사계절 분위기',
    themeLight: '화지 라이트',
    themeDark: '먹빛 다크',
    seasonalThemeLabel: '사계절 팔레트 (四季)',
    seasonClassic: '교토 클래식',
    seasonSakura: '사쿠라 봄',
    seasonMomiji: '단풍 가을',
    seasonYuki: '설경 겨울',
    goalsTitle: '일일 목표 및 복습 한도',
    dailyNewTargetLabel: '일일 신규 문장 목표',
    dailyReviewCapLabel: '일일 최대 복습 수',
    weeklyDaysTargetLabel: '주간 학습 목표 일수',
    anchorOnlyLabel: '핵심 앵커 문장 위주로 SRS 우선 배정',
    backupSectionTitle: '로컬 데이터 및 JSON 백업',
    backupHelp: '모든 학습 기록은 브라우저에 로컬 저장됩니다. 정기적으로 JSON 백업을 보관하세요.',
    importSuccess: '백업 데이터를 성공적으로 복원했습니다.',
    importError: '백업 파일을 읽을 수 없습니다. 올바른 Bunshō JSON 파일인지 확인해 주세요.',
    dangerZoneTitle: '학습 데이터 초기화',
    resetConfirmPrompt: '모든 로컬 복습 기록, 북마크, 평가 이력이 삭제됩니다. 먼저 백업을 내보내세요.',
    resetAllProgress: '모든 로컬 데이터 초기화',
  },
  modals: {
    globalSearchTitle: '커리큘럼 통합 검색',
    globalSearchPlaceholder: '일본어, 한국어, 영어 또는 문법 번호(예: G042) 검색…',
    globalSearchEmpty: '검색 조건에 맞는 문장, 문법, 독해 지문이 없습니다.',
    globalSearchHint: '미공개 평가 문항은 일반 검색 결과에 노출되지 않습니다.',
    shortcutsTitle: '키보드 단축키',
    shortcutsSubtitle: '키보드만으로 빠르고 편안하게 학습하세요.',
    shortcutSpace: '카드 뒤집기 / 정답 확인',
    shortcutRate: '카드 평가 (1 다시 · 2 어려움 · 3 알맞음 · 4 쉬움)',
    shortcutAudio: '일본어 음성 다시 듣기',
    shortcutSearch: '통합 검색 열기',
    shortcutFurigana: '후리가나 전환',
    pwaTitle: '오프라인 학습용 앱 설치',
    pwaBody: 'Bunshō를 기기에 설치하면 더 빠르게 실행하고 오프라인에서도 학습할 수 있습니다.',
    pwaInstall: '앱 설치',
    pwaDismiss: '나중에',
    offlineNotice: '오프라인 상태입니다 — 저장된 커리큘럼과 복습 기록은 계속 사용할 수 있습니다.',
    shodoTitle: '붓글씨 쓰기 연습 (書道)',
    shodoClear: '화선지 비우기',
    shodoGuide: '획의 균형을 느끼며 천천히 따라 써 보세요.',
    charPopoverTitle: '문자 정보',
    charReading: '읽기',
    charMeaning: '의미',
  },
};

const DE: UiDictionary = {
  nav: {
    home: 'Heute',
    curriculum: 'Lehrplan',
    grammar: 'Grammatik',
    reading: 'Lesen',
    review: 'Wiederholen',
    assessments: 'Tests',
    library: 'Bibliothek',
    progress: 'Fortschritt',
    settings: 'Einstellungen',
    studyNow: 'Jetzt lernen',
    search: 'Suchen',
    searchPlaceholder: 'Sätze, Grammatik, Lesetexte durchsuchen…',
    switchToKorean: '한국어',
    switchToEnglish: 'English',
    switchToGerman: 'Deutsch',
    languageToggleLabel: 'Unterrichtssprache wechseln',
    selectLanguage: 'Unterrichtssprache wählen',
    openMenu: 'Navigationsmenü öffnen',
    closeMenu: 'Navigationsmenü schließen',
  },
  common: {
    returnToOrigin: 'Zur vorherigen Ansicht zurückkehren',
    close: 'Schließen',
    save: 'Speichern',
    saved: 'Gespeichert',
    remove: 'Entfernen',
    delete: 'Löschen',
    edit: 'Bearbeiten',
    done: 'Fertig',
    next: 'Weiter',
    previous: 'Zurück',
    back: 'Zurück',
    start: 'Starten',
    continue: 'Fortsetzen',
    submit: 'Absenden',
    retry: 'Erneut versuchen',
    clear: 'Leeren',
    all: 'Alle',
    loading: 'Wird geladen…',
    search: 'Suchen',
    filter: 'Filtern',
    suspend: 'Pausieren',
    resume: 'Fortsetzen',
    undo: 'Letzte Bewertung rückgängig',
    cancel: 'Abbrechen',
    confirm: 'Bestätigen',
    reset: 'Zurücksetzen',
    exportBackup: 'JSON-Sicherung exportieren',
    importBackup: 'JSON-Sicherung importieren',
    copy: 'Kopieren',
    copied: 'Kopiert',
    listen: 'Anhören',
    slowAudio: 'Langsam',
    playAudio: 'Audio abspielen',
    stopAudio: 'Audio stoppen',
    record: 'Stimme aufnehmen',
    stopRecording: 'Aufnahme stoppen',
    playRecording: 'Aufnahme abspielen',
    showAnswer: 'Antwort anzeigen',
    hideAnswer: 'Antwort verbergen',
    showHint: 'Hinweis anzeigen',
    hideHint: 'Hinweis verbergen',
    sentences: 'Sätze',
    readings: 'Lesetexte',
    grammarTargets: 'Grammatikziele',
    units: 'Lektionen',
    courses: 'Kurse',
    mastered: 'Gemeistert',
    studied: 'Gelernt',
    due: 'Fällig',
    unseen: 'Neu',
    difficult: 'Schwierig',
    notOfficialCefr:
      'Interne Bunshō-Lernstufen — keine offizielle GER- oder JLPT-Zertifizierung.',
  },
  home: {
    heroEyebrow: 'Systematisch Japanisch meistern · A1.1–C1.2',
    heroTitle: 'Echtes Japanisch durch Sätze, Grammatik und Lesepraxis aufbauen.',
    heroSubtitle:
      'Lerne mit 5.420 kuratierten Sätzen, 420 Grammatikzielen und 260 gestuften Lesetexten sowie zwei abgestimmten Spaced-Repetition-Systemen.',
    continueStudy: 'Weiterlernen',
    startReview: 'Wiederholung öffnen',
    exploreCurriculum: 'Lehrplan erkunden',
    dailyGoal: 'Tagesziel',
    dailyNewLabel: 'Heute neu',
    dailyReviewLabel: 'Wiederholt',
    streakLabel: 'Lernserie',
    daysUnit: 'Tage',
    todayComplete: 'Tagesziel erreicht',
    threeAcademiesTitle: 'Drei vernetzte Lernbereiche',
    sentenceAcademyTitle: 'Satz-Akademie',
    sentenceAcademyDesc: '5.420 kontextbezogene japanische Sätze mit Furigana, Audio, SM-2-Wiederholung und Satzanalyse.',
    grammarAcademyTitle: 'Grammatik-Akademie',
    grammarAcademyDesc: '112 strukturierte Lektionen, 420 Grammatikziele, Deutsch–Japanisch-Sprachbrücke und Konjugations-Dojo.',
    readingAcademyTitle: 'Lese-Akademie',
    readingAcademyDesc: '260 gestufte Lesetexte in 8 Sammlungen mit Absatzübersetzungen und Verständnisfragen.',
    guidedPathTitle: 'Empfohlener Tagesrhythmus',
    step1Title: '1. Fällige Wiederholungen abschließen',
    step1Desc: 'Halte dein Wissen in der Satz-SM-2- und Grammatik-FSRS-4.5-Warteschlange frisch.',
    step2Title: '2. Neue Lektionssätze lernen',
    step2Desc: 'Verinnerliche Grammatik im Kontext mit Hörübungen, Lückentexten und Satzanalyse.',
    step3Title: '3. Lesen & festigen',
    step3Desc: 'Wende Wortschatz und Strukturen in einem gestuften Lesetext samt Kurztest an.',
    skillDrillsTitle: 'Gezieltes Fertigkeitstraining',
    drillCloze: 'Partikel-Lückentext',
    drillScramble: 'Satzbau-Übung',
    drillListening: 'Hörverstehen zuerst',
    drillConjugation: 'Konjugations-Dojo',
    omikujiTitle: 'Tages-Omikuji',
    omikujiSubtitle: 'Ziehe ein japanisches Lernsprichwort für heute',
    drawOmikuji: 'Spruch ziehen',
    dailyFortuneDrawn: 'Heutiger Spruch',
    emaTitle: 'Lernvorsatz (Ema)',
    emaPlaceholder: 'Notiere dein persönliches Japanisch-Lernziel…',
    emaSaved: 'Vorsatz lokal gespeichert',
    openAcademy: 'Öffnen',
    dueCountBadge: '{count} fällig',
  },
  curriculum: {
    title: 'Lehrplan-Übersicht',
    subtitle: '10 Kurse und 112 aufeinander aufbauende Lektionen von A1.1 bis C1.2.',
    tabUnits: 'Lektionen',
    tabDialogues: 'Dialoge',
    tabGrammar: 'Grammatikkarte',
    tabKanaKanji: 'Kana und Kanji',
    courseOverview: 'Kursübersicht',
    selectCourse: 'Kurs auswählen',
    unitProgress: '{studied} / {total} gelernt',
    studyUnit: 'Lektion lernen',
    practiceUnit: 'Freies Üben',
    unitQuickCheck: 'Lektionstest',
    openGrammarLesson: 'Grammatiklektion',
    canDoLabel: 'Lernziel (Kann-Beschreibung)',
    grammarFocusLabel: 'Grammatikschwerpunkt',
    prerequisitesLabel: 'Voraussetzungen',
    sentenceCountLabel: '{count} Sätze',
    dialoguesTitle: 'Alltagsdialoge',
    dialoguesSubtitle: 'Höre realistische Gespräche passend zu jeder Niveaustufe.',
    markDialogueComplete: 'Als abgeschlossen markieren',
    dialogueCompleted: 'Abgeschlossen',
    playDialogue: 'Dialog abspielen',
    kanaKanjiTitle: 'Kana- & Kanji-Schreibstudio',
    kanaKanjiSubtitle: 'Wiederhole Kana-Lesungen, Kern-Kanji und übe die Strichführung mit dem Pinsel.',
    hiraganaTab: 'Hiragana',
    katakanaTab: 'Katakana',
    kanjiTab: 'Kern-Kanji',
    strokePractice: 'Pinselübung',
    searchUnitsPlaceholder: 'Lektionen nach Titel, Thema oder Grammatik filtern…',
    noMatchingUnits: 'Keine passenden Lektionen gefunden.',
  },
  study: {
    modeLearnNew: 'Neu lernen',
    modeDailyReview: 'Tageswiederholung',
    modeFreePractice: 'Freies Üben',
    formatFlashcard: 'Lernkarte',
    formatListening: 'Hören zuerst',
    formatCloze: 'Partikel-Lücke',
    formatScramble: 'Satz ordnen',
    revealAnswer: 'Antwort zeigen',
    revealFurigana: 'Furigana einblenden',
    hideFurigana: 'Furigana ausblenden',
    showTranslation: 'Übersetzung anzeigen',
    hideTranslation: 'Übersetzung ausblenden',
    translationHiddenNotice: 'Übersetzungen sind ausgeblendet (Immersionsmodus). Zum vorübergehenden Anzeigen klicken.',
    rateAgain: 'Nochmal',
    rateHard: 'Schwer',
    rateGood: 'Gut',
    rateEasy: 'Leicht',
    rateAgainHint: 'Bald wiederholen',
    rateHardHint: 'Kürzeres Intervall',
    rateGoodHint: 'Normales SM-2',
    rateEasyHint: 'Längeres Intervall',
    nextCard: 'Nächste Karte',
    sessionCompleteTitle: 'Sitzung abgeschlossen',
    sessionCompleteSubtitle: 'Sehr gut — dein lokaler Lernstand und Wiederholungsplan wurden aktualisiert.',
    cardsCompleted: 'Bearbeitete Karten',
    accuracyLabel: 'Erinnerungsquote',
    returnHome: 'Zur Startseite',
    continueStudying: 'Weitere Runde starten',
    clozePrompt: 'Wähle die passende Partikel zur Vervollständigung des Satzes:',
    clozeCheck: 'Partikel prüfen',
    clozeCorrect: 'Richtig! Achte darauf, wie die Partikel das Satzglied mit dem Prädikat verknüpft.',
    clozeIncorrect: 'Nicht ganz. Vergleiche die Zielpartikel in der Satzanalyse.',
    scramblePrompt: 'Bringe die japanischen Bausteine in die natürliche Wortstellung:',
    scrambleReset: 'Zurücksetzen',
    scrambleCheck: 'Reihenfolge prüfen',
    scrambleCorrect: 'Natürliche japanische Wortstellung!',
    scrambleIncorrect: 'Prüfe die Stellung von Modifikatoren, Partikeln und Prädikat am Satzende und versuche es erneut.',
    listeningPrompt: 'Höre zuerst genau zu, bevor du den japanischen Text aufdeckst.',
    listeningReveal: 'Japanisch & Bedeutung zeigen',
    shadowingTitle: 'Shadowing-Aussprachetraining',
    shadowingHint: 'Nimm dich beim Nachsprechen auf, um Rhythmus und Tonakzent zu prüfen.',
    micUnavailable: 'Der Mikrofonzugriff ist in diesem Browser nicht verfügbar.',
    favoriteAdd: 'In Bibliothek speichern',
    favoriteRemove: 'Aus Bibliothek entfernen',
    openSentenceLab: 'Satzlabor',
    closeSentenceLab: 'Labor schließen',
    cardProgress: 'Karte {current} von {total}',
    noCardsTitle: 'Keine Karten in dieser Warteschlange',
    noCardsBody: 'Passe die Filter an oder wähle eine andere Lektion, um weiterzulernen.',
    filtersTitle: 'Übungsfilter',
    filterAllLevels: 'Alle Kurse',
    filterAllUnits: 'Alle Lektionen',
    filterAllTopics: 'Alle Themen',
    filterFavoritesOnly: 'Nur gespeicherte Favoriten',
    filterApply: 'Filter anwenden',
    keyboardHint: 'Leertaste: Aufdecken · 1–4: Bewerten · R: Audio',
  },
  sentenceLab: {
    title: 'Satzlabor & Strukturanalyse',
    translationEn: 'Englische Bedeutung',
    translationKo: 'Koreanische Bedeutung',
    translationDe: 'Deutsche Bedeutung',
    koreanStructuralNote: 'Deutsch–Japanisch-Sprachbrücke',
    grammarTags: 'Grammatik-Schlagwörter',
    canonicalTargets: 'Kanonische Grammatikziele',
    vocabBreakdown: 'Schlüsselvokabeln',
    tokenBreakdown: 'Lesung & Furigana-Segmente',
    registerLabel: 'Stilebene',
    topicLabel: 'Thema',
    situationLabel: 'Kontext & Situation',
    openInGrammar: 'Grammatik prüfen',
    anchorBadge: 'Kernsatz',
  },
  grammar: {
    title: 'Grammatik-Akademie',
    subtitle: '112 strukturierte Lektionen, 420 Grammatikziele (G001–G420), Deutsch–Japanisch-Vergleiche und Konjugations-Dojo.',
    tabExplorer: 'Lektionsübersicht',
    tabContrasts: 'Kontrastive Grammatik',
    tabConjugation: 'Konjugations-Dojo',
    tabReview: 'Grammatik-SRS (FSRS-4.5)',
    searchPlaceholder: 'Lektionen, Muster oder G001–G420 suchen…',
    allLevels: 'Alle Kurse',
    lessonCountLabel: '{count} Lektionen',
    targetCountLabel: '{count} Ziele',
    activateSrs: 'Zum Grammatik-SRS hinzufügen',
    srsActive: 'Im Grammatik-SRS aktiv',
    markComplete: 'Lektion als gelernt markieren',
    completed: 'Gelernt',
    saveLesson: 'Merken',
    savedLesson: 'Gemerkt',
    formationRule: 'Bildungsregel',
    coreExplanation: 'Kernerklärung',
    keyTip: 'Wichtiger Lerntipp',
    registerNote: 'Stilebene & Nuance',
    koreanBridgeTitle: 'Deutsch–Japanisch-Sprachbrücke',
    koreanPatternLabel: 'Deutsche Entsprechung',
    koreanComparisonLabel: 'Struktureller Vergleich',
    koreanWarningLabel: 'Interferenz- & Fehlerhinweis',
    examplesTitle: 'Beispielsätze',
    linkedTargetsTitle: 'Grammatikziele dieser Lektion',
    contrastsTitle: 'Kontrastives Grammatiklabor',
    contrastsSubtitle: 'Direkte Gegenüberstellung häufig verwechselter japanischer Konstruktionen mit praxisnahen Unterscheidungsregeln.',
    contrastKoreanTitle: 'Deutsch–Japanisch-Vergleich',
    contrastRuleA: 'Struktur A',
    contrastRuleB: 'Struktur B',
    reviewTitle: 'Grammatik-Wiederholung (FSRS-4.5)',
    reviewSubtitle: 'Aktiver Abruf aktivierter Grammatikziele mit kalibrierter FSRS-4.5-Planung.',
    noGrammarDue: 'Keine Grammatik-Wiederholungen fällig',
    noGrammarDueBody: 'Aktiviere Lektionen in der Lektionsübersicht, um sie in deiner FSRS-4.5-Warteschlange einzuplanen.',
    fsrsIntervalLabel: 'Nächstes FSRS-Intervall',
    showLessonDetails: 'Erklärung & Beispiele anzeigen',
  },
  workbench: {
    title: 'Grammatik-Werkbank',
    subtitle: 'Vollständige Erklärungen, Bildungsregeln und Übungen für alle 420 Grammatikziele (G001–G420).',
    selectTargetPrompt: 'Grammatikziel auswählen',
    searchTargetPlaceholder: 'G001–G420 nach ID, Muster oder Bedeutung filtern…',
    tabLearn: 'Erklärung',
    tabKoreanBridge: 'DE–JP-Brücke',
    tabGuidedPractice: 'Geführte Übung',
    tabIndependent: 'Freie Anwendung',
    tabCorpusLinks: 'Korpusverweise',
    meaningLabel: 'Kernbedeutung & Funktion',
    formationLabel: 'Bildung & Anschluss',
    restrictionsLabel: 'Gebrauchsbeschränkungen',
    registerLabel: 'Stilebene & Pragmatik',
    contrastLabel: 'Abgrenzung zu ähnlichen Formen',
    commonMistakeLabel: 'Häufiger Lernfehler',
    koreanPatternLabel: 'Deutsche Entsprechung',
    koreanComparisonLabel: 'Deutsch–Japanisch-Strukturvergleich',
    falseFriendLabel: 'Typische Interferenzfalle',
    guidedPromptLabel: 'Geführte Erkennungs- & Anwendungsprüfung',
    guidedCheck: 'Antwort prüfen',
    guidedCorrect: 'Richtig! Du hast die Zielstruktur treffend angewendet.',
    guidedIncorrect: 'Prüfe die Bildungsregel und Erklärung unten noch einmal.',
    guidedHint: 'Grammatikhinweis anzeigen',
    independentPromptLabel: 'Aufgabe zur freien Anwendung',
    independentPlaceholder: 'Schreibe deinen eigenen japanischen Satz mit dieser Struktur…',
    independentSubmit: 'Mit Musterlösung vergleichen',
    independentSelfCheck: 'Checkliste zur Selbstbewertung',
    independentModelLabel: 'Mustersatz',
    independentChecklistLabel: 'Prüfe jedes Kriterium:',
    independentPass: 'Kriterien erfüllt',
    independentNeedsWork: 'Weiter üben',
    linkedSentencesTitle: 'Verknüpfte Kernsätze',
    linkedReadingsTitle: 'Verknüpfte Lesetexte',
    openInReader: 'Im Kontext lesen',
    practiceInStudy: 'Satz üben',
    tierFilterAll: 'Alle Stufen',
    masteryBadge: 'Ziel gemeistert',
  },
  conjugation: {
    title: 'Konjugations-Dojo',
    subtitle: 'Trainiere japanische Verb- und Adjektivformen systematisch.',
    modeExplorer: 'Tabellenübersicht',
    modeDrill: 'Aktives Training',
    filterAllClasses: 'Alle Wortarten',
    selectForm: 'Zielform',
    dictionaryForm: 'Wörterbuchform',
    targetForm: 'Umwandeln in',
    typeAnswerPlaceholder: 'Konjugierte japanische Form eingeben (Kana oder Kanji)…',
    checkAnswer: 'Konjugation prüfen',
    nextPrompt: 'Nächstes Wort',
    showRuleHint: 'Bildungsregel zeigen',
    correctFeedback: 'Exakt richtig konjugiert!',
    incorrectFeedback: 'Vergleiche deine Eingabe mit der erwarteten Konjugation:',
    expectedAnswer: 'Erwartete Form',
    sessionScore: 'Trefferquote: {correct} / {attempts}',
    streakCount: 'Serie: {count}',
    conjugationTable: 'Vollständiges Konjugationsparadigma',
  },
  reading: {
    title: 'Lese-Akademie',
    subtitle: '260 gestufte japanische Lesetexte von A1.1 bis C1.2 mit Übersetzungen, Vokabeln und Verständnisfragen.',
    tabGraded: 'Gestufte Bibliothek (260)',
    tabPersonal: 'Eigene Texte',
    allCollections: 'Alle Sammlungen',
    allLevels: 'Alle Kurse',
    searchPlaceholder: 'Titel, Themen oder japanischen Text suchen…',
    passagesCount: '{count} Texte',
    readPassage: 'Text lesen',
    completedBadge: 'Bestanden',
    savedBadge: 'Gespeichert',
    minutesRead: '{min} Min. Lesezeit',
    showTranslations: 'Übersetzungen einblenden',
    hideTranslations: 'Übersetzungen ausblenden',
    showFurigana: 'Furigana an',
    hideFurigana: 'Furigana aus',
    vocabPanelTitle: 'Textvokabeln',
    grammarHighlightsTitle: 'Grammatik-Schwerpunkte',
    quizTitle: 'Leseverständnis-Test',
    quizSubtitle: 'Prüfe dein Textverständnis, bevor du den Text als abgeschlossen markierst.',
    quizQuestionCounter: 'Frage {current} von {total}',
    quizSubmit: 'Antworten auswerten',
    quizPassed: 'Leseverständnis bestanden! Dein Ergebnis wurde gespeichert.',
    quizRetry: 'Lies die Erklärungen unten und versuche es erneut.',
    quizScoreSummary: 'Ergebnis: {score} / {total}',
    quizExplanation: 'Erklärung',
    mineSentence: 'Satz sammeln',
    minedAlready: 'Gesammelt',
    shadowingSection: 'Audio & Nachsprechen',
    shadowingInstruction: 'Höre Satz für Satz zu und sprich laut mit, um deinen Lesefluss zu stärken.',
    personalTitle: 'Eigene importierte Texte',
    personalSubtitle: 'Füge beliebige japanische Artikel oder Notizen ein, um sie offline in Ruhe zu lesen.',
    importTitlePlaceholder: 'Texttitel…',
    importBodyPlaceholder: 'Japanischen Text hier einfügen…',
    importAddButton: 'Eigenen Text speichern',
    personalEmpty: 'Noch keine eigenen Texte importiert.',
    backToPassages: 'Alle Texte',
    settingLabel: 'Kontext',
    nextPassage: 'Nächster Text',
  },
  reviewHub: {
    title: 'Zentrale Wiederholung',
    subtitle:
      'Zwei eigenständige Spaced-Repetition-Systeme an einem Ort: klassisches SM-2 für Sätze und echtes FSRS-4.5 für Grammatikziele.',
    allDue: 'Alle fälligen wiederholen',
    sentencesOnly: 'Nur Sätze (SM-2)',
    grammarOnly: 'Nur Grammatik (FSRS-4.5)',
    weaknessClinic: 'Fehler- & Problemkarten-Klinik',
    sentenceQueueLabel: 'Fällige Satzkarten',
    grammarQueueLabel: 'Fällige Grammatikkarten',
    overdueLabel: 'überfällig',
    fsrsBadge: 'FSRS-4.5',
    sm2Badge: 'SM-2',
    noDueTitle: 'Alle geplanten Wiederholungen erledigt',
    noDueBody:
      'Deine Satz-SM-2- und Grammatik-FSRS-4.5-Warteschlangen sind leer. Erkunde neue Lektionen, lies gestufte Texte oder aktiviere weitere Grammatikziele.',
    startSentenceSession: 'Satzwiederholung starten',
    startGrammarSession: 'Grammatikwiederholung starten',
    clinicEmptyTitle: 'Keine offenen Fehler oder Problemkarten',
    clinicEmptyBody: 'Fehlerhafte Antworten aus Tests oder wiederholte Rückfälle erscheinen hier zur gezielten Aufarbeitung.',
    resolveMistake: 'Als geklärt markieren',
    dismissMistake: 'Ausblenden',
    leechCardsTitle: 'Häufig verfehlte Problemkarten',
    recentMistakesTitle: 'Aktuelle Fehler zum Nacharbeiten',
    reviewCountSummary: '{count} Einträge offen',
    suspendedLabel: 'Pausiert',
  },
  assessments: {
    title: 'Transfer-Tests & Einstufung',
    subtitle:
      'Unbekannte Prüfungsaufgaben getrennt vom regulären Lernmaterial. Objektives Verständnis wird strikt von kriteriengestützter Selbstbewertung getrennt.',
    placementTab: 'Mehrdimensionale Einstufung',
    courseTab: 'Kurs-Transfertests (A1–C1)',
    historyTab: 'Testverlauf',
    heldOutNotice:
      'Unbekannte Prüfungsaufgaben erscheinen bis zur Bearbeitung nicht in der allgemeinen Suche. Wiederholte Durchgänge werden transparent als vertraute Neubewertung markiert.',
    familiarRetakeBadge: 'Vertraute Wiederholung',
    unseenBadge: 'Unbekannter Test',
    objectiveScoreLabel: 'Objektiv bewertet',
    selfAssessedLabel: 'Kriterien-Selbstbewertung',
    startPlacement: 'Einstufungstest starten',
    retakePlacement: 'Einstufung wiederholen',
    startCourseCheck: 'Transfertest starten',
    retakeCourseCheck: 'Transfertest wiederholen',
    submitAssessment: 'Abgeben & auswerten',
    objectiveSectionTitle: 'Teil 1 · Objektive Transferaufgaben',
    openSectionTitle: 'Teil 2 · Freie Produktion & Selbstbewertung',
    openResponsePlaceholder: 'Schreibe zuerst deine japanische Antwort, bevor du Kriterien und Musterlösung aufdeckst…',
    rubricSelfEvalTitle: 'Kriteriengestützte Selbstbewertung nach Abgabe',
    rubricRevealNotice: 'Musterlösungen und Bewertungskriterien bleiben bis zur Abgabe verborgen.',
    modelAnswerLabel: 'Musterlösung',
    constraintsLabel: 'Aufgabenvorgaben',
    languageSwitchSafeNote: 'Ein Sprachwechsel erhält deine laufenden Antworten und deckt keine verborgenen Lösungen auf.',
    suggestedPlacementTitle: 'Empfohlene Startkurse',
    sentenceCourseLabel: 'Satz-Akademie',
    grammarCourseLabel: 'Grammatik-Akademie',
    readingCourseLabel: 'Lese-Akademie',
    applyPlacement: 'Empfohlenen Fokus übernehmen',
    placementApplied: 'Kursfokus aktualisiert',
    noHistoryTitle: 'Noch keine Testversuche',
    noHistoryBody: 'Schließe einen Einstufungs- oder Kurs-Transfertest ab, um Ergebnisse hier zu dokumentieren.',
    answerRequiredHint: 'Beantworte vor der Abgabe alle objektiven Fragen.',
    correctLabel: 'Richtig',
    incorrectLabel: 'Nacharbeiten',
    yourAnswerLabel: 'Deine Antwort',
    explanationLabel: 'Erklärung',
    questionProgress: '{answered} / {total} beantwortet',
  },
  library: {
    title: 'Persönliche Lernbibliothek',
    subtitle: 'Deine gespeicherten Sätze, gesammelten Textauszüge, gemerkten Grammatiklektionen und Lesetexte.',
    tabFavorites: 'Gespeicherte Sätze',
    tabMined: 'Gesammelte Sätze',
    tabGrammar: 'Gemerkte Grammatik',
    tabReadings: 'Gespeicherte Texte',
    searchPlaceholder: 'Gespeicherte Einträge und Notizen durchsuchen…',
    emptyFavorites: 'Noch keine gespeicherten Sätze. Markiere Sätze beim Lernen, um dein eigenes Deck aufzubauen.',
    emptyMined: 'Noch keine gesammelten Sätze. Klicke beim Lesen auf „Satz sammeln“, um nützliche Ausdrücke zu sichern.',
    emptyGrammar: 'Noch keine gemerkten Grammatiklektionen.',
    emptyReadings: 'Noch keine gespeicherten Lesetexte.',
    personalNoteLabel: 'Persönliche Notiz',
    personalNotePlaceholder: 'Eigene Merkhilfe oder Notiz hinzufügen…',
    openSourceReading: 'Quelltext öffnen',
    studyFavorites: 'Gespeicherte Sätze üben',
    countLabel: '{count} Einträge',
  },
  progress: {
    title: 'Lernfortschritt & Auswertung',
    subtitle: 'Verfolge deine Fortschritte über alle 10 Kurse, Wiederholungsprognosen und täglichen Lerngewohnheiten.',
    overviewCardsTitle: 'Gesamtüberblick',
    totalStudied: 'Gelernte Sätze',
    totalMastered: 'Gemeisterte Karten',
    currentStreak: 'Aktuelle Serie',
    readingsPassed: 'Bestandene Texte',
    grammarCompleted: 'Gelernte Grammatik',
    courseMasteryTitle: 'Kursbeherrschung (A1.1–C1.2)',
    forecastTitle: '30-Tage-Wiederholungsprognose',
    forecastSubtitle: 'Geplante Satz-SM-2- und Grammatik-FSRS-4.5-Wiederholungen.',
    badgesTitle: 'Meilensteine & Stempel',
    activityLogTitle: 'Letzte Lernaktivitäten',
    conjugationAccuracy: 'Trefferquote Konjugations-Dojo',
    dueNext30Days: '{count} in den nächsten 30 Tagen geplant',
  },
  settings: {
    title: 'Einstellungen & Präferenzen',
    subtitle: 'Passe Unterrichtssprache, Furigana, Audio, Lernziele und lokale Datensicherungen an.',
    uiLanguageLabel: 'Unterrichtssprache (Oberfläche)',
    uiLanguageHelp: 'Steuert Navigation, Anleitungen, Grammatikerklärungen, Rückmeldungen, Übersetzungen und Tests.',
    translationLanguageLabel: 'Übersetzungsanzeige',
    translationLanguageHelp: 'Folgt standardmäßig deiner Unterrichtssprache. Blende Übersetzungen für Immersion aus oder aktiviere Vergleiche.',
    translationOptionEn: 'Englisch (English)',
    translationOptionKo: 'Koreanisch (한국어)',
    translationOptionDe: 'Deutsch',
    translationOptionBoth: 'Mehrsprachiger Vergleich',
    translationOptionHidden: 'Ausgeblendet (Immersion)',
    presetsTitle: 'Schnellprofile für Lernhilfen',
    presetBeginner: 'Einsteiger-Hilfe',
    presetBalanced: 'Ausgewogen',
    presetImmersion: 'Immersion',
    presetListening: 'Hörfokus',
    furiganaLabel: 'Furigana-Lesehilfe',
    furiganaAlwaysOn: 'Immer anzeigen',
    furiganaReveal: 'Bei Bedarf einblenden',
    furiganaAlwaysOff: 'Immer ausblenden',
    koreanBridgeLabel: 'Deutsch–Japanisch-Sprachbrücke anzeigen',
    koreanBridgeHelp: 'Zeigt deutsch–japanische Strukturvergleiche und Interferenzhinweise in Grammatik & Satzlabor.',
    audioSectionTitle: 'Audio & Sprachausgabe',
    autoPlayLabel: 'Japanisches Audio bei neuen Karten automatisch abspielen',
    audioSpeedLabel: 'Wiedergabegeschwindigkeit',
    voiceLabel: 'Japanische Stimme',
    voiceAuto: 'Automatisch (beste ja-JP-Stimme)',
    soundEffectsLabel: 'Dezente japanische Klangakzente',
    appearanceTitle: 'Darstellung & Jahreszeiten-Stimmung',
    themeLight: 'Washi Hell',
    themeDark: 'Sumi Dunkel',
    seasonalThemeLabel: 'Jahreszeiten-Farbpalette (四季)',
    seasonClassic: 'Klassisches Kyōto',
    seasonSakura: 'Sakura-Frühling',
    seasonMomiji: 'Momiji-Herbst',
    seasonYuki: 'Yuki-Winter',
    goalsTitle: 'Tagesziele & SRS-Grenzen',
    dailyNewTargetLabel: 'Neue Sätze pro Tag',
    dailyReviewCapLabel: 'Tageslimit für Wiederholungen',
    weeklyDaysTargetLabel: 'Wöchentliches Lerntage-Ziel',
    anchorOnlyLabel: 'Kernsätze im SRS priorisieren',
    backupSectionTitle: 'Lokale Daten & JSON-Sicherung',
    backupHelp: 'Alle Lernfortschritte werden lokal im Browser gespeichert. Exportiere regelmäßig eine persönliche JSON-Sicherung.',
    importSuccess: 'Datensicherung erfolgreich wiederhergestellt.',
    importError: 'Sicherungsdatei konnte nicht gelesen werden. Bitte wähle eine gültige Bunshō-JSON-Datei.',
    dangerZoneTitle: 'Lernstand zurücksetzen',
    resetConfirmPrompt: 'Löscht alle lokalen Wiederholungsdaten, Lesezeichen und Testergebnisse. Erstelle vorher eine Sicherung.',
    resetAllProgress: 'Alle lokalen Daten zurücksetzen',
  },
  modals: {
    globalSearchTitle: 'Schnellsuche im Lehrplan',
    globalSearchPlaceholder: 'Japanisch, Deutsch oder Grammatik-ID (z. B. G042) suchen…',
    globalSearchEmpty: 'Keine passenden Sätze, Grammatikziele oder Lesetexte gefunden.',
    globalSearchHint: 'Unbekannte Prüfungsaufgaben werden in der allgemeinen Suche nicht angezeigt.',
    shortcutsTitle: 'Tastaturkürzel',
    shortcutsSubtitle: 'Navigiere und lerne flüssig direkt über die Tastatur.',
    shortcutSpace: 'Karte aufdecken / Antwort prüfen',
    shortcutRate: 'Karte bewerten (1 Nochmal · 2 Schwer · 3 Gut · 4 Leicht)',
    shortcutAudio: 'Japanisches Audio wiederholen',
    shortcutSearch: 'Globale Suche öffnen',
    shortcutFurigana: 'Furigana umschalten',
    pwaTitle: 'THIEPN Japanese für Offline-Lernen installieren',
    pwaBody: 'Installiere Bunshō auf deinem Gerät für schnelleren Start und vollständigen Offline-Zugriff.',
    pwaInstall: 'App installieren',
    pwaDismiss: 'Später',
    offlineNotice: 'Offline-Modus aktiv — der gesamte lokale Lehrplan und deine SRS-Daten stehen weiterhin bereit.',
    shodoTitle: 'Pinsel-Schreibübung (Shodō)',
    shodoClear: 'Blatt leeren',
    shodoGuide: 'Zeichne das Zeichen ruhig nach, um Strichfolge und Proportionen zu festigen.',
    charPopoverTitle: 'Zeicheninfo',
    charReading: 'Lesung',
    charMeaning: 'Bedeutung',
  },
};

export const UI_DICTIONARIES: Record<UiLanguage, UiDictionary> = {
  en: EN,
  ko: KO,
  de: DE,
};

export function getUiStrings(lang?: UiLanguage): UiDictionary {
  if (lang === 'ko') return KO;
  if (lang === 'de') return DE;
  return EN;
}

export function t3<T = string>(
  lang: UiLanguage | undefined,
  variants: { en: T; ko: T; de: T }
): T;
export function t3<T = string>(
  lang: UiLanguage | undefined,
  en: T,
  ko: T,
  de: T
): T;
export function t3<T = string>(
  lang: UiLanguage | undefined,
  variantsOrEn: { en: T; ko: T; de: T } | T,
  ko?: T,
  de?: T
): T {
  if (
    arguments.length === 2 &&
    variantsOrEn !== null &&
    typeof variantsOrEn === 'object' &&
    'en' in (variantsOrEn as Record<string, unknown>) &&
    'ko' in (variantsOrEn as Record<string, unknown>) &&
    'de' in (variantsOrEn as Record<string, unknown>)
  ) {
    const v = variantsOrEn as { en: T; ko: T; de: T };
    if (lang === 'ko') return v.ko;
    if (lang === 'de') return v.de;
    return v.en;
  }
  if (lang === 'ko') return ko as T;
  if (lang === 'de') return de as T;
  return variantsOrEn as T;
}

export function formatMessage(
  template: string,
  params: Record<string, string | number>
): string {
  return template.replace(/\{(\w+)\}/g, (_match, key: string) => {
    if (Object.prototype.hasOwnProperty.call(params, key)) {
      return String(params[key]);
    }
    return `{${key}}`;
  });
}

export function pickLocalized(
  en: string,
  ko: string | undefined,
  lang?: UiLanguage,
  de?: string | undefined
): string {
  if (lang === 'ko' && ko && ko.trim()) {
    return ko;
  }
  if (lang === 'de' && de && de.trim()) {
    return de;
  }
  return en;
}

/**
 * Resolves effective translation visibility while honoring explicit 'hidden' or explicit comparison ('both').
 * By default, displays ONLY the active instructional language (EN, KO, or DE) so learners
 * experience an independent standalone language mode without cross-language leakage.
 */
export function resolveDisplayedTranslationLang(
  uiLanguage: UiLanguage | undefined,
  translationLanguage: TranslationLanguage | undefined
): TranslationLanguage {
  if (translationLanguage === 'hidden' || translationLanguage === 'both') {
    return translationLanguage;
  }
  if (translationLanguage === 'ko' || translationLanguage === 'en' || translationLanguage === 'de') {
    return translationLanguage;
  }
  if (uiLanguage === 'ko') return 'ko';
  if (uiLanguage === 'de') return 'de';
  return 'en';
}

export function getSentenceTranslation(
  item: { english: string; korean?: string; german?: string },
  lang?: UiLanguage | TranslationLanguage
): string {
  if (lang === 'ko') {
    return item.korean?.trim() || '한국어 번역을 불러오는 중입니다…';
  }
  if (lang === 'de') {
    return item.german?.trim() || 'Deutsche Übersetzung wird geladen…';
  }
  return item.english;
}

/**
 * Resolves optional secondary comparison language (strictly 'none' unless learner opts in via Settings).
 * Never returns the same language as the active UI language.
 */
export function resolveComparisonLanguage(
  uiLanguage: UiLanguage | undefined,
  comparisonLanguage: 'none' | 'en' | 'ko' | 'de' | undefined,
  legacyTranslationLanguage?: TranslationLanguage
): UiLanguage | null {
  const active: UiLanguage = uiLanguage || 'en';
  if (comparisonLanguage === 'none') return null;
  if (comparisonLanguage && comparisonLanguage !== active) {
    return comparisonLanguage;
  }
  if (!comparisonLanguage && legacyTranslationLanguage === 'both') {
    return active === 'ko' ? 'en' : 'ko';
  }
  return null;
}

export function isLanguageBridgeEnabled(settings: {
  showLanguageBridge?: boolean;
  showKoreanBridge?: boolean;
  uiLanguage?: UiLanguage;
}): boolean {
  if (typeof settings.showLanguageBridge === 'boolean') {
    return settings.showLanguageBridge;
  }
  if (typeof settings.showKoreanBridge === 'boolean') {
    return settings.showKoreanBridge;
  }
  return true;
}

export function getLanguageBridgeName(lang?: UiLanguage): string {
  if (lang === 'ko') return '한국어 구조 비교';
  if (lang === 'de') return 'Deutsch–Japanisch-Brücke';
  return 'English–Japanese Bridge';
}

export function getNativeLanguageName(lang: UiLanguage): string {
  if (lang === 'ko') return '한국어';
  if (lang === 'de') return 'Deutsch';
  return 'English';
}

export function getIntlLocale(lang?: UiLanguage): string {
  if (lang === 'ko') return 'ko-KR';
  if (lang === 'de') return 'de-DE';
  return 'en-US';
}

export interface UiDictionaryValidationResult {
  valid: boolean;
  totalKeys: number;
  missingInKo: string[];
  missingInDe: string[];
  missingInEn: string[];
  emptyValues: string[];
  placeholderMismatches: string[];
  unlocalizedKoValues: string[];
  unlocalizedDeValues: string[];
  errors: string[];
}

function flattenDictionary(
  obj: Record<string, unknown>,
  prefix = ''
): Record<string, string> {
  const result: Record<string, string> = {};
  for (const [key, val] of Object.entries(obj)) {
    const fullKey = prefix ? `${prefix}.${key}` : key;
    if (typeof val === 'string') {
      result[fullKey] = val;
    } else if (val && typeof val === 'object') {
      Object.assign(result, flattenDictionary(val as Record<string, unknown>, fullKey));
    }
  }
  return result;
}

function extractPlaceholders(text: string): string[] {
  const matches = text.match(/\{(\w+)\}/g) || [];
  return Array.from(new Set(matches)).sort();
}

const ALLOWED_NON_HANGUL_KO_KEYS = new Set<string>([
  'nav.switchToEnglish',
  'nav.switchToGerman',
]);

const ALLOWED_IDENTICAL_EN_DE_KEYS = new Set<string>([
  'nav.switchToKorean',
  'nav.switchToEnglish',
  'nav.switchToGerman',
  'common.filter',
  'common.name',
  'curriculum.hiraganaTab',
  'curriculum.katakanaTab',
  'reviewHub.fsrsBadge',
  'settings.presetImmersion',
]);

const PLACEHOLDER_TEXT_RE = /\b(TBD|TODO|FIXME|PLACEHOLDER|LOREM IPSUM)\b/i;

export function validateUiDictionaries(
  enDict: Record<string, unknown> = EN as unknown as Record<string, unknown>,
  koDict: Record<string, unknown> = KO as unknown as Record<string, unknown>,
  deDict: Record<string, unknown> = DE as unknown as Record<string, unknown>
): UiDictionaryValidationResult {
  const flatEn = flattenDictionary(enDict);
  const flatKo = flattenDictionary(koDict);
  const flatDe = flattenDictionary(deDict);
  const enKeys = Object.keys(flatEn);
  const koKeys = Object.keys(flatKo);
  const deKeys = Object.keys(flatDe);
  const enSet = new Set(enKeys);
  const koSet = new Set(koKeys);
  const deSet = new Set(deKeys);

  const missingInKo: string[] = [];
  const missingInDe: string[] = [];
  const missingInEn: string[] = [];
  const emptyValues: string[] = [];
  const placeholderMismatches: string[] = [];
  const unlocalizedKoValues: string[] = [];
  const unlocalizedDeValues: string[] = [];
  const errors: string[] = [];

  for (const key of enKeys) {
    if (!koSet.has(key)) {
      missingInKo.push(key);
      errors.push(`Missing KO UI key: ${key}`);
    }
    if (!deSet.has(key)) {
      missingInDe.push(key);
      errors.push(`Missing DE UI key: ${key}`);
    }
  }
  for (const key of koKeys) {
    if (!enSet.has(key)) {
      missingInEn.push(key);
      errors.push(`Missing EN UI key (present in KO): ${key}`);
    }
  }
  for (const key of deKeys) {
    if (!enSet.has(key)) {
      missingInEn.push(key);
      errors.push(`Missing EN UI key (present in DE): ${key}`);
    }
  }

  for (const key of enKeys) {
    const enVal = flatEn[key];
    const koVal = flatKo[key];
    const deVal = flatDe[key];
    if (!enVal || !enVal.trim() || PLACEHOLDER_TEXT_RE.test(enVal)) {
      emptyValues.push(`en:${key}`);
      errors.push(`Invalid/empty EN UI value for ${key}`);
    }
    const enVars = extractPlaceholders(enVal);
    if (koVal !== undefined) {
      if (!koVal || !koVal.trim() || PLACEHOLDER_TEXT_RE.test(koVal)) {
        emptyValues.push(`ko:${key}`);
        errors.push(`Invalid/empty KO UI value for ${key}`);
      } else if (
        !ALLOWED_NON_HANGUL_KO_KEYS.has(key) &&
        !/[\uAC00-\uD7A3]/.test(koVal)
      ) {
        unlocalizedKoValues.push(key);
        errors.push(`KO UI key lacks Hangul characters: ${key}="${koVal}"`);
      }
      const koVars = extractPlaceholders(koVal);
      if (enVars.join(',') !== koVars.join(',')) {
        placeholderMismatches.push(`ko:${key}`);
        errors.push(
          `Interpolation mismatch on ${key}: EN=[${enVars.join(',')}] vs KO=[${koVars.join(',')}]`
        );
      }
    }
    if (deVal !== undefined) {
      if (!deVal || !deVal.trim() || PLACEHOLDER_TEXT_RE.test(deVal)) {
        emptyValues.push(`de:${key}`);
        errors.push(`Invalid/empty DE UI value for ${key}`);
      } else if (
        !ALLOWED_IDENTICAL_EN_DE_KEYS.has(key) &&
        deVal.trim() === enVal.trim() &&
        enVal.trim().length > 6
      ) {
        unlocalizedDeValues.push(key);
        errors.push(`DE UI key appears unlocalized (identical to EN): ${key}="${deVal}"`);
      }
      const deVars = extractPlaceholders(deVal);
      if (enVars.join(',') !== deVars.join(',')) {
        placeholderMismatches.push(`de:${key}`);
        errors.push(
          `Interpolation mismatch on ${key}: EN=[${enVars.join(',')}] vs DE=[${deVars.join(',')}]`
        );
      }
    }
  }

  return {
    valid: errors.length === 0,
    totalKeys: enKeys.length,
    missingInKo,
    missingInDe,
    missingInEn,
    emptyValues,
    placeholderMismatches,
    unlocalizedKoValues,
    unlocalizedDeValues,
    errors,
  };
}
